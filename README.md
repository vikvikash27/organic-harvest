# Organic Harvest 🥕 Full-Stack E-Commerce App

Welcome to Organic Harvest! This is a complete full-stack e-commerce platform for fresh, organic food items, offering subscriptions and AI-powered recipe suggestions.

## ✨ Core Features

- **Customer Portal:** Product Browsing, Shopping Cart, User Authentication, Checkout, Subscriptions, Order History & Management.
- **AI Recipes:** Get recipe suggestions from Gemini based on your cart items.
- **Admin Panel:** Secure Login, Dashboard with Stats, Order Management, Product Management (Add/Edit), and User Management.

## 🛠️ Tech Stack & Architecture

This project is a monorepo containing two main parts:

- **`frontend/`**: A modern **React 19** application built with TypeScript and styled with **Tailwind CSS**. It uses **Vite** for a fast development experience.
- **`backend/`**: A robust **Node.js/Express.js** server that provides a REST API, manages application data, and integrates with the **Google Gemini API** for AI features.

```
.
├── backend/          # Node.js + Express.js API
└── frontend/         # React + TypeScript + Vite UI
```

---

## 🚀 Getting Started: Local Installation Guide

To run this application on your local machine, you need to run **two separate processes** in **two separate terminals**.

### Prerequisites

- You must have [**Node.js**](https://nodejs.org/) installed (which includes `npm`). Version 18.x or higher is recommended.

---

### Step 1: Set Up the Backend API (Terminal 1)

First, get the API server running.

1.  **Navigate to the backend directory:**

    ```bash
    cd backend
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Set up your environment variables:**
    The backend needs your Google Gemini API key. Create a `.env` file by copying the provided example file.

    ```bash
    # This command copies the example file to a new .env file
    cp .env.example .env
    ```

    Now, open the newly created `.env` file and add your Google Gemini API key.

    ```env
    # backend/.env
    API_KEY=YOUR_GEMINI_API_KEY_HERE
    ```

4.  **Start the backend server:**

    ```bash
    npm start
    ```

    The server will start, and you should see this message in your terminal:
    `Backend server is running on http://localhost:5001`

    **✅ Leave this terminal window open!** The backend must be running for the frontend to work.

---

### Step 2: Run the Frontend UI (Terminal 2)

Now, open a **new terminal window** to run the user interface.

1.  **Navigate to the frontend directory:**

    ```bash
    # From the project's root folder
    cd frontend
    ```

2.  **Install frontend dependencies:**
    This only needs to be done once.

    ```bash
    npm install
    ```

3.  **Start the frontend development server:**
    This command starts the Vite dev server, which will compile the code and update the browser automatically when you make changes.

    ```bash
    npm run dev
    ```

4.  **Access the Application:**
    The command will display a local URL, typically `http://localhost:5173`. Open this URL in your web browser.

    **✅ Your app is now running!**

---

### Step 3: Log In and Explore

Open your web browser and go to the local URL provided by Vite.

- **👤 Customer Login:**

  - Use any 10-digit phone number (e.g., `1234567890`).
  - Use any 6-digit OTP (e.g., `123456`). The system is designed to simulate a real login.

- **👑 Admin Login:**
  - Navigate to `/#/admin/login`.
  - **Email:** `admin@organicharvest.com`
  - **Password:** `admin123`

## Git Command

- ** git init **
- ** git add . **
- \*\* git commit -m "first commit"
- \*\* git remote add origin https://github.com/username/reponame.git
- \*\* git branch -M main
- ** git push -u origin main **
