import mongoose from "mongoose";
import dotenv from "dotenv";
import Book from "./model/book.model.js";

dotenv.config();

const books = [
  // FREE BOOKS
  {
    title: "Harry Potter and the Sorcerer's Stone",
    author: "J.K. Rowling",
    price: 0,
    category: "Fantasy",
    image: "https://picsum.photos/300/200?1",
    description: "A magical adventure begins at Hogwarts.",
    isFree: true
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    price: 0,
    category: "Self Help",
    image: "https://picsum.photos/300/200?2",
    description: "Small habits create big results.",
    isFree: true
  },
  {
    title: "Clean Code",
    author: "Robert C. Martin",
    price: 0,
    category: "Programming",
    image: "https://picsum.photos/300/200?3",
    description: "Best coding practices for developers.",
    isFree: true
  },

  // FANTASY
  {
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    price: 450,
    category: "Fantasy",
    image: "https://picsum.photos/300/200?4",
    description: "A grand fantasy quest.",
    isFree: false
  },
  {
    title: "Percy Jackson",
    author: "Rick Riordan",
    price: 399,
    category: "Fantasy",
    image: "https://picsum.photos/300/200?5",
    description: "Greek mythology meets modern world.",
    isFree: false
  },

  // HORROR
  {
    title: "Dracula",
    author: "Bram Stoker",
    price: 350,
    category: "Horror",
    image: "https://picsum.photos/300/200?6",
    description: "Classic vampire horror novel.",
    isFree: false
  },
  {
    title: "It",
    author: "Stephen King",
    price: 599,
    category: "Horror",
    image: "https://picsum.photos/300/200?7",
    description: "A terrifying evil awakens again.",
    isFree: false
  },

  // ACADEMICS
  {
    title: "Engineering Mathematics",
    author: "B.S. Grewal",
    price: 799,
    category: "Academics",
    image: "https://picsum.photos/300/200?8",
    description: "Complete engineering math guide.",
    isFree: false
  },
  {
    title: "Organic Chemistry",
    author: "Morrison & Boyd",
    price: 699,
    category: "Academics",
    image: "https://picsum.photos/300/200?9",
    description: "Comprehensive chemistry reference.",
    isFree: false
  },

  // PROGRAMMING
  {
    title: "JavaScript: The Good Parts",
    author: "Douglas Crockford",
    price: 650,
    category: "Programming",
    image: "https://picsum.photos/300/200?10",
    description: "Best practices in JavaScript.",
    isFree: false
  },
  {
    title: "Python Crash Course",
    author: "Eric Matthes",
    price: 720,
    category: "Programming",
    image: "https://picsum.photos/300/200?11",
    description: "Hands-on introduction to Python.",
    isFree: false
  },

  // SELF HELP
  {
    title: "The Power of Now",
    author: "Eckhart Tolle",
    price: 420,
    category: "Self Help",
    image: "https://picsum.photos/300/200?12",
    description: "Guide to living in the present.",
    isFree: false
  },
  {
    title: "Think Like a Monk",
    author: "Jay Shetty",
    price: 480,
    category: "Self Help",
    image: "https://picsum.photos/300/200?13",
    description: "Train your mind for peace and purpose.",
    isFree: false
  },

  // FINANCE
  {
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    price: 399,
    category: "Finance",
    image: "https://picsum.photos/300/200?14",
    description: "Financial lessons and mindset.",
    isFree: false
  },
  {
    title: "Think and Grow Rich",
    author: "Napoleon Hill",
    price: 360,
    category: "Finance",
    image: "https://picsum.photos/300/200?15",
    description: "Classic success principles.",
    isFree: false
  },

  // ROMANCE
  {
    title: "Pride and Prejudice",
    author: "Jane Austen",
    price: 320,
    category: "Romance",
    image: "https://picsum.photos/300/200?16",
    description: "A timeless romance novel.",
    isFree: false
  },
  {
    title: "Me Before You",
    author: "Jojo Moyes",
    price: 410,
    category: "Romance",
    image: "https://picsum.photos/300/200?17",
    description: "A touching modern love story.",
    isFree: false
  },

  // MYSTERY
  {
    title: "Sherlock Holmes",
    author: "Arthur Conan Doyle",
    price: 450,
    category: "Mystery",
    image: "https://picsum.photos/300/200?18",
    description: "Legendary detective mysteries.",
    isFree: false
  },
  {
    title: "Gone Girl",
    author: "Gillian Flynn",
    price: 499,
    category: "Mystery",
    image: "https://picsum.photos/300/200?19",
    description: "Psychological suspense thriller.",
    isFree: false
  }
];

const seedBooks = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Book.deleteMany();
    console.log("Old books deleted");

    await Book.insertMany(books);
    console.log("Books inserted successfully");

    process.exit();
  } catch (error) {
    console.log("SEED ERROR:", error);
    process.exit(1);
  }
};

seedBooks();