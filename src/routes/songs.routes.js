const express = require("express");

const router = express.Router();

const songsController = require("../controllers/songs.controller");

const validateRequest = require("../middleware/validate");

router.route("/")
    .get(songsController.getAll)
    .post(
        validateRequest("POST"),
        songsController.create
    )
    .all((req, res) => {
        res.set("Allow", "GET, HEAD, POST");

        res.status(405).json({
            error: {
                status: 405,
                message: "Method not allowed"
            }
        });
    });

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
    .all((req, res) => {
        res.set("Allow", "GET, HEAD, PUT, PATCH, DELETE");

        res.status(405).json({
            error: {
                status: 405,
                message: "Method not allowed"
            }
        });
    });

module.exports = router;
