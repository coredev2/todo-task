import { Request, Response, NextFunction } from "express";
import { z } from "zod";

export const validate =
  (schema: z.ZodType) => (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const errors = z.treeifyError(result.error);

      return res.status(400).json({
        message: "Validation failed",
        errors: errors.errors,
      });
    }

    req.body = result.data;
    next();
  };

export const validateQuery =
  (schema: z.ZodType) => (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.query);

    if (!result.success) {
      const errors = z.treeifyError(result.error);

      return res.status(400).json({
        message: "Invalid query parameters",
        errors: errors.errors,
      });
    }

    req.query = result.data as any;
    next();
  };
