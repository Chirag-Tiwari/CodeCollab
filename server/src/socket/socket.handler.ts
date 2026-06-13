import type { Server, Socket } from "socket.io";
import jwt from "jsonwebtoken";
import env from "../config/env";
import type { JwtPayload, CollabUser } from "../types";

const sessions = new Map<string, Map<string, CollabUser>>();
const sessionCodes = new Map<string, string>(); // ← NEW: stores current code per session

const COLORS = [
  "#00d4aa",
  "#3b9eff",
  "#ffaa00",
  "#a78bfa",
  "#ff4d6d",
  "#fb923c",
];
const getColor = (i: number) => COLORS[i % COLORS.length];

const authenticateSocket = (socket: Socket): JwtPayload | null => {
  try {
    const token = socket.handshake.auth?.token as string;
    if (!token) return null;
    return jwt.verify(token, env.JWT_SECRET) as JwtPayload;
  } catch {
    return null;
  }
};

export const setupSocket = (io: Server): void => {
  io.use((socket, next) => {
    const user = authenticateSocket(socket);
    if (!user) return next(new Error("Unauthorized"));
    socket.data.user = user;
    next();
  });

  io.on("connection", (socket: Socket) => {
    const user = socket.data.user as JwtPayload;
    console.log(`🔌 Connected: ${user.username}`);

    // ── Join session ──
    socket.on("join_session", ({ sessionId }: { sessionId: string }) => {
      socket.join(sessionId);

      if (!sessions.has(sessionId)) sessions.set(sessionId, new Map());

      const sessionUsers = sessions.get(sessionId)!;
      const collabUser: CollabUser = {
        id: socket.id,
        username: user.username,
        color: getColor(sessionUsers.size),
        sessionId,
      };
      sessionUsers.set(socket.id, collabUser);

      // Tell others someone joined
      socket.to(sessionId).emit("user_joined", collabUser);

      // Send existing users to new joiner
      socket.emit(
        "session_users",
        Array.from(sessionUsers.values()).filter((u) => u.id !== socket.id)
      );

      // ← NEW: Send current session code to new joiner
      const currentCode = sessionCodes.get(sessionId);
      if (currentCode) {
        socket.emit("session_code", { code: currentCode });
      }

      console.log(`👥 ${user.username} joined: ${sessionId}`);
    });

    // ── Code change ──
    socket.on(
      "code_change",
      ({ sessionId, code }: { sessionId: string; code: string }) => {
        sessionCodes.set(sessionId, code); // ← NEW: store latest code
        socket.to(sessionId).emit("code_change", { code });
      }
    );

    // ── Leave ──
    socket.on("leave_session", ({ sessionId }: { sessionId: string }) => {
      handleLeave(socket, sessionId, user.username);
    });

    socket.on("disconnect", () => {
      sessions.forEach((_, sessionId) => {
        if (sessions.get(sessionId)?.has(socket.id)) {
          handleLeave(socket, sessionId, user.username);
        }
      });
    });
  });
};

const handleLeave = (socket: Socket, sessionId: string, username: string) => {
  const sessionUsers = sessions.get(sessionId);
  if (!sessionUsers) return;

  sessionUsers.delete(socket.id);
  socket.leave(sessionId);
  socket.to(sessionId).emit("user_left", { id: socket.id });

  if (sessionUsers.size === 0) {
    sessions.delete(sessionId);
    sessionCodes.delete(sessionId); // ← NEW: clean up code too
    console.log(`🗑️  Session ${sessionId} cleaned up`);
  }

  console.log(`👋 ${username} left: ${sessionId}`);
};
