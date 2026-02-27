import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { getAllMovies, getByName } from "../controllers/moviesController.js";

const movieRouter = express.Router();

movieRouter.use(authMiddleware);
movieRouter.get("/", getAllMovies);
movieRouter.get("/:name", getByName);

export default movieRouter;
