const songsModel = require("../models/songs.model");

function validateRequest(mode) {
    return (req, res, next) => {
        const errors = songsModel.validateSong(
            req.body, mode
        );

    if (errors.length > 0) {
        return res.status(400).json({
            error: {
                status: 400,
                message: "Validation failed",
                details: errors
            }
        });
    }

    next();
    };
}

module.exports = validateRequest;
