# Employee Management System

A full-stack MERN application to manage employees with full CRUD functionality.

## Features

- Add, edit, and delete employees
- Search employees by name, role, or department
- Stats dashboard showing total employees, departments, and average salary
- Full form validation with error messages
- Responsive design (works on mobile and desktop)

## Tech Stack

- **MongoDB** (local) — Database
- **Express.js** — Backend framework
- **React** (Vite) — Frontend
- **Node.js** — Runtime environment
- **Mongoose** — MongoDB object modeling
- **Axios** — HTTP client

## Prerequisites

Make sure you have these installed before starting:

- [Node.js](https://nodejs.org) (v18 or higher)
- [MongoDB](https://www.mongodb.com/try/download/community) (local installation)
- [Git](https://git-scm.com)

## Getting Started

### Step 1 — Start MongoDB

Open a terminal and run:
```bash
mongod
```

On Windows you may need:
```bash
net start MongoDB
```

Keep this terminal open.

### Step 2 — Start the Backend

Open a new terminal:
```bash
cd backend
npm install
npm run dev
```

You should see:
```
✅ Connected to local MongoDB!
🚀 Server running on http://localhost:5000
```

### Step 3 — Start the Frontend

Open another new terminal:
```bash
cd frontend
npm install
npm run dev
```

Then open your browser and go to: **http://localhost:5173**

## Project Structure
```
employee-management/
├── backend/
│   ├── models/
│   │   └── Employee.js       # MongoDB schema
│   ├── routes/
│   │   └── employees.js      # API routes (CRUD)
│   ├── .env                  # Environment variables (not uploaded to GitHub)
│   ├── .gitignore
│   ├── server.js             # Express server entry point
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── EmployeeCard.jsx    # Single employee card UI
│   │   │   ├── EmployeeForm.jsx    # Add/Edit form with validation
│   │   │   └── EmployeeList.jsx    # Grid of all employee cards
│   │   ├── App.jsx                 # Main component, manages state
│   │   ├── App.css                 # All styling
│   │   └── main.jsx                # React entry point
│   ├── .gitignore
│   └── package.json
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/employees | Get all employees |
| GET | /api/employees/:id | Get one employee |
| POST | /api/employees | Create new employee |
| PUT | /api/employees/:id | Update an employee |
| DELETE | /api/employees/:id | Delete an employee |

## Environment Variables

Create a `.env` file inside the `backend/` folder:
```
MONGO_URI=mongodb://localhost:27017/employeeDB
PORT=5000
```

> Note: The `.env` file is intentionally excluded from GitHub for security.
