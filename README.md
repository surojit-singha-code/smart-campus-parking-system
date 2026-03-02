# 🚗 Smart Campus Parking System

Smart Campus Parking System is a Full Stack Web Application developed to automate parking management inside campuses, offices, and institutions.
The system allows users to check real-time parking availability, book parking slots online, and manage reservations efficiently while administrators monitor and control parking operations.

---

## 📌 Project Overview

Traditional parking systems depend on manual monitoring which leads to traffic congestion, time loss, and inefficient space utilization.
This project provides a **digital smart parking solution** where parking slots are managed automatically using a web-based platform.

---

## ⚙️ How the System Works

1. User registers and logs into the system.
2. Available parking slots are displayed in real time.
3. User selects and books a parking slot.
4. Admin manages parking slots and bookings.
5. Booking status updates automatically in the database.

---

## 🚀 Features

* User Registration & Login Authentication
* Real-Time Parking Slot Availability
* Online Parking Slot Booking
* Booking Management System
* Admin Dashboard
* Secure JWT Authentication
* Database Driven Management

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Vite
* HTML
* CSS
* JavaScript
* Axios

### Backend

* Node.js
* Express.js

### Database

* MongoDB (Mongoose)

---

## 💻 Installation & Setup Guide

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/surojit-singha-code/smart-campus-parking-system.git
cd "Full Stack Parking"
```

---

### 2️⃣ Backend Setup

```bash
cd Backend
npm install
node server.js
```

Create a `.env` file inside Backend folder:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/parking
JWT_SECRET=your_secret_key
```

⚠️ Make sure MongoDB is running locally.

---

### 3️⃣ Frontend Setup

Open a new terminal:

```bash
cd Frontend
npm install
npm run dev
```

Frontend will run at:

```
http://localhost:5173
```

---

## 📂 Project Structure

```
Full Stack Parking
│
├── Backend
│   ├── models
│   ├── routes
│   ├── controllers
│   ├── middleware
│   └── server.js
│
└── Frontend
    ├── src
    ├── components
    ├── pages
    └── App.jsx
```

---

## 🎯 Use Cases

This system can be used in:

* College Campuses
* Smart Cities
* Corporate Offices
* Shopping Malls
* Residential Complexes

---

## 👨‍💻 Developer

**Surojit Singha**
BCA Student | Full Stack Developer | IoT Enthusiast

GitHub:
https://github.com/surojit-singha-code

---

## 🔮 Future Improvements

* QR Code Vehicle Entry System
* IoT Sensor Integration
* Online Payment Gateway
* Mobile Application Version

---

⭐ If you like this project, consider giving it a star on GitHub!
