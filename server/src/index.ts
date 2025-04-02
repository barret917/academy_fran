import express from "express";
import { sequelize } from "./config/config";
import { initializeModels } from "./models/iniatializeModels";

import authRoutes from "./routes/authRoutes";
import desciplinesRoutes from "./routes/desciplinesRoutes";
import teacherRoutes from "./routes/teacherRouters";
import questionsRoutes from "./routes/questionsRoutes";
import enrollmentsRoutes from "./routes/enrollmentsRoutes";
import uploadRouter from "./routes/uploadRoutes";
import userRoutes from "./routes/userRouter";

import dotenv from "dotenv";
dotenv.config();

import cors from "cors";

const app = express();
const PORT = 3001;

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());

initializeModels();

app.use("/api", authRoutes);
app.use("/api", desciplinesRoutes);
app.use("/api", teacherRoutes);
app.use("/api", questionsRoutes);
app.use("/api", enrollmentsRoutes);
app.use("/api", uploadRouter);
app.use("/api", userRoutes);

sequelize
  .sync()
  .then(async () => {
    try {
      app.listen(PORT, "0.0.0.0", () => {
        console.log(`Server is running on port ${PORT}`);
      });
    } catch (error) {
      console.error("Ошибка загрузки данных:", error);
    }
  })
  .catch((error: Error) =>
    console.error("Unable to connect to the database:", error)
  );
