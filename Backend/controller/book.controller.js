import Book from "../model/book.model.js";

import cloudinary from "../config/cloudinary.js";
import supabase from "../config/supabase.js";

import streamifier from "streamifier";

/* -------------------- CLOUDINARY IMAGE UPLOAD -------------------- */

const uploadImageToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "bookstore/images",
      },
      (error, result) => {
        if (error) {
          return reject(error);
        }

        resolve(result);
      }
    );

    streamifier
      .createReadStream(buffer)
      .pipe(stream);
  });
};

/* -------------------- SUPABASE PDF UPLOAD -------------------- */

const uploadPdfToSupabase = async (file) => {
  const fileName = file.originalname; // ✅ SAME NAME AS USER UPLOADED

  const { error } = await supabase.storage
    .from("pdfs")
    .upload(fileName, file.buffer, {
      contentType: "application/pdf",
      upsert: true, // ✅ allows same name overwrite
    });

  if (error) {
    throw error;
  }

  const { data } = supabase.storage
    .from("pdfs")
    .getPublicUrl(fileName);

  return {
    url: data.publicUrl,
    fileName,
  };
};
/* -------------------- DELETE IMAGE -------------------- */

const deleteImageFromCloudinary = async (
  imageUrl
) => {
  try {

    if (!imageUrl) return;

    const imageParts =
      imageUrl.split("/upload/")[1];

    const publicId =
      imageParts
        .replace(/^v\d+\//, "")
        .replace(/\.[^/.]+$/, "");

    await cloudinary.uploader.destroy(
      publicId
    );

  } catch (err) {

    console.log(
      "Cloudinary delete error:",
      err.message

    );

  }
};

/* -------------------- DELETE PDF -------------------- */

const deletePdfFromSupabase = async (
  pdfUrl
) => {
  try {

    if (!pdfUrl) return;

    const fileName =
      decodeURIComponent(
        pdfUrl.split("/").pop()
      );

    await supabase.storage
      .from("pdfs")
      .remove([fileName]);

  } catch (err) {

    console.log(
      "Supabase delete error:",
      err.message
    );

  }
};
export const addBook = async (req, res) => {
  try {

    const {
      title,
      author,
      category,
      price,
      description,
    } = req.body;

    // Validation

    if (
      !req.files ||
      !req.files.image ||
      !req.files.pdf
    ) {
      return res.status(400).json({
        message: "Image and PDF are required.",
      });
    }

    // Upload image to Cloudinary

    const imageResult =
      await uploadImageToCloudinary(
        req.files.image[0].buffer
      );

    // Upload PDF to Supabase

    const pdfResult =
      await uploadPdfToSupabase(
        req.files.pdf[0]
      );

    // Save book in MongoDB

    const newBook = new Book({
      title,
      author,
      category,
      price,
      description,

      image:
        imageResult.secure_url,

      pdfUrl:
        pdfResult.url,
    });

    await newBook.save();

    res.status(201).json({
      message:
        "Book uploaded successfully",
      book: newBook,
    });

  } catch (error) {

    console.log(
      "ADD BOOK ERROR"
    );

    console.log(error);

    res.status(500).json({
      message:
        "Error uploading book",
      error: error.message,
    });

  }
};

export const getBooks = async (req, res) => {
  try {

    const books = await Book.find().sort({
      createdAt: -1,
    });

    res.status(200).json(books);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Error fetching books",
      error: error.message,
    });

  }
};

export const getFreeBooks = async (req, res) => {
  try {

    const books = await Book.find({
      price: 0,
    }).sort({
      createdAt: -1,
    });

    res.status(200).json(books);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Error fetching free books",
      error: error.message,
    });

  }
};



export const getBookById = async (req, res) => {
  try {

    const book = await Book.findById(
      req.params.id
    );

    if (!book) {

      return res.status(404).json({
        message: "Book not found",
      });

    }

    res.status(200).json(book);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Error fetching book",
      error: error.message,
    });

  }
};

export const deleteBook = async (req, res) => {
  try {

    const book = await Book.findById(
      req.params.id
    );

    if (!book) {
      return res.status(404).json({
        message: "Book not found",
      });
    }

    // Delete image from Cloudinary

    await deleteImageFromCloudinary(
      book.image
    );

    // Delete PDF from Supabase

    await deletePdfFromSupabase(
      book.pdfUrl
    );

    // Delete MongoDB document

    await Book.findByIdAndDelete(
      req.params.id
    );

    res.status(200).json({
      message:
        "Book deleted successfully",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Delete failed",
      error: error.message,
    });

  }
};


export const updateBook = async (
  req,
  res
) => {

  try {

    const book =
      await Book.findById(req.params.id);

    if (!book) {

      return res.status(404).json({
        message: "Book not found",
      });

    }

    const updatedData = {

      title: req.body.title,
      author: req.body.author,
      category: req.body.category,
      price: req.body.price,
      description: req.body.description,

    };

    // ---------- IMAGE ----------

    if (
      req.files &&
      req.files.image
    ) {

      await deleteImageFromCloudinary(
        book.image
      );

      const imageResult =
        await uploadImageToCloudinary(
          req.files.image[0].buffer
        );

      updatedData.image =
        imageResult.secure_url;

    }

    // ---------- PDF ----------

    if (
      req.files &&
      req.files.pdf
    ) {

      await deletePdfFromSupabase(
        book.pdfUrl
      );

      const pdfResult =
        await uploadPdfToSupabase(
          req.files.pdf[0]
        );

      updatedData.pdfUrl =
        pdfResult.url;

    }

    const updatedBook =
      await Book.findByIdAndUpdate(

        req.params.id,

        updatedData,

        {
          new: true,
        }

      );

    res.status(200).json({
      message:
        "Book updated successfully",
      book: updatedBook,
    });

  }

  catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Update failed",
      error: error.message,
    });

  }

};