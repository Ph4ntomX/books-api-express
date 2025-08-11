const express = require("express");

const router = express.Router();
const Movie = require("../models/movie");

router.get("/", async (req, res) => {
    console.log(router)
  const director = req.query.director;
  const genre = req.query.genre;
  const rating = req.query.rating;

  let filter = {};
  if (director) {
    filter.director = director;
  }
  if (genre) {
    filter.genre = genre;
  }
  if (rating) {
    filter.rating = { $gt: rating };
  }

  const movies = await Movie.find(filter);
  res.send(movies);
});

router.get("/:id", async (req, res) => {
  const id = req.params.id;
  const movie = await Movie.findById(id);
  res.send(movie);
});

module.exports = router;