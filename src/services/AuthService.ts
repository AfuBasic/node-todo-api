import { findUserByUsername, type authUser } from "@models/UserModel.js";
import type { User } from "@prisma/client";
import handleError from "./ErrorHandlerService.js";
import { verifyPassword } from "./password.js";
import { E_INVALID_LOGIN } from "utils/constants.js";
import jwt, { type Jwt } from "jsonwebtoken";

interface JwtPayload {
  name: string;
  username: string;
  userId: number;
}

const APP_SECRET: string = process.env.APP_SECRET!;

export const login = async (data: {
  username: string;
  password: string;
}): Promise<{ user: authUser; token: string } | null> => {
  try {
    const user = await findUserByUsername(data.username);

    if (!user) {
      throw new Error(E_INVALID_LOGIN);
    }

    //check that passwords match.
    const passwordsMatch = await verifyPassword(data.password, user.password);
    if (!passwordsMatch) {
      throw new Error(E_INVALID_LOGIN);
    }

    const jwtPayload: JwtPayload = {
      name: user.fullName,
      username: user.username,
      userId: user.id,
    };
    const token = jwt.sign(jwtPayload, APP_SECRET, { expiresIn: "1h" });

    return { user, token };
  } catch (error) {
    handleError(error);
    return null;
  }
};
