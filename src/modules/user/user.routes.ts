import express from "express";
import userController from "./user.controller"
import { authMiddleware } from "../../middlewares/auth.middleware";
import { authorize } from "../../middlewares/authorize.middleware";
const router = express.Router();

router.post("/login", userController.login);
router.get("/me", authMiddleware, userController.me);
router.delete("/:id", authMiddleware, authorize("ADMIN"), userController.deleteUser);
router.get("/dashboard",authMiddleware,authorize("ADMIN"),userController.dashboard);
export default router;