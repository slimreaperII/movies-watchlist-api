import express from "express";
import {
  registerController,
  login,
  logout,
} from "../controllers/authController.js";
import { validateRequest } from "../middleware/validateReqMiddleware.js";
import { loginSchema, registerSchema } from "../validators/authValidators.js";

const authRouter = express.Router();

authRouter.post(
  "/register",
  validateRequest(registerSchema),
  registerController,
);
authRouter.post("/login", validateRequest(loginSchema), login);
authRouter.post("/logout", logout);

export default authRouter;
