import { Router } from "express";
import * as controller from "@controllers/UserController.js";
import { verifyToken } from "middleware/authMiddleware.js";

const userRoutes = Router();

userRoutes.post("/", controller.registerUser);

userRoutes.get("/me", verifyToken, controller.getUser);

export default userRoutes;
