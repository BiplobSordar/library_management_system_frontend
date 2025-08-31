# Minimal Library Management System 📚

A minimal and functional library management system built with **React, Redux Toolkit Query (RTK Query), TypeScript**, **Node.js**, **Express**, and **MongoDB**. This system allows users to view, add, edit, delete, and borrow books, and view a borrow summary—all in a clean, responsive, and easy-to-use interface.

**Live Demo:**  
Frontend: 
Backend: 

**GitHub Repository:**  
Frontend: 
Backend: 

---

## Table of Contents

- [Features](#features)
- [Technologies](#technologies)
- [Project Structure](#project-structure)
- [Setup & Installation](#setup--installation)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
- [UI/UX](#uiux)
- [Bonus Features](#bonus-features)
- [Future Improvements](#future-improvements)

---

## Features

### Public Routes 🚀

- All pages accessible without login.
- Focused on book and borrow management.

### Book Management 🛠️

- View books in a table format with columns: Title, Author, Genre, ISBN, Copies, Availability, Actions.
- **Add Book:** Form to create new books.
- **Edit Book:** Update existing book info.
- **Delete Book:** Remove book with confirmation.
- **Borrow Book:** Borrow books directly from the table.

**Business Logic:**

- Books with 0 copies are marked as unavailable.
- Borrow quantity cannot exceed available copies.

### Borrow Summary

- Shows all borrowed books and total quantity borrowed.
- Aggregated summary retrieved from API.

### Landing Page Components

- Navbar with links: All Books, Add Book, Borrow Summary
- Book Table/List/Grid with actions
- Footer with site info

---

## Technologies

**Frontend:**

- React + TypeScript
- Redux Toolkit + RTK Query
- Tailwind CSS

**Backend:**

- Node.js + Express.js
- MongoDB + Mongoose
- RESTful API

**Others:**

- AWS Deplowment on EC2

---

## Setup & Installation

# =========================

## Frontend Setup

## =========================

## 1. Clone the repository

git clone

### 2. Navigate into the project folder

cd Library-Management-System-Frontend

### 3. Install dependencies

npm install

#

### 4. Start the development server

npm run dev

## =========================

## Backend Setup

## =========================

## 1. Clone the repository

git clone 

### 2. Navigate into the project folder


### 3. Install dependencies

npm install

### 4. Start the server

npm run server
