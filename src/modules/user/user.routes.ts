import express from "express";
import userController from "./user.controller"
import { authMiddleware } from "../../middlewares/auth.middleware";
const router = express.Router();

router.post("/login", userController.login);
router.get("/me",authMiddleware,userController.me);

export default router;