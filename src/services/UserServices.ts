import { createUser, findUserByUsername } from "@models/UserModel.js";
import { hashPassword } from "./password.js";
import type { User } from "@prisma/client";
import handleError from "./ErrorHandlerService.js";

export const createUserService = async (data: {
  name: string;
  username: string;
  password: string;
}): Promise<User | undefined> => {
  try {
    const password = await hashPassword(data.password);

    /**
     * Check if user exists in the system
     */
    const existingUser = await findUserByUsername(data.username);
    if (existingUser) {
      throw new Error("E_USER_EXIST");
    }

    const user = await createUser({
      fullName: data.name,
      username: data.username,
      password: password,
    });
    return user;
  } catch (error) {
    handleError(error, "An error occured:");
  }
};
