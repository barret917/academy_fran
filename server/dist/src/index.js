"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const config_1 = require("./config/config");
const iniatializeModels_1 = require("./models/iniatializeModels");
const authRoutes_1 = __importDefault(require("./routes/authRoutes"));
const desciplinesRoutes_1 = __importDefault(require("./routes/desciplinesRoutes"));
const teacherRouters_1 = __importDefault(require("./routes/teacherRouters"));
const questionsRoutes_1 = __importDefault(require("./routes/questionsRoutes"));
const enrollmentsRoutes_1 = __importDefault(require("./routes/enrollmentsRoutes"));
const uploadRoutes_1 = __importDefault(require("./routes/uploadRoutes"));
const userRouter_1 = __importDefault(require("./routes/userRouter"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const cors_1 = __importDefault(require("cors"));
const app = (0, express_1.default)();
const PORT = 3001;
app.use((0, cors_1.default)({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
}));
app.use(express_1.default.json());
(0, iniatializeModels_1.initializeModels)();
app.use("/api", authRoutes_1.default);
app.use("/api", desciplinesRoutes_1.default);
app.use("/api", teacherRouters_1.default);
app.use("/api", questionsRoutes_1.default);
app.use("/api", enrollmentsRoutes_1.default);
app.use("/api", uploadRoutes_1.default);
app.use("/api", userRouter_1.default);
config_1.sequelize
    .sync()
    .then(() => __awaiter(void 0, void 0, void 0, function* () {
    try {
        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Server is running on port ${PORT}`);
        });
    }
    catch (error) {
        console.error("Ошибка загрузки данных:", error);
    }
}))
    .catch((error) => console.error("Unable to connect to the database:", error));
