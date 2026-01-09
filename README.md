# Task Manager - Full Stack Application

A scalable web application with authentication and dashboard built with React.js and Node.js.

## Features

- ✅ User Authentication (Register/Login/Logout)
- ✅ JWT-based Security
- ✅ Protected Routes
- ✅ CRUD Operations for Tasks
- ✅ Search and Filter
- ✅ Responsive Design (Bootstrap)
- ✅ Form Validation
- ✅ Password Hashing (bcrypt)

## Tech Stack

**Frontend:** React.js, Vite, React Router, Bootstrap, Axios

**Backend:** Node.js, Express, MongoDB, Mongoose, JWT

## Project Structure
task-manager/
├── client/ # React Frontend
├── server/ # Node.js Backend
├── docs/ # Documentation
├── postman/ # API Collection
└── README.md


## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB

### Installation

**1. Clone repository**
```bash
git clone https://github.com/yourusername/task-manager.git
cd task-manager

2. Setup Backend
cd server
npm install

3. Create .env file (server/.env)

PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development
CLIENT_URL=http://localhost:5173

4. Start Backend
npm run dev

5. Setup Frontend (new terminal)
cd client
npm install
npm run dev

6. Access Application

Frontend: http://localhost:5173
Backend: http://localhost:5000
API Endpoints
Method	Endpoint	Description
POST	/api/auth/register	Register user
POST	/api/auth/login	Login user
GET	/api/auth/me	Get current user
GET	/api/tasks	Get all tasks
POST	/api/tasks	Create task
PUT	/api/tasks/:id	Update task
DELETE	/api/tasks/:id	Delete task
Documentation
API Documentation
Scaling Notes
Security Features
Password Hashing (bcrypt)
JWT Authentication
Input Validation
Rate Limiting
Security Headers (Helmet)
Author
Your Sudharsan M G

Email: your.email@example.com
GitHub: @yourusername

License
MIT


