import express from "express";
import app from "./app.js";
import dotenev from "dotenv";
import { connectDB } from "./config/db.js";
import movieRouter from "./routes/movieRoutes.js";
import authRouter from "./routes/authRoutes.js";
import watchlistRouter from "./routes/watchlistRoutes.js";

dotenev.config();
const PORT = 5005;

const startServer = async () => {
  try {
    connectDB;
    app.use(express.json());
    app.use(express.urlencoded({ extended: true })); //parse data submited from html form
    app.use("/auth", authRouter);
    app.use("/movies", movieRouter);
    app.use("/watchlist", watchlistRouter);
    app.listen(PORT, () => {
      console.log(`running on port:${PORT}`);
    });
  } catch (error) {
    console.log(`connection to database failed! ERROR: ${error.message}`);
  }
};

startServer();
