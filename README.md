
# Full Stack Parking - Smart Campus Parking System

**Full Stack Parking** is a comprehensive, modern Web Application designed to solve the parking management challenges within large campuses or corporate environments. By leveraging a robust Role-Based Access Control (RBAC) mechanism, this system seamlessly bridges the gap between administrators, who manage the infrastructure, and users, who rely on it for their daily parking needs. 

### Key Objectives
- **Streamlined Workflow**: Eliminate manual tracking by digitizing the entire parking management process.
- **Dynamic Adaptability**: Allow administrators to update parking slot availability, pricing, and statuses in real time.
- **Enhanced User Experience**: Provide users with an intuitive, dynamic interface to effortlessly view, book, and manage their parking slots.
- **Visual Analytics**: Offer comprehensive insights and data visualizations for admins to monitor platform usage and earnings.

## Tech Stack

### Frontend
- **Framework**: React 18, Vite
- **Styling**: Uses Lucide React, and custom CSS
- **Data Fetching**: Axios
- **Charts/Visualization**: Recharts

### Backend
- **Framework**: Node.js, Express.js (v5)
- **Database**: MongoDB (Mongoose)
- **Authentication**: JWT (JSON Web Tokens), bcryptjs
- **Environment**: dotenv
- **Security**: CORS enabled

## Prerequisites

Before starting, ensure you have the following installed on your system:
- [Node.js](https://nodejs.org/)
- [MongoDB](https://www.mongodb.com/try/download/community)

## Installation & Setup

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd "Full Stack Parking"
```

### 2. Backend Setup

```bash
# Navigate to the Backend folder
cd Backend

# Install dependencies
npm install

# Create a .env file and configure environment variables
# Example .env:
# PORT=5000
# MONGO_URI=mongodb://localhost:27017/parking
# JWT_SECRET=your_secret_key

# Run the backend server
node server.js
```
*Note: Ensure your MongoDB server is running locally or specify a valid MongoDB URI.*

### 3. Frontend Setup

```bash
# Open a new terminal and navigate to the Frontend folder
cd Frontend

# Install dependencies
npm install

# Run the frontend development server
npm run dev
```

## Features

- **User Authentication**: Secure login and registration.
- **Role-Based Access Control**: Separate workflows for Users and Admins.
- **Slot Management**: Admins can manage available parking slots.
- **Booking System**: Users can book available parking slots interactively.
- **Dashboard & Analytics**: Informative admin and user dashboards with visual metrics.

## Project Structure

```text
Full Stack Parking/
├── Backend/                 # Node.js + Express REST API
│   ├── config/              # Database connection and environment setups
│   ├── controllers/         # Business logic for auth, slots, bookings, etc.
│   ├── middleware/          # Custom middlewares (e.g., JWT Authentication)
│   ├── models/              # Mongoose schemas (User, Slot, Booking, etc.)
│   ├── routes/              # API endpoints definitions
│   ├── server.js            # Main entry point for the backend server
│   ├── seed.js              # Database seeding script
│   └── .env                 # Environment configurations
└── Frontend/                # React + Vite Client Application
    ├── dist/                # Production build artifacts
    ├── public/              # Static public assets
    ├── src/                 # Application source code
    │   ├── api.js           # Axios instance and API call configurations
    │   ├── components/      # Reusable React UI components (Modals, Cards, Sidebar)
    │   ├── pages/           # Page-level components organized by roles
    │   │   ├── admin/       # Admin-specific views (Dashboard, ManageSlots, AllBookings)
    │   │   ├── user/        # User-specific views (Dashboard, BookParking, MyBookings)
    │   │   └── auth/        # Authentication views (Login, Register, etc.)
    │   ├── theme.js         # Centralized styling and theme configuration
    │   ├── GlobalStyle.jsx  # Global stylistic logic
    │   ├── index.css        # Core vanilla CSS and custom utilities
    │   ├── App.jsx          # Root component handling layout and application routing
    │   └── main.jsx         # Entry point for rendering the React app
    ├── package.json         # Frontend dependencies and scripts
    └── vite.config.js       # Vite bundler configuration
```
=======
# smart-campus-parking-system
Smart Campus Parking System is a full-stack web application that enables users to book and manage parking slots efficiently. Built using Node.js, Express.js, and MongoDB, the system provides real-time parking availability, booking management, and an admin dashboard to automate campus parking operations.

