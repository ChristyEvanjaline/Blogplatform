# Blog Platform with Comments

A full-stack web application that allows users to create, manage, and share blog posts with interactive comments.

## Features

- User Registration and Login
- Secure Password Hashing
- JWT Authentication
- Create Blog Posts
- View All Blog Posts
- Edit Own Blog Posts
- Delete Own Blog Posts
- Add Comments to Posts
- View Comments
- MongoDB Database Integration
- Responsive User Interface

## Technologies Used

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- Bcrypt.js

## Project Structure

```text
BlogPlatform/
│
├── backend/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── dashboard.html
│   ├── index.html
│   ├── login.html
│   ├── post.html
│   ├── register.html
│   ├── script.js
│   └── style.css
│
└── .gitignore
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/ChristyEvanjaline/BlogPlatform.git
```

### 2. Navigate to Backend

```bash
cd BlogPlatform/backend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/blogplatform
JWT_SECRET=your_secret_key
```

### 5. Start the Backend Server

```bash
npm start
```

### 6. Run the Frontend

Open the frontend folder using Visual Studio Code and launch `index.html` or `register.html` using Live Server.

## Database

MongoDB is used to store user information, blog posts, and comments.

## Author

**Jensy Sherine**

## Project Title

Blog Platform with Comments
