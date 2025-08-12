let Controller = {}
const Show = require("../models/tvshow");

Controller.getShows = async (rawFilter) => {
    let filter = {};

    if (rawFilter.genre) {
      filter.genre = rawFilter.genre;
    }

    if (rawFilter.premiere_year) {
        filter.premiere_year = { $gt: rawFilter.premiere_year };
    }
    
    if (rawFilter.rating) {
      filter.rating = { $gt: rawFilter.rating };
    }

    try {
        const shows = await Show.find(filter);
        return shows;
    } catch (error) {
        return;
    }
}

Controller.getShowById = async (id) => {
    try {
        const show = await Show.findById(id);
        return show;
    } catch (error) {
        return;
    }
}

Controller.createShow = async (show) => {
    try {
        const newShow = await Show.create(show);
        return newShow;
    } catch (error) {
        return;
    }
}

Controller.updateShow = async (id, show) => {
    try {
        const updatedShow = await Show.findByIdAndUpdate(id, show, { new: true });
        return updatedShow;
    } catch (error) {
        return;
    }
}

Controller.deleteShow = async (id) => {
    try {
        const deletedShow = await Show.findByIdAndDelete(id);
        return deletedShow;
    } catch (error) {
        return;
    }
}

module.exports = Controller;
