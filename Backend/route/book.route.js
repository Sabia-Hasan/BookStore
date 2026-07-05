import express from "express";

import {
  addBook,
  getBooks,
  getFreeBooks,
  deleteBook,
  getBookById,
  updateBook,
} from "../controller/book.controller.js";

import upload from "../middleware/upload.js";

const router = express.Router();

router.post(
  "/add",
  upload.fields([
    {
      name: "image",
      maxCount: 1,
    },
    {
      name: "pdf",
      maxCount: 1,
    },
  ]),
  addBook
);

router.get("/", getBooks);

router.get("/free", getFreeBooks);

router.get(
  "/:id",
  getBookById
);

router.put(
  "/:id",
  upload.fields([
    {
      name: "image",
      maxCount: 1,
    },
    {
      name: "pdf",
      maxCount: 1,
    },
  ]),
  updateBook
);

router.delete(
  "/:id",
  deleteBook
);

export default router;