let Controller = {}
const Movie = require("../models/movie");

Controller.getMovies = async (rawFilter) => {
    let filter = {};
    if (rawFilter.director) {
      filter.director = rawFilter.director;
    }

    if (rawFilter.genre) {
      filter.genre = rawFilter.genre;
    }

    if (rawFilter.rating) {
      filter.rating = { $gt: rawFilter.rating };
    }

    try {
        const movies = await Movie.find(filter);
        return movies;
    } catch (error) {
        return;
    }
}

Controller.getMovieById = async (id) => {
    try {
        const movie = await Movie.findById(id);
        return movie;
    } catch (error) {
        return;
    }
}

Controller.createMovie = async (movie) => {
    try {
        const newMovie = await Movie.create(movie);
        return newMovie;
    } catch (error) {
        return;
    }
}

Controller.updateMovie = async (id, movie) => {
    try {
        const updatedMovie = await Movie.findByIdAndUpdate(id, movie, { new: true });
        return updatedMovie;
    } catch (error) {
        return;
    }
}

Controller.deleteMovie = async (id) => {
    try {
        const deletedMovie = await Movie.findByIdAndDelete(id);
        return deletedMovie;
    } catch (error) {
        return;
    }
}

module.exports = Controller;
