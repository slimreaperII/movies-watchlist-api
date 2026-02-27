import { prisma } from "../config/db.js";

const getAllMovies = async (req, res) => {
  try {
    const movies = await prisma.movie.findMany();

    res.status(200).json({
      status: "success",
      message: "Movies fetched successfully.",
      data: {
        movies,
        total: movies.length,
      },
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch movies." });
  }
};

const getByName = async (req, res) => {
  try {
    const { name } = req.params;

    if (!name) {
      return res.status(400).json({ error: "Movie name is required." });
    }

    const movies = await prisma.movie.findMany({
      where: {
        title: {
          contains: name,
          mode: "insensitive",
        },
      },
    });

    if (movies.length === 0) {
      return res.status(400).json({ error: "Movie not found." });
    }

    res.status(200).json({
      status: "success",
      message: "Movie search completed successfully.",
      data: {
        movies,
        total: movies.length,
      },
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to search movies." });
  }
};

export { getAllMovies, getByName };
