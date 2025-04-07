import express, { Request, Response } from "express";
import { getUploadUrl } from "../controllers/uploadImage";

const router = express.Router();

router.get("/upload", async (req: Request, res: Response) => {
  try {
    await getUploadUrl(req, res);
  } catch (error: any) {
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
