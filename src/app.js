const express = require("express");

const app = express();

const requestId = require("./middleware/requestId");
const logger = require("./middleware/logger");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");

const songsRoutes = require("./routes/songs.routes");

app.use(requestId);

app.use(logger);

app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        name: "Songs API",
        version: "1.0.0",
        description: "API for managing songs",
        endpoints: {
            songs: "/api/songs"
        }
    });
});

app.use("/api/songs", songsRoutes);

app.use(notFound);

app.use(errorHandler);

module.exports = app;