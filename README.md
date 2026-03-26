
# ✦ CareerPulse

> Redefining the hiring experience through editorial precision and human-centric design.

CareerPulse is a premium, full-stack job board application built with the MERN stack and Tailwind CSS v4. Moving away from the clinical, database-driven look of traditional job boards, CareerPulse treats job listings as curated opportunities, wrapping them in a sophisticated, magazine-like interface.

---

## ✨ Features

* **High-End Editorial UI:** A custom design system featuring tonal layering, intentional asymmetry, and glassmorphism.
* **Robust Authentication:** Secure user registration and login using JWT (JSON Web Tokens) and bcrypt password hashing.
* **Role-Based Access:** Protected routes ensuring only authenticated users can post opportunities or apply for roles.
* **Dynamic Search & Filtering:** A URL-state driven search engine allowing users to filter by keyword, location, job type, and category.
* **Smart Job Details:** Individual listing pages feature dynamic "Similar Opportunities" matching and intelligent "Apply Now" buttons that route to external URLs or handle internal 1-click applications.
* **Comprehensive Job Creation:** A detailed, controlled React form allowing employers to craft rich job descriptions including parsed bullet points for responsibilities and qualifications.

---

## 📸 Platform Gallery

### The Curated Feed (Home)
*Find your next career milestone among thousands of curated opportunities.*
![CareerPulse Home Page](./screenshots/home-page.png)

### Advanced Search & Filtering
*Real-time, URL-state driven filtering by keyword, location, and job type.*
![Find Jobs Page](./screenshots/find-job.png)

### Editorial Job Details
*Immersive opportunity descriptions with dynamic similar roles and quick-apply actions.*
![Job Details Page](./screenshots/job-details.png)

### Post an Opportunity
*A seamless, guided form to help employers attract top-tier talent.*
![Post a Job Form](./screenshots/post-job.png)

### Secure Registration
*Elegant sign-up flow with custom segmented controls and validation.*
![Sign Up Page](./screenshots/sign-up.png)

### Seamless Authentication
*A beautiful, glassmorphic login experience to access protected routes.*
![Log In Page](./screenshots/log-in.png)

---

## 🛠️ Tech Stack

**Frontend:**
* React (Vite)
* React Router DOM (URL-first state management)
* Tailwind CSS v4 (Custom @theme design system)
* Axios (API Client)

**Backend:**
* Node.js & Express.js
* MongoDB (Mongoose ODM)
* JSON Web Token (JWT) & bcryptjs for Auth

---

## 🚀 Getting Started

This project is set up as a monorepo containing both the React frontend and the Express backend.

### Prerequisites
* Node.js installed on your machine
* A MongoDB URI (Local or MongoDB Atlas)

### 1. Clone the repository
```bash
git clone [https://github.com/yourusername/careerpulse.git](https://github.com/yourusername/careerpulse.git)
cd careerpulse
````

### 2\. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory and add the following variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_jwt_key
```

Start the backend server:

```bash
npm run dev
```

### 3\. Frontend Setup

Open a new terminal window/tab:

```bash
cd frontend
npm install
```

Start the Vite development server:

```bash
npm run dev
```

### 4\. View the App

Open your browser and navigate to `http://localhost:5173`

-----

```
