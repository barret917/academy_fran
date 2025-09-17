import express, { Request, Response } from "express";
import {
  createDiscipline,
  deleteDiscipline,
  getAllDisciplines,
  getDisciplineById,
  getDisciplinesPreview,
  updateDiscipline,
} from "../controllers/desciplinesController.js";
import { upload } from "../middlewares/uploadMiddleware.js";

interface MulterRequest extends Request {
  files?:
    | {
        [fieldname: string]: Express.Multer.File[];
      }
    | Express.Multer.File[];
}

const router = express.Router();

router.get("/disciplines", async (req: Request, res: Response) => {
  try {
    await getAllDisciplines(req, res);
  } catch (error: any) {
    res.status(500).json({ message: "Internal server error" });
  }
});

router.get("/disciplines/:id", async (req: Request, res: Response) => {
  try {
    await getDisciplineById(req, res);
  } catch (error: any) {
    res.status(500).json({ message: "Intern server error" });
  }
});

router.post(
  "/addDisciplines",
  upload.fields([
    { name: "mainImage", maxCount: 1 },
    { name: "images", maxCount: 10 },
  ]),
  async (req: MulterRequest, res: Response) => {
    try {
      await createDiscipline(req, res);
    } catch (error: any) {
      res.status(500).json({ message: "Intern server error" });
    }
  }
);

router.put(
  "/disciplines/:id",
  upload.fields([
    { name: "mainImage", maxCount: 1 },
    { name: "images", maxCount: 10 },
  ]),
  async (req: MulterRequest, res: Response) => {
    try {
      await updateDiscipline(req, res);
    } catch (error: any) {
      res.status(500).json({ message: "Intern server error" });
    }
  }
);

router.delete("/disciplines/:id", async (req: Request, res: Response) => {
  try {
    await deleteDiscipline(req, res);
  } catch (error) {
    res.status(500).json({ message: "Intern server error" });
  }
});

router.get("/disciplinesAtHome", async (req: Request, res: Response) => {
  try {
    await getDisciplinesPreview(req, res);
  } catch (error) {
    res.status(500).json({ message: "Intern server error" });
  }
});

export default router;
