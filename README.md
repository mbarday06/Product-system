# 🛍️ Products Management System

A full-stack CRUD application built with **Node.js (Express)**, **React (Vite)**, and **PostgreSQL (Prisma ORM)**.  
This system supports **user authentication**, **category/product management**, **bulk CSV uploads**, and **report downloads** in **CSV/XLSX** format.

---

## ⚙️ Tech Stack

| Layer | Technology |
|--------|-------------|
| **Frontend** | React (Vite), Axios |
| **Backend** | Node.js, Express.js |
| **Database** | PostgreSQL with Prisma ORM |
| **Authentication** | JWT (JSON Web Tokens) |
| **File Upload** | Multer + csv-parse |
| **Reporting** | Fast-CSV + ExcelJS |

---

## 🚀 Features Overview

### 👤 Authentication
- Register and Login using email & password
- Passwords stored securely using bcrypt
- JWT token-based authentication (1-hour expiry)
- Automatic logout on token expiry or invalid session

### 📂 Category Management
- Create, update, delete, and list categories
- Categories automatically linked to products

### 📦 Product Management
- Full CRUD operations
- Each product belongs to a category
- Supports pagination, sorting by price (asc/desc), and searching by product/category
- Image URLs supported

### 📤 Bulk Upload
- Upload a `.csv` file to add multiple products at once
- Automatically creates new categories if missing
- Handles large data gracefully without timeout errors

### 📊 Report Generation
- Download product reports in `.csv` or `.xlsx` format
- Filter reports by product/category name
- Authenticated download only (JWT required)

---

### 1️⃣ Frontend Setup
```bash
cd client
npm install
npm run build
npm run preview

```
### 1️⃣ Backend Setup
```bash
cd server
cp .env.example .env          # Update DATABASE_URL and JWT_SECRET
npm install
npx prisma generate
npx prisma db push
npm run start

