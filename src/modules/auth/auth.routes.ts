import express from "express";
import authController from "./auth.controller";


const router = express.Router();

router.post("/register", authController.register);
router.post("/refresh",authController.refresh);
router.post("/logout",authController.logout);
router.post("/forgot-password",authController.forgotPassword);
router.post("/reset-password",authController.resetPassword);
router.post("/verifyEmail",authController.verifyEmail);
export default router;