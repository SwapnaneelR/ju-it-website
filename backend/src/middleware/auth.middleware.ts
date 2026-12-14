import type { Request, Response, NextFunction } from "express";
import { AppError } from "./error.middleware";
import { verifyToken, type AuthPayload } from "../services/auth.service";

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      admin?: AuthPayload;
    }
  }
}

export type { AuthPayload };

/**
 * Narrow the auth payload after `authenticate` has run, without non-null
 * assertions scattered through route handlers.
 */
export function getAuthPayload(req: Request): AuthPayload {
  if (!req.admin) {
    throw new AppError(401, "Unauthorized");
  }
  return req.admin;
}

export function authenticate(
  req: Request,
  _res: Response,
  next: NextFunction,
): void {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    next(new AppError(401, "Missing or invalid Authorization header"));
    return;
  }

  try {
    req.admin = verifyToken(header.slice(7));
    next();
  } catch (err) {
    next(err);
  }
}

export function requireSuperAdmin(
  req: Request,
  _res: Response,
  next: NextFunction,
): void {
  if (req.admin?.role !== "super_admin") {
    next(new AppError(403, "Super admin access required"));
    return;
  }
  next();
}

export function requireTeacher(
  req: Request,
  _res: Response,
  next: NextFunction,
): void {
  if (req.admin?.role !== "teacher") {
    next(new AppError(403, "Teacher access required"));
    return;
  }
  next();
}

export function requireTeacherOrSuperAdmin(
  req: Request,
  _res: Response,
  next: NextFunction,
): void {
  const role = req.admin?.role;
  if (role !== "teacher" && role !== "super_admin") {
    next(new AppError(403, "Access denied"));
    return;
  }
  next();
}
