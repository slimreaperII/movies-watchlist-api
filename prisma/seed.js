import { PrismaClient } from "@prisma/client";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({
  adapter,
});

const movies = [
  {
    title: "Inception",
    overview:
      "A thief who steals corporate secrets through the use of dream-sharing technology.",
    releaseYear: 2010,
    geners: ["Action", "Sci-Fi", "Thriller"],
    posterurl:
      "https://image.tmdb.org/t/p/w500/qmDpIHrmpJINaRKAfWQfftjCdyi.jpg",
  },
  {
    title: "The Dark Knight",
    overview:
      "Batman faces the Joker, a criminal mastermind who wants to plunge Gotham into chaos.",
    releaseYear: 2008,
    geners: ["Action", "Crime", "Drama"],
    posterurl:
      "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
  },
  {
    title: "Interstellar",
    overview:
      "A team of explorers travel through a wormhole in space in an attempt to save humanity.",
    releaseYear: 2014,
    geners: ["Adventure", "Drama", "Sci-Fi"],
    posterurl:
      "https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
  },
  {
    title: "The Matrix",
    overview:
      "A hacker discovers the true nature of reality and his role in the war against its controllers.",
    releaseYear: 1999,
    geners: ["Action", "Sci-Fi"],
    posterurl:
      "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
  },
  {
    title: "Pulp Fiction",
    overview:
      "The lives of two mob hitmen, a boxer, and others intertwine in four tales of violence and redemption.",
    releaseYear: 1994,
    geners: ["Crime", "Drama"],
    posterurl: "https://image.tmdb.org/t/p/w500/dM2w364MScsjFf8pfMbaWUcWrR.jpg",
  },
  {
    title: "The Shawshank Redemption",
    overview:
      "Two imprisoned men bond over a number of years, finding solace and eventual redemption.",
    releaseYear: 1994,
    geners: ["Drama"],
    posterurl:
      "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
  },
  {
    title: "Fight Club",
    overview:
      "An insomniac office worker forms an underground fight club with a soap salesman.",
    releaseYear: 1999,
    geners: ["Drama"],
    posterurl:
      "https://image.tmdb.org/t/p/w500/bptfVGEQuv6vDTIMVCHjJ9Dz8PX.jpg",
  },
  {
    title: "Forrest Gump",
    overview:
      "The story of a man with a low IQ who experiences historical events in the 20th century USA.",
    releaseYear: 1994,
    geners: ["Drama", "Romance"],
    posterurl:
      "https://image.tmdb.org/t/p/w500/saHP97rTPS5eLmrLQEcANmKrsFl.jpg",
  },
  {
    title: "The Lord of the Rings: The Fellowship of the Ring",
    overview:
      "A hobbit sets out on a journey to destroy a powerful ring before it falls into evil hands.",
    releaseYear: 2001,
    geners: ["Adventure", "Fantasy"],
    posterurl:
      "https://image.tmdb.org/t/p/w500/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg",
  },
  {
    title: "The Godfather",
    overview:
      "The aging patriarch of an organized crime dynasty transfers control to his reluctant son.",
    releaseYear: 1972,
    geners: ["Crime", "Drama"],
    posterurl:
      "https://image.tmdb.org/t/p/w500/eEslKSwcqmiNS6va24Pbxf2UKmJ.jpg",
  },
  {
    title: "The Godfather: Part II",
    overview:
      "The early life and career of Vito Corleone is portrayed while his son expands the family empire.",
    releaseYear: 1974,
    geners: ["Crime", "Drama"],
    posterurl:
      "https://image.tmdb.org/t/p/w500/bVq65huQ8vHDd1a4Z37QtuyEvpA.jpg",
  },
  {
    title: "Gladiator",
    overview:
      "A former Roman General seeks revenge after being betrayed by the emperor's son.",
    releaseYear: 2000,
    geners: ["Action", "Drama", "Adventure"],
    posterurl:
      "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
  },
  {
    title: "Titanic",
    overview:
      "A young couple from different social classes fall in love aboard the doomed Titanic.",
    releaseYear: 1997,
    geners: ["Drama", "Romance"],
    posterurl:
      "https://image.tmdb.org/t/p/w500/kHXEpyfl6zqn8a6YuozZUujufXf.jpg",
  },
  {
    title: "Avatar",
    overview:
      "A paraplegic Marine is sent to Pandora and becomes torn between following orders and protecting the alien world.",
    releaseYear: 2009,
    geners: ["Action", "Adventure", "Fantasy"],
    posterurl:
      "https://image.tmdb.org/t/p/w500/kmcqlZGaSh20zpTbuoF0Cdn07dT.jpg",
  },
  {
    title: "Avengers: Endgame",
    overview:
      "The Avengers assemble once more to reverse the damage caused by Thanos.",
    releaseYear: 2019,
    geners: ["Action", "Adventure", "Sci-Fi"],
    posterurl:
      "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
  },
  {
    title: "Jurassic Park",
    overview:
      "Scientists clone dinosaurs to populate a theme park, which goes terribly wrong.",
    releaseYear: 1993,
    geners: ["Adventure", "Sci-Fi", "Thriller"],
    posterurl:
      "https://image.tmdb.org/t/p/w500/c414cDeQ9b6qLPLeKmiJuLDUREJ.jpg",
  },
  {
    title: "The Lion King",
    overview:
      "A young lion prince flees his kingdom after the murder of his father but returns to reclaim it.",
    releaseYear: 1994,
    geners: ["Animation", "Adventure", "Drama"],
    posterurl:
      "https://image.tmdb.org/t/p/w500/2bXbqYdUdNVa8VIWXVfclP2ICtT.jpg",
  },
  {
    title: "Star Wars: Episode IV - A New Hope",
    overview:
      "Luke Skywalker joins forces with a Jedi Knight to save the galaxy from the Empire.",
    releaseYear: 1977,
    geners: ["Action", "Adventure", "Fantasy"],
    posterurl:
      "https://image.tmdb.org/t/p/w500/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg",
  },
  {
    title: "The Avengers",
    overview:
      "Earth's mightiest heroes must come together to stop Loki and his alien army.",
    releaseYear: 2012,
    geners: ["Action", "Adventure", "Sci-Fi"],
    posterurl: "https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg",
  },
  {
    title: "Spider-Man: Into the Spider-Verse",
    overview:
      "Teen Miles Morales becomes Spider-Man and meets other Spider-People from different dimensions.",
    releaseYear: 2018,
    geners: ["Animation", "Action", "Adventure"],
    posterurl:
      "https://image.tmdb.org/t/p/w500/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg",
  },
];

const main = async () => {
  console.log("seeding movies.....");
  for (const movie of movies) {
    await prisma.movie.create({
      data: movie,
    });
  }
};

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
