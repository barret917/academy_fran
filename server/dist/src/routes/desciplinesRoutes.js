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
const desciplinesController_1 = require("../controllers/desciplinesController");
const router = express_1.default.Router();
router.get('/disciplines', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield (0, desciplinesController_1.getAllDisciplines)(req, res);
    }
    catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
}));
router.get("/disciplines/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield (0, desciplinesController_1.getDisciplineById)(req, res);
    }
    catch (error) {
        res.status(500).json({ message: "Intern server error" });
    }
}));
router.post("/addDisciplines", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield (0, desciplinesController_1.createDiscipline)(req, res);
    }
    catch (error) {
        res.status(500).json({ message: "Intern server error" });
    }
}));
router.put("/disciplines/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield (0, desciplinesController_1.updateDiscipline)(req, res);
    }
    catch (error) {
        res.status(500).json({ message: "Intern server error" });
    }
}));
router.delete("/disciplines/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield (0, desciplinesController_1.deleteDiscipline)(req, res);
    }
    catch (error) {
        res.status(500).json({ message: "Intern server error" });
    }
}));
router.get("/disciplinesAtHome", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield (0, desciplinesController_1.getDisciplinesPreview)(req, res);
    }
    catch (error) {
        res.status(500).json({ message: 'Intern server error' });
    }
}));
exports.default = router;
