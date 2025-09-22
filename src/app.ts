import authRoute from "@routes/AuthRoute.js";
import userRoutes from "@routes/UserRoute.js";
import express from "express";

const app = express();

app.use(express.json());
app.use("/user", userRoutes);
app.use("/login", authRoute);

export default app;
