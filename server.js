const express = require("express");
const mongoose = require("mongoose");

const MovieRoute = require("./route/movie");
const ShowRoute = require("./route/tvshow");

const app = express();

async function connectToMongoDB() {
  try {
    await mongoose.connect("mongodb://localhost:27017/netflix");
    console.log("MongoDB is Connected");
  } catch (error) {
    console.log(error);
  }
}

connectToMongoDB();


app.get("/", (req, res) => {
    res.send("Welcome to the Netflix API");
})

app.use("/movies", MovieRoute);
app.use("/shows", ShowRoute);

app.listen(5123, () => {
    console.log("server is running at http://localhost:5123");
});