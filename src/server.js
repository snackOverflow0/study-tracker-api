import express from "express";
import userRoutes from "./routes/userRoutes.js";
import logRoutes from "./routes/logRoutes.js";

const app = express();

app.use(express.json());

app.use(userRoutes);
app.use(logRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});