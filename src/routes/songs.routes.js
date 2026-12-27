const express = require("express");

const router = express.Router();

const songsController = require("../controllers/songs.controller");
const validateRequest = require("../middleware/validate");
const methodNotAllowed = require("../middleware/methodNotAllowed");

router.route("/")
    .get(songsController.getAll)
    .post(
        validateRequest("POST"),
        songsController.create
    )
    .all(methodNotAllowed("GET, HEAD, POST"));

router.route("/:id")
    .get(songsController.getById)
    .put(
        validateRequest("PUT"),
        songsController.replace
    )
    .patch(
        validateRequest("PATCH"),
        songsController.update
    )
    .delete(songsController.remove)
    .all(methodNotAllowed("GET, HEAD, PUT, PATCH, DELETE"));

module.exports = router;