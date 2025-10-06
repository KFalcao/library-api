import { Router } from "express";
import { CreateAuthorController } from "./controllers/CreateAuthorController";
import { CreateBookController } from "./controllers/CreateBookController";
import { CreateGenreController } from "./controllers/CreateGenreController";
import { FindAuthorController } from "./controllers/FindAuthorController";
import { FindBookController } from "./controllers/FindBookController";
import { FindGenreController } from "./controllers/FindGenreController";

export const router = Router();

const createBook = new CreateBookController();
const findBook = new FindBookController();

const createGenre = new CreateGenreController();
const findGenre = new FindGenreController();

const createAuthor = new CreateAuthorController();
const findAuthor = new FindAuthorController();

// Books
router.post("/books", createBook.handle);
router.get("/books", findBook.handle);

// Genres
router.post("/genres", createGenre.handle);
router.get("/genres", findGenre.handle);

// Authors
router.post("/authors", createAuthor.handle);
router.get("/authors", findAuthor.handle);
