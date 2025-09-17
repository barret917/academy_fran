import express, { Request, Response, NextFunction } from "express";
import {
  register,
  login,
  resetPassword,
  forgotPassword,
  confirmCode,
  refresh,
  updateUser,
} from "../controllers/authController.js";
import { authenticate } from "../middlewares/authMiddleware.js";
import { changePassword } from "../controllers/userController.js";
import authMiddlewareCompose from "../middlewares/authMiddlewareCompose.js";

const router = express.Router();

router.post("/register", async (req: Request, res: Response) => {
  try {
    await register(req, res);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
});

router.post("/login", async (req: Request, res: Response) => {
  try {
    await login(req, res);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
});

router.post(
  "/change-password",
  authMiddlewareCompose,
  async (req: Request, res: Response) => {
    try {
      await changePassword(req, res);
    } catch (error) {
      console.error("Error in change-password route:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  }
);
router.post("/confirm", async (req: Request, res: Response) => {
  try {
    await confirmCode(req, res);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
});

router.post("/forgot-password", async (req: Request, res: Response) => {
  try {
    await forgotPassword(req, res);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
});

router.post("/reset-password", async (req: Request, res: Response) => {
  try {
    await resetPassword(req, res);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
});

router.post("/refresh", async (req: Request, res: Response) => {
  try {
    await refresh(req, res);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
});

router.put(
  "/update-profile",
  authenticate,
  async (req: Request, res: Response) => {
    try {
      await updateUser(req, res);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  }
);

export default router;
