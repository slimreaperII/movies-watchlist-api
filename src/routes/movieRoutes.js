import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";

const movieRouter = express.Router();

//movieRouter.use(authMiddleware)
//movieRouter.get("/");

export default movieRouter;
