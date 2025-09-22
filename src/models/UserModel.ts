import prisma from "@config/db.js";
import type { User } from "@prisma/client";
import handleError from "@services/ErrorHandlerService.js";

export interface UserData {
  fullName: string;
  username: string;
  password: string;
}

export interface authUser {
  id: number;
  username: string;
  fullName: string;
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
    handleError(error);
    return null;
  }
};

export const findUserByUsername = async (
  username: string
): Promise<authUser | null> => {
  try {
    const user = await prisma.user.findUnique({
      where: {
        username: username,
      },
      select: {
        id: true,
        username: true,
        fullName: true,
        password: true,
      },
    });
    return user;
  } catch (error) {
    handleError(error);
    return null;
  }
};

export const findUserById = async (userId: number): Promise<User | null> => {
  try {
    const user = await prisma.user.findUnique({
      where: {
        id: userId,
      },
    });
    return user;
  } catch (error) {
    handleError(error);
    return null;
  }
};
