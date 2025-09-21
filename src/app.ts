import userRoutes from "@routes/UserRoute.js";
import express from "express";

const app = express();

// app.get("/", (req: Request, res: Response) => {
//   res.status(403).json({
//     success: true,
//     data: [],
//   });
// });

app.use(express.json());
app.use("/user", userRoutes);

export default app;
