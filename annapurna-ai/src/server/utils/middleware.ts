import { Request, Response, NextFunction } from "express";
import { verifyToken } from "./auth";

export interface AuthedRequest extends Request {
  userId?: string;
}

export function authenticate(req: AuthedRequest, res: Response, next: NextFunction) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const token = authHeader.split(" ")[1];
    const payload = verifyToken(token);
    req.userId = payload.id;
    return next();
  } catch (error) {
    console.error("Auth middleware error", error);
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}
