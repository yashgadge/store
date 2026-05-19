# Store Rating Platform

A full-stack web application designed for rating and managing stores with Role-Based Access Control (RBAC). The platform allows Normal Users to rate stores, Store Owners to view ratings for their businesses, and System Administrators to manage users, stores, and oversee the entire system.

## 🚀 Features

### 👤 Normal Users
* Sign up and log in via a dedicated portal.
* View a list of all registered stores.
* Submit, update, and manage ratings (1 to 5) for different stores.
* Search and find stores to rate.

### 🏪 Store Owners
* Secure login via the owner portal.
* View stores assigned to them.
* Check average ratings and read user feedback for their stores.

### 🛠️ System Administrators
* Secure login via the admin portal.
* Complete dashboard for system overview.
* Add, manage, and delete users across all roles (Admin, Owner, User).
* Add, manage, and delete stores, and assign them to owners.
* Monitor global average ratings and platform metrics.

## 💻 Tech Stack

* **Frontend:** React.js, React Router DOM, Vanilla CSS (Custom Design System).
* **Backend:** Node.js, Express.js.
* **Database:** MySQL.
* **Authentication:** JSON Web Tokens (JWT) & bcrypt for password hashing.
* **Validation:** Express-Validator (Backend), Custom React State Validation (Frontend).

## ⚙️ Local Setup Instructions

### Prerequisites
* Node.js (v14 or higher)
* MySQL Server running locally

### 1. Database Setup
1. Open your MySQL client or CLI and create a database:
   ```sql
   CREATE DATABASE store_rating_db;
   ```
2. The tables and schema will be initialized automatically, but you can also manually run the queries found in `backend/migrations/001_create_tables.sql`.

### 2. Backend Setup
1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend/` directory with the following variables:
   ```env
   DATABASE_URL=mysql://root:YOUR_MYSQL_PASSWORD@localhost:3306/store_rating_db
   JWT_SECRET=super_secret_store_rating_key_123!
   ```
   *(Update `YOUR_MYSQL_PASSWORD` if you have one, otherwise leave it empty `mysql://root@localhost...`)*
4. Run the seed file to populate the database with dummy data and default accounts:
   ```bash
   node seed.js
   ```
5. Start the backend development server:
   ```bash
   npm run dev
   ```

### 3. Frontend Setup
1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the React development server:
   ```bash
   npm start
   ```
4. The application will be available at `http://localhost:3000`.

## 🔑 Default Seeded Accounts

If you have run `node seed.js`, you can log in with the following credentials (Password for all accounts is `Password@123`):

* **Admin:** `admin@system.com`
* **Store Owner:** `priya.s@fresho.in`
* **Normal User:** `amit@user.in`

## 🛡️ Security & Validation

* Strong password enforcement (8-16 characters, 1 uppercase, 1 special character).
* Input sanitization to prevent XSS.
* Parameterized queries to prevent SQL Injection.
* Stateless authentication using JWT tokens stored securely.
