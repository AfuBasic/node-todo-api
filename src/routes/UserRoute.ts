import { Router } from "express";
import * as controller from "@controllers/UserController.js";

const userRoutes = Router();

userRoutes.post("/", controller.registerUser);

export default userRoutes;
