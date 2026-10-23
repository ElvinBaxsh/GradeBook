# GradeBook

Full-stack education platform where students track their grades, schedule, tasks and learning materials.

This repository contains both parts of the app:

| Folder | Description |
|---|---|
| [`gradebook-frontend`](gradebook-frontend) | React + Vite client |
| [`gradebook-backend`](gradebook-backend) | Node.js + Express REST API with PostgreSQL |

## Features

- Registration and login with **JWT authentication**, protected routes
- **Dashboard:** grade summary, attendance chart, achievements, upcoming tests
- **Schedule** with a calendar view (FullCalendar)
- **Tasks** with assignment submission
- **Library** and **Videos** sections for learning materials
- Profile settings

## Tech Stack

**Frontend:** React, Vite, React Router, Zustand, Axios, Tailwind CSS, FullCalendar, Lucide icons
**Backend:** Node.js, Express, PostgreSQL, Sequelize ORM, JWT, bcrypt

## Getting Started

**1. Backend**

```bash
cd gradebook-backend
npm install
# create a .env file: PORT, DB_NAME, DB_USER, DB_PASSWORD, DB_HOST, DB_PORT, JWT_SECRET
npm start       # http://localhost:5000
```

**2. Frontend**

```bash
cd gradebook-frontend
npm install
npm run dev     # http://localhost:5173
```

## API

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in, returns a JWT |
| PUT | `/api/auth/update-profile` | Update profile (auth) |
| GET | `/api/dashboard/summary` | Dashboard data (auth) |
