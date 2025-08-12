const express = require("express");

const router = express.Router();
const Controller = require("../controllers/tvshow");

router.get("/", async (req, res) => {
  try {
    const genre = req.query.genre;
    const rating = req.query.rating;
    const premiere_year = req.query.premiere_year;

    const shows = await Controller.getShows({genre, rating, premiere_year});

    if (!shows) {
      return res.status(404).send("Shows were not found");
    }
    
    res.status(200).send(shows);

  } catch (error) {
    res.status(500).send("Internal Server Error");
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const show = await Controller.getShowById(id);

    if (!show) {
      return res.status(404).send("Show was not found");
    }

    res.status(200).send(show);

  } catch (error) {
    res.status(500).send("Internal Server Error");
  }
});

router.post("/", async (req, res) => {
  try {
    if (!req.body) {
      return res.status(400).send("No data provided");
    }
    
    const { title, creator, premiere_year, end_year, seasons, genre, rating } = req.body;

    // end year is optional
    if (!title || !creator || !premiere_year || !seasons || !genre || !rating) {
        return res.status(400).send("All fields are required");
    }

    const show = await Controller.createShow({ title, creator, premiere_year, end_year, seasons, genre, rating });

    if (!show) {
      return res.status(404).send("Show was not created");
    }
    
    res.status(200).send(show);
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

    const { title, creator, premiere_year, end_year, seasons, genre, rating } = req.body;

    // end year is optional
    const show = await Controller.updateShow(id, { title, creator, premiere_year, end_year, seasons, genre, rating });

    if (!show) {
      return res.status(404).send("Show was not found and updated");
    }

    res.status(200).send(show);
  } catch (error) {
    res.status(500).send("Internal Server Error");
  }
})

router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const show = await Controller.deleteShow(id);

    if (!show) {
      return res.status(404).send("Show was not found and deleted");
    }

    res.status(200).send(show);
  } catch (error) {
    res.status(500).send("Internal Server Error");
  }
})

module.exports = router;