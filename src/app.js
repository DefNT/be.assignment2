const express = require("express");

const app = express();

const requestId = require("./middleware/requestId");
const logger = require("./middleware/logger");
const methodNotAllowed = require("./middleware/methodNotAllowed");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");

const songsRoutes = require("./routes/songs.routes");

app.use(requestId);
app.use(logger);
app.use(express.json());

app.route("/")
    .get((req, res) => {
        res.status(200).json({
            fullName: "Zhortbas Turlykhan",
            group: "SE-2530",
            variant: 7,
            resource: "Songs",
            endpoints: [
                "GET /",
                "GET /api/songs",
                "GET /api/songs?artist=Queen",
                "GET /api/songs/:id",
                "POST /api/songs",
                "PUT /api/songs/:id",
                "PATCH /api/songs/:id",
                "DELETE /api/songs/:id"
            ]
        });
    })
    .all(methodNotAllowed("GET, HEAD"));

app.use("/api/songs", songsRoutes);

app.use(notFound);

app.use(errorHandler);

module.exports = app;