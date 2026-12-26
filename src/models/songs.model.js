const fs = require("fs/promises");
const path = require("path");
const crypto = require("crypto");

const filePath = path.join(
    __dirname,
    "../../data/songs.json"
);

async function readSongs() {
    const content = await fs.readFile(filePath, "utf8");
    return JSON.parse(content);
}

async function saveSongs(songs) {
    await fs.writeFile(filePath,JSON.stringify(songs, null, 2));
}

async function getAllSongs(artist) {
    const songs = await readSongs();

    if (!artist) {
        return songs;
    }

    return songs.filter(
        song => song.artist.toLowerCase() === artist.toLowerCase()
    );
}

async function getSongById(id) {
    const songs = await readSongs();

    return songs.find(song => song.id === id);
}

function validateSong(data, mode) {
    const errors = [];

    const allowedFields = ["title", "artist", "genre", "durationSec"];

    if (!data || typeof data !== "object" || Array.isArray(data)) {
        return ["Request body must be a JSON object"];
    }

    for (const field of Object.keys(data)) {
    if (!allowedFields.includes(field)) {
        errors.push(`${field} is not allowed`);
    }
    }

    if (mode === "PATCH" && Object.keys(data).length === 0) {
        errors.push("At least one field must be provided");
    }

    for (const field of ["title", "artist", "genre"]) {
        if (mode !== "PATCH" || data[field] !== undefined) {
        if (
            typeof data[field] !== "string" ||
            data[field].trim() === ""
        ) {
            errors.push(`${field} must be a non-empty string`);
        }
        }
    }

    if (mode !== "PATCH" || data.durationSec !== undefined) {
        if (
        !Number.isInteger(data.durationSec) ||
        data.durationSec <= 0
        ) {
            errors.push("durationSec must be a positive integer");
        }
    }

    return errors;
}

async function createSong(data) {
    const songs = await readSongs();

    const now = new Date().toISOString();

    const newSong = {
        id: crypto.randomUUID(),
        title: data.title.trim(),
        artist: data.artist.trim(),
        genre: data.genre.trim(),
        durationSec: data.durationSec,
        createdAt: now,
        updatedAt: now
    };

    songs.push(newSong);
    await saveSongs(songs);

    return newSong;
}

async function updateSong(id, data) {
    const songs = await readSongs();

    const index = songs.findIndex(song => song.id === id);

    if (index === -1) {
        return null;
    }

    const updatedSong = {
        ...songs[index],
        ...data,
        updatedAt: new Date().toISOString()
    };

    for (const field of ["title", "artist", "genre"]) {
    if (updatedSong[field] !== undefined) {
            updatedSong[field] = updatedSong[field].trim();
        }
    }

    songs[index] = updatedSong;

    await saveSongs(songs);

    return updatedSong;
}

async function deleteSong(id) {
    const songs = await readSongs();

    const index = songs.findIndex(song => song.id === id);

    if (index === -1) {
        return false;
    }

    songs.splice(index, 1);

    await saveSongs(songs);

    return true;
}

module.exports = {
    getAllSongs,
    getSongById,
    validateSong,
    createSong,
    updateSong,
    deleteSong
};
