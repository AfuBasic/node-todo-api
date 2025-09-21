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
