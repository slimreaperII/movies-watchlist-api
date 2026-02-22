import express from "express";
import {
  registerController,
  login,
  logout,
} from "../controllers/authController.js";

const authRouter = express.Router();

authRouter.post("/register", registerController);
authRouter.post("/login", login);
authRouter.post("/logout", logout);

export default authRouter;
