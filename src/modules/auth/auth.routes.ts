import express from "express";
import authController from "./auth.controller";


const router = express.Router();

router.post("/register", authController.register);
router.post("/refresh",authController.refresh);
export default router;