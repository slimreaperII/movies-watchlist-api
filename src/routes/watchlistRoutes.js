import express from "express";
import {
  addToWatchlist,
  removeFromWatchlist,
  UpdateWatchlistItem,
} from "../controllers/watchlistController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/validateReqMiddleware.js";
import { addToWatchlistSchema } from "../validators/watchlistValidator.js";

const watchlistRouter = express.Router();

watchlistRouter.use(authMiddleware);
watchlistRouter.post(
  "/",
  validateRequest(addToWatchlistSchema),
  addToWatchlist,
);
watchlistRouter.delete("/:id", removeFromWatchlist);
watchlistRouter.put("/:id", UpdateWatchlistItem);

export default watchlistRouter;
