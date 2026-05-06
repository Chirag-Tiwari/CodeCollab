import type { Request } from "express";

// ── User ──
export type UserRole = "user" | "admin";

export type User = {
  id: string;
  username: string;
  email: string;
  password: string;
  role: UserRole;
  created_at: Date;
  updated_at: Date;
};

export type UserPublic = Omit<User, "password">;

// ── Auth ──
export type RegisterBody = {
  username: string;
  email: string;
  password: string;
};

export type LoginBody = {
  email: string;
  password: string;
};

export type JwtPayload = {
  id: string;
  email: string;
  username: string;
  role: UserRole;
};

// ── Code ──
export type SavedCode = {
  id: string;
  user_id: string;
  title: string;
  language: string;
  code: string;
  created_at: Date;
  updated_at: Date;
};

export type SaveCodeBody = {
  title: string;
  language: string;
  code: string;
};

export type UpdateCodeBody = {
  title?: string;
  language?: string;
  code?: string;
};

// ── Extended Request ──
export interface AuthRequest extends Request {
  user?: JwtPayload;
}

// ── API Response ──
export type ApiResponse<T = unknown> = {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
};

// ── Socket ──
export type CollabUser = {
  id: string;
  username: string;
  color: string;
  sessionId: string;
};
