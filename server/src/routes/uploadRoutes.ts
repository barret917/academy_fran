import express, { Request, Response } from "express";
import { uploadFile, upload } from "../controllers/uploadImage";

const router = express.Router();

router.post(
  "/upload",
  upload.single("file"),
  async (req: Request, res: Response) => {
    try {
      await uploadFile(req, res);
    } catch (error: any) {
      console.log("Upload route error:", error);
      res.status(500).json({
        message: "File upload failed",
        error: error.message,
      });
    }
  }
);

export default router;
