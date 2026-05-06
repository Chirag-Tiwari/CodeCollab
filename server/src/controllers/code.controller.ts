import type { Response, NextFunction } from "express";
import { query, queryOne } from "../config/db";
import { createError } from "../middleware/error.middleware";
import type {
  AuthRequest,
  SavedCode,
  SaveCodeBody,
  UpdateCodeBody,
} from "../types";

// ── Get all saved codes for user ──
export const getCodes = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.user?.id;

    const codes = await query<SavedCode>(
      `
      SELECT id, title, language, code, created_at, updated_at
      FROM saved_codes
      WHERE user_id = $1
      ORDER BY updated_at DESC
    `,
      [userId]
    );

    res.status(200).json({
      success: true,
      message: "Codes fetched",
      data: { codes },
    });
  } catch (err) {
    next(err);
  }
};

// ── Get single code by id ──
export const getCodeById = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;

    const code = await queryOne<SavedCode>(
      `
      SELECT id, title, language, code, created_at, updated_at
      FROM saved_codes
      WHERE id = $1 AND user_id = $2
    `,
      [id, userId]
    );

    if (!code) {
      return next(createError("Code not found", 404));
    }

    res.status(200).json({
      success: true,
      message: "Code fetched",
      data: { code },
    });
  } catch (err) {
    next(err);
  }
};

// ── Save new code ──
export const saveCode = async (
  req: AuthRequest & { body: SaveCodeBody },
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { title, language, code } = req.body;
    const userId = req.user?.id;

    if (!title || !language || !code) {
      return next(createError("Title, language and code are required", 400));
    }

    const saved = await queryOne<SavedCode>(
      `
      INSERT INTO saved_codes (user_id, title, language, code)
      VALUES ($1, $2, $3, $4)
      RETURNING id, title, language, code, created_at, updated_at
    `,
      [userId, title, language, code]
    );

    res.status(201).json({
      success: true,
      message: "Code saved successfully",
      data: { code: saved },
    });
  } catch (err) {
    next(err);
  }
};

// ── Update existing code ──
export const updateCode = async (
  req: AuthRequest & { body: UpdateCodeBody },
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const { title, language, code } = req.body;
    const userId = req.user?.id;

    // Check ownership
    const existing = await queryOne<SavedCode>(
      "SELECT id FROM saved_codes WHERE id = $1 AND user_id = $2",
      [id, userId]
    );
    if (!existing) {
      return next(createError("Code not found or unauthorized", 404));
    }

    const updated = await queryOne<SavedCode>(
      `
      UPDATE saved_codes
      SET
        title      = COALESCE($1, title),
        language   = COALESCE($2, language),
        code       = COALESCE($3, code),
        updated_at = NOW()
      WHERE id = $4 AND user_id = $5
      RETURNING id, title, language, code, created_at, updated_at
    `,
      [title, language, code, id, userId]
    );

    res.status(200).json({
      success: true,
      message: "Code updated successfully",
      data: { code: updated },
    });
  } catch (err) {
    next(err);
  }
};

// ── Delete code ──
export const deleteCode = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;

    const deleted = await queryOne<SavedCode>(
      "DELETE FROM saved_codes WHERE id = $1 AND user_id = $2 RETURNING id",
      [id, userId]
    );

    if (!deleted) {
      return next(createError("Code not found or unauthorized", 404));
    }

    res.status(200).json({
      success: true,
      message: "Code deleted successfully",
    });
  } catch (err) {
    next(err);
  }
};
