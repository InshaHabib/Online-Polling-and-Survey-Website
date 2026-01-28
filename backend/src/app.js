import express from "express";
import pollRoutes from "./routes/pollRoutes.js";

const app = express();

app.use(express.json());

app.use("/api/polls", pollRoutes);

export default app;
