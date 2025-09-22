import { Router } from "express";
import { authenticateUser } from "@controllers/AuthController.js";

const authRoute = Router();

authRoute.post("/", authenticateUser);

export default authRoute;
