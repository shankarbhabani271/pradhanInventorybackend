import express from "express";
import { loginController } from "../controllers/authController.js";

const router = express.Router();

router.get("/test", (req, res) => {
  res.json({
    success: true,
    message: "Auth route working"
  });
});

router.post("/login", loginController);

export default router;