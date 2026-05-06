import express from "express";
import cors from "cors";
import { createServer } from "http";
import { Server } from "socket.io";
import env from "./config/env";
import { initDb } from "./config/db";
import authRoutes from "./routes/auth.routes";
import codeRoutes from "./routes/code.routes";
import { setupSocket } from "./socket/socket.handler";
import { errorHandler, notFoundHandler } from "./middleware/error.middleware";

const app = express();
const httpServer = createServer(app);

// ── Socket.io setup ──
const io = new Server(httpServer, {
  cors: {
    origin: env.CLIENT_URL,
    methods: ["GET", "POST"],
    credentials: true,
  },
});

// ── Middleware ──
app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true,
  })
);
app.use(express.json({ limit: "5mb" }));
app.use(express.urlencoded({ extended: true }));

// ── Health check ──
app.get("/health", (_req, res) => {
  res.json({
    success: true,
    message: "CodeCollab API is running",
    env: env.NODE_ENV,
    time: new Date().toISOString(),
  });
});

// ── API Routes ──
app.use("/api/auth", authRoutes);
app.use("/api/code", codeRoutes);

// ── 404 + Error handlers ──
app.use(notFoundHandler);
app.use(errorHandler);

// ── Setup socket ──
setupSocket(io);

// ── Start server ──
const start = async (): Promise<void> => {
  try {
    // Initialize DB tables
    await initDb();

    httpServer.listen(env.PORT, () => {
      console.log("================================");
      console.log(`🚀 Server running on port ${env.PORT}`);
      console.log(`📡 Environment: ${env.NODE_ENV}`);
      console.log(`🔗 Health: http://localhost:${env.PORT}/health`);
      console.log("================================");
    });
  } catch (err) {
    console.error("❌ Server failed to start:", err);
    process.exit(1);
  }
};

start();
