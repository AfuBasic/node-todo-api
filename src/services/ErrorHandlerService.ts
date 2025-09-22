import { E_INVALID_LOGIN, E_USER_EXIST } from "utils/constants.js";
import logger from "./LoggerService.js";

const handleError = (error: any): void => {
  if (error instanceof Error) {
    logger.error(`Error: ${error.message}`);

    if (error.message === E_USER_EXIST) {
      throw new Error(
        "This username has already been chosen, please use another username"
      );
    }

    if (error.message === E_INVALID_LOGIN) {
      throw new Error("Invalid Login Credentials");
    }

    throw new Error(error.message);
  }
  throw new Error("An unknown error occured");
};

export default handleError;
