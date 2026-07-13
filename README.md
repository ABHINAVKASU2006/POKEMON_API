# POKEMON_API
# Pokemon Management System API

A Node.js and Express backend REST API for managing Pokemon data, featuring user authentication, protected routes, and cloud-hosted image uploads via Cloudinary.

---

##  Features

- **User Authentication:** 
  - Register new users with hashed passwords (using `bcrypt`).
  - Log in users and issue JSON Web Tokens (JWT) for session management.
- **Pokemon CRUD Management:**
  - Create new Pokemon records with images.
  - Read all Pokemon (populated with the creator's user details) or fetch by ID.
  - Update Pokemon details.
  - Delete Pokemon records.
- **Image Upload:**
  - Integrated with `multer` to store temporary files.
  - Integrated with the `Cloudinary` SDK to upload Pokemon images to the cloud.
- **Route Security:**
  - Protected endpoints requiring a valid JWT bearer token.

---

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB & Mongoose (ODM)
- **Security:** bcrypt (password hashing), jsonwebtoken (JWT authentication)
- **File Handling:** Multer (multipart form data parsing)
- **Cloud Media Storage:** Cloudinary

---

## 📂 Project Structure

```text
├── config/
│   └── db.js                 # MongoDB connection configuration (environment-ready)
├── controllers/
│   ├── authController.js     # User registration and login logic
│   └── pokemonController.js  # Pokemon CRUD and Cloudinary upload logic
├── middleware/
│   ├── auth.js               # JWT verification middleware
│   └── upload.js             # Multer configuration for file uploads
├── models/
│   ├── User.js               # Mongoose Schema for Users
│   └── Pokemon.js            # Mongoose Schema for Pokemons
├── routes/
│   ├── authRoutes.js         # Routes for authentication (/api/auth)
│   └── pokemonRoutes.js      # Routes for Pokemon operations (/api/pokemon)
├── uploads/                  # Temporary local storage for uploaded images
├── .env.example              # Sample environment variables file
├── index.js                  # Main server entry point
├── package.json              # Project dependencies and script scripts
└── package-lock.json         # Lockfile
```
