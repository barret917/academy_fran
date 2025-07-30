import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import desciplinesRoutes from "./routes/desciplinesRoutes.js";
import teacherRoutes from "./routes/teacherRouters.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRouter.js";
import questionsRoutes from "./routes/questionsRoutes.js";
import enrollmentsRoutes from "./routes/enrollmentsRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import { sequelize } from "./config/databaseConfig.js";
import { config } from "dotenv";

config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Создаем директории для загрузок, если они не существуют
const uploadsDir = path.join(__dirname, "..", "..", "uploads", "disciplines");
const teachersUploadsDir = path.join(
  __dirname,
  "..",
  "..",
  "uploads",
  "teachers"
);
import fs from "fs";
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}
if (!fs.existsSync(teachersUploadsDir)) {
  fs.mkdirSync(teachersUploadsDir, { recursive: true });
}

// Middleware
app.use(cors());
app.use(express.json());
app.use(
  "/uploads",
  express.static(path.join(__dirname, "..", "..", "uploads"))
);

// Инициализация моделей
import { initializeModels } from "./models/iniatializeModels.js";
initializeModels();

// Routes
app.use("/api", desciplinesRoutes);
app.use("/api", teacherRoutes);
app.use("/api", authRoutes);
app.use("/api", userRoutes);
app.use("/api", questionsRoutes);
app.use("/api", enrollmentsRoutes);
app.use("/api", uploadRoutes);

const start = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connected to the database");
    await sequelize.sync();
    const port = process.env.PORT ? parseInt(process.env.PORT) : 3001;
    app.listen(port, "0.0.0.0", () => {
      console.log(`Server is running on http://0.0.0.0:${port}`);
    });
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
};

start();
