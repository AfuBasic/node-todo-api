import { createUser } from "@models/UserModel.js";
import { hashPassword } from "./password.js";

export const createUserService = async (data: {
  name: string;
  username: string;
  password: string;
}) => {
  try {
    const password = await hashPassword(data.password);
    const user = await createUser({
      fullName: data.name,
      username: data.username,
      password: password,
    });
    return user;
  } catch (error) {
    throw new Error(
      `Error: User creation failed. Please try again in a couple of minutes.`
    );
  }
};
