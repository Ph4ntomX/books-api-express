const express = require("express");

const router = express.Router();
const Controller = require("../controllers/movie");

router.get("/", async (req, res) => {
  try {
    const director = req.query.director;
    const genre = req.query.genre;
    const rating = req.query.rating;

    const movies = await Controller.getMovies({director, genre, rating});

    if (!movies) {
      return res.status(404).send("Movies were not found");
    }
    
    res.status(200).send(movies);
  } catch (error) {
    res.status(500).send("Internal Server Error");
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const movie = await Controller.getMovieById(id);

    if (!movie) {
      return res.status(404).send("Movie was not found");
    }
    
    res.status(200).send(movie);
  } catch (error) {
    res.status(500).send("Internal Server Error");
  }
});

router.post("/", async (req, res) => {
  try {
    console.log(req.body)

    if (!req.body) {
      return res.status(400).send("No data provided");
    }

    const { title, director, release_year, genre, rating } = req.body;

    if (!title || !director || !release_year || !genre || !rating) {
        return res.status(400).send("All fields are required");
    }

    const movie = await Controller.createMovie({ title, director, release_year, genre, rating });

    if (!movie) {
      return res.status(404).send("Movie was not created");
    }
    
    res.status(200).send(movie);
  } catch (error) {
    res.status(500).send("Internal Server Error");
  }
})

router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;

    if (!req.body) {
      return res.status(400).send("No data provided");
    }
    
    const movie = await Controller.updateMovie(id, req.body);

    if (!movie) {
      return res.status(404).send("Movie was not found and updated");
    }

    res.status(200).send(movie);
  } catch (error) {
    res.status(500).send("Internal Server Error");
  }
})

router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const movie = await Controller.deleteMovie(id);

    if (!movie) {
      return res.status(404).send("Movie was not found and deleted");
    }

    res.status(200).send(movie);
  } catch (error) {
    res.status(500).send("Internal Server Error");
  }
})

module.exports = router;