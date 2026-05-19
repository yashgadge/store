# Store Rating Platform

A full-stack web application that allows users to find, rate, and review stores. 
Built using ReactJS, ExpressJS, and MySQL.

## Features
- **Role-Based Authentication**: Separate dashboards for System Administrators, Store Owners, and Normal Users.
- **System Admin**: Can add new users/admins, create stores, assign stores to owners, and view system statistics.
- **Store Owner**: Can view their assigned stores and the ratings/reviews left by users.
- **Normal User**: Can browse all stores, leave ratings (1-5), and update their ratings.
- **Security**: Robust validation using `express-validator`, password hashing with `bcrypt`, and secure JWT-based API endpoints.

## Prerequisites
- Node.js (v14 or higher)
- MySQL Server

## Installation & Setup

1. **Clone or Download the Repository**

2. **Database Setup**
   - Log in to your MySQL database and create a new database:
     ```sql
     CREATE DATABASE store_rating_db;
     ```
   - Run the initial schema migration located in `backend/migrations/001_create_tables.sql` against your new database.

3. **Backend Setup**
   - Navigate to the `backend` directory:
     ```bash
     cd backend
     npm install
     ```
   - Rename `.env.example` to `.env` (or create a `.env` file) and update it with your MySQL credentials:
     ```env
     PORT=5000
     DATABASE_URL=mysql://root:yourpassword@localhost:3306/store_rating_db
     JWT_SECRET=your_super_secret_jwt_key
     ```
   - **(Optional) Seed Demo Data**: To populate the database with realistic sample users, stores, and ratings, run:
     ```bash
     node seed.js
     ```
   - Start the backend server:
     ```bash
     npm run dev
     ```

4. **Frontend Setup**
   - Open a new terminal window and navigate to the `frontend` directory:
     ```bash
     cd frontend
     npm install
     ```
   - Start the frontend development server:
     ```bash
     npm start
     ```
   - The app will automatically open in your browser at `http://localhost:3000`.

## Demo Data Credentials
If you ran `node seed.js`, the following test accounts are available (All passwords are `Password@123`):
- **System Admin**: `admin@system.com`
- **Store Owner**: `sarah.j@freshfoods.com`
- **Normal User**: `alex@user.com`

## Tech Stack
- **Frontend**: ReactJS, React Router v6, Axios, Vanilla CSS
- **Backend**: ExpressJS, JSON Web Tokens (JWT), Express Validator
- **Database**: MySQL, `mysql2` driver
