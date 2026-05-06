import type { Request, Response, NextFunction } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { query, queryOne } from "../config/db";
import env from "../config/env";
import { createError } from "../middleware/error.middleware";
import type {
  RegisterBody,
  LoginBody,
  User,
  UserPublic,
  JwtPayload,
} from "../types";

// ── Generate JWT ──
const generateToken = (user: UserPublic): string => {
  const payload: JwtPayload = {
    id: user.id,
    email: user.email,
    username: user.username,
    role: user.role,
  };
  return jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions["expiresIn"],
  });
};

// ── Register ──
export const register = async (
  req: Request<{}, {}, RegisterBody>,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { username, email, password } = req.body;

    // Validate
    if (!username || !email || !password) {
      return next(createError("All fields are required", 400));
    }
    if (password.length < 6) {
      return next(createError("Password must be at least 6 characters", 400));
    }

    // Check if email already exists
    const existingEmail = await queryOne<User>(
      "SELECT id FROM users WHERE email = $1",
      [email.toLowerCase()]
    );
    if (existingEmail) {
      return next(createError("Email already registered", 409));
    }

    // Check if username already exists
    const existingUsername = await queryOne<User>(
      "SELECT id FROM users WHERE username = $1",
      [username]
    );
    if (existingUsername) {
      return next(createError("Username already taken", 409));
    }

    // Hash password
    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Insert user
    const newUser = await queryOne<UserPublic>(
      `
      INSERT INTO users (username, email, password, role)
      VALUES ($1, $2, $3, 'user')
      RETURNING id, username, email, role, created_at, updated_at
    `,
      [username, email.toLowerCase(), hashedPassword]
    );

    if (!newUser) {
      return next(createError("Failed to create user", 500));
    }

    const token = generateToken(newUser);

    res.status(201).json({
      success: true,
      message: "Account created successfully",
      data: { token, user: newUser },
    });
  } catch (err) {
    next(err);
  }
};

// ── Login ──
export const login = async (
  req: Request<{}, {}, LoginBody>,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return next(createError("Email and password are required", 400));
    }

    // Find user
    const user = await queryOne<User>("SELECT * FROM users WHERE email = $1", [
      email.toLowerCase(),
    ]);

    if (!user) {
      return next(createError("Invalid email or password", 401));
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return next(createError("Invalid email or password", 401));
    }

    // Return user without password
    const { password: _, ...userPublic } = user;
    const token = generateToken(userPublic as UserPublic);

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: { token, user: userPublic },
    });
  } catch (err) {
    next(err);
  }
};

// ── Get current user ──
export const getMe = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authReq = req as Request & { user?: JwtPayload };
    const userId = authReq.user?.id;

    const user = await queryOne<UserPublic>(
      `
      SELECT id, username, email, role, created_at, updated_at
      FROM users WHERE id = $1
    `,
      [userId]
    );

    if (!user) {
      return next(createError("User not found", 404));
    }

    res.status(200).json({
      success: true,
      message: "User fetched",
      data: { user },
    });
  } catch (err) {
    next(err);
  }
};
