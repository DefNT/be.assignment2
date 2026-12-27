const songsModel = require("../models/songs.model");

async function getAll(req, res) {
    const artist = req.query.artist;

    if (artist !== undefined && typeof artist !== "string") {
        return res.status(400).json({
            error: {
                status: 400,
                message: "artist must be a single value"
            }
        });
    }

    const songs = await songsModel.getAllSongs(artist);

    res.status(200).json({
        count: songs.length,
        data: songs
    });
}

async function getById(req, res) {
    const song = await songsModel.getSongById(req.params.id);

    if (!song) {
        return res.status(404).json({
            error: {
                status: 404,
                message: "Song not found"
            }
        });
    }

    res.status(200).json({
        data: song
    });
}

async function create(req, res) {
    const song = await songsModel.createSong(req.body);

    res.location(`/api/songs/${song.id}`);

    res.status(201).json({
        data: song
    });
}

async function replace(req, res) {
    const song = await songsModel.updateSong(req.params.id,req.body);

    if (!song) {
        return res.status(404).json({
            error: {
                status: 404,
                message: "Song not found"
            }
        });
    }

    res.status(200).json({
        data: song
    });
}

async function update(req, res) {
    const song = await songsModel.updateSong(req.params.id,req.body);

    if (!song) {
        return res.status(404).json({
            error: {
                status: 404,
                message: "Song not found"
            }
        });
    }

    res.status(200).json({
        data: song
    });
}

async function remove(req, res) {
    const deleted = await songsModel.deleteSong(req.params.id);

    if (!deleted) {
        return res.status(404).json({
            error: {
                status: 404,
                message: "Song not found"
            }
        });
    }

    res.status(204).end();
}

module.exports = {
    getAll,
    getById,
    create,
    replace,
    update,
    remove
};
