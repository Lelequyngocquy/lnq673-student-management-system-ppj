# Student Management System (Fullstack)

A lightweight and efficient Fullstack web application to manage student records. This project provides a clean interface to view, add, search, update, and delete student information seamlessly.

## Screenshots

### Student Management Dashboard

_(Here you can search, view the list of students, and add new ones)_
![Management Page](images/management.png)

### Student Detail & Editing Info

_(View detailed profiles, toggle edit mode, or remove a student)_
![Edit Info Page](images/edit_info.png)

---

## Features

Based on the implemented features, this app allows you to:

- **Real-time Search:** Instantly filter students by their ID or Name using Regex matching.
- **CRUD Operations:** \* Add new students (with ID duplication checks).
  - View detailed student profiles.
  - Update existing student data (Name, ID, Address, Pass status).
  - Delete student records with confirmation prompts.
- **Responsive UI:** Built with Bootstrap and Bootstrap Icons for a clean, mobile-friendly design.

## Tech Stack

**Frontend (Client):**

- React.js (with `react-router-dom` for navigation)
- Axios (for API requests)
- Bootstrap 5

**Backend (Server):**

- Node.js & Express.js
- MySQL Database
- Sequelize ORM (Object-Relational Mapping)
- CORS enabled

---

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.
Clone the repository

```bash
git clone https://github.com/Lelequyngocquy/lnq673-music-streaming-platform-ppj.git
cd lnq673-music-streaming-platform-ppj
```

### Prerequisites

- Node.js installed
- MySQL server running locally

### 1. Database Setup

1. Create a MySQL database named `StudentManager`.
2. The database credentials in the backend are currently set to default `username: "root"` with no password. If your local MySQL has a password, update the configuration in `server/config/config.json`.

### 2. Backend Setup

Open a terminal and navigate to the server directory:

```bash
cd server
npm install
npm start
```

_The Express server will start running on http://localhost:5000 and automatically sync the database tables._

### 3. Frontend Setup

Open a new terminal and navigate to the client directory:

```bash
cd client
npm install
npm start
```

_The React application will launch in your browser (usually on http://localhost:3000)._

---
