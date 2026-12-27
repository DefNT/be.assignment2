# Assignment 2 — Songs API with Express

## Student Information

- **Student:** Zhortbas Turlykhan
- **Group:** SE-2530
- **Student ID (last digit):** 7
- **Variant:** 7
- **Resource:** Songs

## Project Overview

This project is a REST API for managing a collection of songs, developed using **Node.js and Express 5**

The project supports creating, retrieving, updating, filtering, and deleting songs. It follows an MVC-style architecture, separating routes, controllers, models, and middleware

Song data is stored in a local JSON file: `data/songs.json`

## Technologies Used

- Node.js 22+
- Express 5
- JavaScript (CommonJS)
- JSON file storage
- Postman for API testing

## Installation and Running

**Requirements:** Node.js version 22 or newer and npm

1. Install the project dependencies:

```bash
npm install
```

2. Start the server:

```bash
npm start
```

3. Alternatively, start the development server with automatic restarts:

```bash
npm run dev
```

By default, the API runs at:

`http://localhost:3000`

You can change the port by setting the `PORT` environment variable

## API Endpoints

The following endpoints are available:

| Method | Endpoint | Description | Status |
|---|---|---|---|
| GET | `/` | Get API information | 200 |
| GET | `/api/songs` | Retrieve all songs | 200 |
| GET | `/api/songs?artist=Queen` | Filter songs by artist | 200 |
| GET | `/api/songs/:id` | Retrieve a song by ID | 200 |
| POST | `/api/songs` | Create a new song | 201 |
| PUT | `/api/songs/:id` | Replace a song | 200 |
| PATCH | `/api/songs/:id` | Partially update a song | 200 |
| DELETE | `/api/songs/:id` | Delete a song | 204 |

### Song Data

A song contains the following fields:

| Field | Type | Description |
|---|---|---|
| `id` | String | Unique song identifier, generated using `crypto.randomUUID()` |
| `title` | String | Song title |
| `artist` | String | Artist name |
| `genre` | String | Music genre |
| `durationSec` | Number | Song duration in seconds |
| `createdAt` | String | Creation timestamp |
| `updatedAt` | String | Last update timestamp |

**Validation rules:**

- `title`, `artist`, and `genre` must be non-empty strings
- `durationSec` must be a positive integer
- POST and PUT require all four editable fields
- PATCH requires at least one editable field
- The server generates the ID and timestamps automatically

### Error Handling

The API handles errors using appropriate HTTP status codes:

| Status | Meaning |
|---|---|
| 400 | Invalid JSON or validation error |
| 404 | Song or route not found |
| 405 | HTTP method not allowed |
| 500 | Internal server error |

Unsupported methods on known routes also return an `Allow` response header indicating the supported methods

## Project Architecture

The application uses an MVC-style structure to separate responsibilities

1. **Middleware:** Every request passes through request ID generation, logging, and JSON body parsing. Validation middleware checks request data when creating or updating songs
2. **Routes:** The Express Router maps HTTP methods and URL paths to the appropriate middleware and controller functions
3. **Controllers:** Controllers process incoming requests, call the model, and send JSON responses with the appropriate HTTP status codes
4. **Models:** The model contains the application logic for validating songs and performing CRUD operations. It is also responsible for reading and writing `data/songs.json`

Unknown routes are handled by the not-found middleware, while unexpected errors are passed to the centralized error handler

## Project Structure

```text
be.assignment2/
│
├── data/
│   └── songs.json
│
├── postman/
│   └── assignment2.postman_collection.json
│
├── src/
│   ├── controllers/
│   │   └── songs.controller.js
│   │
│   ├── middleware/
│   │   ├── errorHandler.js
│   │   ├── logger.js
│   │   ├── methodNotAllowed.js
│   │   ├── notFound.js
│   │   ├── requestId.js
│   │   └── validate.js
│   │
│   ├── models/
│   │   └── songs.model.js
│   │
│   ├── routes/
│   │   └── songs.routes.js
│   │
│   ├── app.js
│   └── server.js
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## What Express Replaced

1. **Routing:** `if` statements used to compare the URL and HTTP method. Express provides `router.route()` and HTTP method handlers
2. **URL Parameters:** Previously, extracted song IDs using URL parsing and regular expressions. Express provides `req.params.id`
3. **Query Parameters:** Previously, used `new URL()` and `searchParams.get()`. Express provides `req.query`
4. **JSON Body Parsing:** Previously, manually collected request stream chunks and parsed them using `JSON.parse()`. Express provides `express.json()`
5. **JSON Responses:** Previously, used `writeHead()` and `JSON.stringify()` to construct responses. Express provides `res.status()` and `res.json()`
6. **Asynchronous Error Handling:** Express 5 automatically forwards rejected promises from asynchronous route handlers and middleware to the error-handling middleware

## Postman Testing

The project includes a Postman collection located at:

`postman/assignment2.postman_collection.json`

The following cases are covered:

- Retrieving all songs and filtering by artist
- Retrieving a song by its ID
- Creating a new song
- Replacing and partially updating a song
- Deleting a song
- Sending invalid JSON (400)
- Sending invalid song data (400)
- Requesting a non-existent song (404)
- Using an unsupported HTTP method (405)
- Requesting an unknown route (404)
