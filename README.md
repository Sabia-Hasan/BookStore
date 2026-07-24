# 📚 BookStore – Full Stack MERN Book Management System

A full-stack Book Management System built using the MERN Stack.

The application allows users to browse books, read PDFs online, manage wishlists and shopping carts, while providing an admin dashboard to upload, update, and delete books.

The project integrates MongoDB Atlas, Cloudinary, Supabase Storage, JWT Authentication, Render, and Vercel to provide a complete full-stack deployment experience.

---

## 🌐 Live Demo

### Frontend

https://book-store-amber-zeta.vercel.app

### Backend API

https://bookstore-backend-f2ww.onrender.com
---

# ✨ Features

## 👤 User Features

- 🔐 User Registration & Login using JWT Authentication
- 📚 Browse all available books
- 🔍 Search books by title, author, or category
- 🗂 Filter books by category
- ❤️ Add or remove books from Wishlist
- 🛒 Add books to Cart
- 📖 Read PDF books directly in the browser
- 🌙 Light & Dark Mode
- 📱 Fully Responsive Design for Desktop and Mobile

---

## 🛠 Admin Features

- ➕ Add new books
- ✏️ Edit existing books
- ❌ Delete books
- 🖼 Upload book cover images
- 📄 Upload PDF books
- ☁️ Cloudinary integration for image storage
- 📂 Supabase Storage integration for PDFs

---

## 🔒 Security Features

- JWT Authentication
- Password hashing using bcrypt
- Protected Admin Routes
- Secure Environment Variables

---
# 🛠 Tech Stack

## Frontend

- React.js
- Vite
- Tailwind CSS
- DaisyUI
- React Router DOM
- Axios
- React Hook Form
- React Hot Toast

---

## Backend

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT Authentication
- bcryptjs
- Multer

---

## Cloud Services

- Cloudinary (Image Storage)
- Supabase Storage (PDF Storage)

---

## Deployment

- Vercel (Frontend)
- Render (Backend)

---

## Version Control

- Git
- GitHub
- # 📂 Project Structure

```
BookStore/
│
├── Backend/
│   ├── config/
│   ├── controller/
│   ├── middleware/
│   ├── model/
│   ├── route/
│   ├── index.js
│   └── package.json
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── home/
│   │   ├── courses/
│   │   ├── cart/
│   │   ├── wishlist/
│   │   └── about/
│   └── package.json
│
└── README.md
```
# 🚀 Installation

## 1. Clone the repository

```bash
git clone https://github.com/Sabia-Hasan/BookStore.git
```

## 2. Navigate into the project folder

```bash
cd <project-folder>
```

Replace `<project-folder>` with the folder where you cloned the repository.

## 3. Install Backend Dependencies

```bash
cd Backend
npm install
```

## 4. Install Frontend Dependencies

Open a new terminal.

```bash
cd Frontend
npm install
```

## 5. Start the Backend Server

```bash
cd Backend
npm run dev
```

The backend runs at:

```
http://localhost:4001
```

## 6. Start the Frontend

Open another terminal.

```bash
cd Frontend
npm run dev
```

The frontend runs at:

```
http://localhost:5173
```
# 🔑 Environment Variables

Create a `.env` file inside the **Backend** folder and add the following variables:

```env
PORT=4001

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name

CLOUDINARY_API_KEY=your_cloudinary_api_key

CLOUDINARY_API_SECRET=your_cloudinary_api_secret

SUPABASE_URL=your_supabase_project_url

SUPABASE_KEY=your_supabase_service_role_key
```

---

Create another `.env` file inside the **Frontend** folder.

```env
VITE_API_URL=http://localhost:4001

VITE_EMAILJS_SERVICE_ID=your_service_id

VITE_EMAILJS_TEMPLATE_ID=your_template_id

VITE_EMAILJS_PUBLIC_KEY=your_public_key
```
# 📖 Usage

## User

- Create a new account or log in.
- Browse all available books.
- Search books by title, author, or category.
- Filter books using categories.
- Add books to your Wishlist.
- Add books to your Cart.
- Read available PDF books directly in the browser.
- Switch between Light and Dark mode.

---

## Admin

Admin users have additional privileges:

- Add new books
- Edit book details
- Delete books
- Upload book cover images
- Upload PDF files
- Manage the bookstore catalogue
- # 🔗 API Endpoints

### Base URL

```
https://bookstore-backend-f2ww.onrender.com
```

---

## Authentication

| Method | Endpoint | Description |
| :----: | :------- | :---------- |
| POST | `/user/signup` | Register a new user |
| POST | `/user/login` | Login an existing user |

---

## Books

| Method | Endpoint | Description |
| :----: | :------- | :---------- |
| GET | `/book` | Fetch all books |
| GET | `/book/free` | Fetch all free books |
| GET | `/book/:id` | Fetch a single book by ID |
| POST | `/book/add` | Add a new book (Admin) |
| PUT | `/book/:id` | Update an existing book (Admin) |
| DELETE | `/book/:id` | Delete a book (Admin) |
### API Features

- RESTful API architecture
- JWT-based Authentication
- CRUD Operations for Books
- Image Upload using Cloudinary
- PDF Upload using Supabase Storage
- MongoDB Atlas Integration
- JSON-based Request & Response
- # 🚀 Deployment

The application is deployed using modern cloud platforms.

## Frontend

- **Platform:** Vercel
- **Framework:** React + Vite
- **URL:** https://book-store-amber-zeta.vercel.app

---

## Backend

- **Platform:** Render
- **Runtime:** Node.js + Express
- **Base URL:**

```
https://bookstore-backend-f2ww.onrender.com
```

---

## Database

- MongoDB Atlas

---

## Cloud Storage

### Cloudinary

Stores:

- Book Cover Images

### Supabase Storage

Stores:

- Book PDFs

---

## Deployment Architecture

```text
React (Vercel)
       │
       ▼
Express API (Render)
       │
       ▼
MongoDB Atlas
       │
 ┌─────┴─────┐
 ▼           ▼
Cloudinary   Supabase
Images       PDFs
```
