import type { Server, Socket } from "socket.io";
import jwt from "jsonwebtoken";
import env from "../config/env";
import type { JwtPayload, CollabUser } from "../types";

// ── Active sessions: sessionId → Set of users ──
const sessions = new Map<string, Map<string, CollabUser>>();

// ── User colors ──
const COLORS = [
  "#00d4aa",
  "#3b9eff",
  "#ffaa00",
  "#a78bfa",
  "#ff4d6d",
  "#fb923c",
];

const getColor = (index: number): string => COLORS[index % COLORS.length];

// ── Authenticate socket connection via JWT ──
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
  // ── Auth middleware for all socket connections ──
  io.use((socket, next) => {
    const user = authenticateSocket(socket);
    if (!user) {
      return next(new Error("Unauthorized"));
    }
    // Attach user to socket data
    socket.data.user = user;
    next();
  });

  io.on("connection", (socket: Socket) => {
    const user = socket.data.user as JwtPayload;
    console.log(`🔌 Socket connected: ${user.username} (${socket.id})`);

    // ── Join session ──
    socket.on("join_session", ({ sessionId }: { sessionId: string }) => {
      socket.join(sessionId);

      // Init session if new
      if (!sessions.has(sessionId)) {
        sessions.set(sessionId, new Map());
      }

      const sessionUsers = sessions.get(sessionId)!;
      const colorIndex = sessionUsers.size;

      const collabUser: CollabUser = {
        id: socket.id,
        username: user.username,
        color: getColor(colorIndex),
        sessionId,
      };

      sessionUsers.set(socket.id, collabUser);

      // Tell everyone else in session that someone joined
      socket.to(sessionId).emit("user_joined", collabUser);

      // Send current users list to the newly joined user
      socket.emit(
        "session_users",
        Array.from(sessionUsers.values()).filter((u) => u.id !== socket.id)
      );

      console.log(`👥 ${user.username} joined session: ${sessionId}`);
    });

    // ── Code change — broadcast to everyone else in session ──
    socket.on(
      "code_change",
      ({ sessionId, code }: { sessionId: string; code: string }) => {
        // Broadcast to everyone in session EXCEPT sender
        socket.to(sessionId).emit("code_change", { code });
      }
    );

    // ── Leave session ──
    socket.on("leave_session", ({ sessionId }: { sessionId: string }) => {
      handleLeaveSession(socket, sessionId, user.username);
    });

    // ── Handle disconnect ──
    socket.on("disconnect", () => {
      console.log(`🔌 Socket disconnected: ${user.username}`);

      // Remove user from all sessions they were in
      sessions.forEach((sessionUsers, sessionId) => {
        if (sessionUsers.has(socket.id)) {
          handleLeaveSession(socket, sessionId, user.username);
        }
      });
    });
  });
};

// ── Helper: remove user from session ──
const handleLeaveSession = (
  socket: Socket,
  sessionId: string,
  username: string
): void => {
  const sessionUsers = sessions.get(sessionId);
  if (!sessionUsers) return;

  sessionUsers.delete(socket.id);
  socket.leave(sessionId);

  // Tell others this user left
  socket.to(sessionId).emit("user_left", { id: socket.id });

  // Clean up empty sessions
  if (sessionUsers.size === 0) {
    sessions.delete(sessionId);
    console.log(`🗑️  Session ${sessionId} cleaned up (empty)`);
  }

  console.log(`👋 ${username} left session: ${sessionId}`);
};
