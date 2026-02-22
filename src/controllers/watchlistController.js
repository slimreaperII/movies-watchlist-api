import { prisma } from "../config/db.js";

const addToWatchlist = async (req, res) => {
  const { movieId, status, rating, notes } = req.body;
  const userId = req.user.id;
  const movie = await prisma.movie.findUnique({
    where: { id: movieId },
  });

  if (!movie) {
    return res.status(404).json({ error: "Movie not found." });
  }

  const existInWatchlist = await prisma.watchlistItem.findUnique({
    where: {
      userId_movieId: {
        userId,
        movieId,
      },
    },
  });

  if (existInWatchlist) {
    return res.status(400).json({ error: "Movie already in watchlist." });
  }

  const watchlistItem = await prisma.watchlistItem.create({
    data: {
      userId,
      movieId,
      status: status || "PLANNED",
      rating,
      notes,
    },
  });

  res.status(201).json({
    status: "success",
    message: "Movie added to watchlist successfully.",
    data: {
      watchlistItem,
    },
  });
};

const UpdateWatchlistItem = async (req, res) => {
  const { status, rating, notes } = req.body;

  const watchlistItem = await prisma.watchlistItem.findUnique({
    where: { id: req.params.id },
  });

  if (!watchlistItem) {
    return res.status(404).json({ error: "Watchlist item not found." });
  }

  if (watchlistItem.userId !== req.user.id) {
    return res
      .status(403)
      .json({ error: "Not allowed to update this watchlist." });
  }

  const updatedData = {};
  if (status !== undefined) {
    updatedData.status = status.toUpperCase();
  }
  if (rating !== undefined) {
    updatedData.rating = rating;
  }
  if (notes !== undefined) {
    updatedData.notes = notes;
  }

  const updatedWatchlist = await prisma.watchlistItem.update({
    where: { id: req.params.id },
    data: updatedData,
  });

  res.status(200).json({
    status: "success",
    message: "Movie updated successfully.",
    data: {
      watchlistItem: updatedWatchlist,
    },
  });
};

const removeFromWatchlist = async (req, res) => {
  const watchlistItem = await prisma.watchlistItem.findUnique({
    where: { id: req.params.id },
  });

  if (!watchlistItem) {
    return res.status(404).json({ error: "Watchlist item not found." });
  }

  if (watchlistItem.userId !== req.user.id) {
    return res
      .status(403)
      .json({ error: "Not allowed to delete this watchlist." });
  }

  await prisma.watchlistItem.delete({
    where: { id: req.params.id },
  });

  res.status(200).json({
    status: "success",
    message: "Movie removed from watchlist successfully.",
  });
};

export { addToWatchlist, UpdateWatchlistItem, removeFromWatchlist };
