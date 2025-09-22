import { createUserService } from "@services/UserServices.js";
import type { Request, Response } from "express";

export const registerUser = async (req: Request, res: Response) => {
  try {
    const newUser = await createUserService(req.body);

    res.status(201).json({
      success: true,
      data: newUser,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: (error as Error).message,
    });
  }
};

export const getUser = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;

    if (!user) {
      throw new Error("User not found!");
    }
    res.status(201).json({
      success: true,
      data: { user: user },
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      message: "Unauthorized user",
    });
  }
};
