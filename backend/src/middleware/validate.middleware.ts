import type { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import type { ZodError, ZodType } from "zod";
import { AppError } from "./error.middleware";

function formatZodError(error: ZodError): string {
  return error.issues
    .map((issue) => {
      const path = issue.path.join(".");
      return path ? `${path}: ${issue.message}` : issue.message;
    })
    .join("; ");
}

export function validateBody(schema: ZodType) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      next(new AppError(400, formatZodError(result.error)));
      return;
    }
    req.body = result.data;
    next();
  };
}

export function validateQuery(schema: ZodType) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.query);
    if (!result.success) {
      next(new AppError(400, formatZodError(result.error)));
      return;
    }
    res.locals["query"] = result.data;
    next();
  };
}

export function validateObjectId(param = "id") {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const value = req.params[param];
    if (typeof value !== "string" || !mongoose.Types.ObjectId.isValid(value)) {
      next(new AppError(400, `Invalid ${param}`));
      return;
    }
    next();
  };
}
