import { login } from "@services/AuthService.js";
import type { Request, Response } from "express";

export const authenticateUser = async (
  req: Request,
  res: Response
): Promise<User | null> => {
  try {
    const user = await login(req.body);
    res.status(201).json({
      data: user,
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      message: (error as Error).message,
    });
  }

  res.status(201).json({
    data: req.body,
  });
};
