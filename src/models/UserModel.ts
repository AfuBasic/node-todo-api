import prisma from "@config/db.js";
import type { User } from "@prisma/client";
import logger from "@services/LoggerService.js";

export interface UserData {
  fullName: string;
  username: string;
  password: string;
}

type addUserFn = (data: UserData) => Promise<User>;

export const createUser: addUserFn = async (userData) => {
  try {
    const user = await prisma.user.create({
      data: userData,
    });
    return user;
  } catch (error) {
    if (error instanceof Error) {
      logger.error(`Failed to create user: ${error.message}`);
      throw new Error(`Failed to create user: ${error.message}`);
    }

    throw new Error("Unknown error occured!");
  }
};
