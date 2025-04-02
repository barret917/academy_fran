import express, { Request, Response } from "express";
import { getUploadUrl } from "../controllers/uploadImage";

const router = express.Router();

router.get("/upload", getUploadUrl);

export default router;
