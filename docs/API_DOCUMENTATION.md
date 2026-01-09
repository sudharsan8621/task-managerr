# Task Manager API Documentation

## Base URL

http://localhost:5000/api


## Authentication

All protected routes require a Bearer token in the Authorization header:

Authorization: Bearer <your_jwt_token>



---

## Endpoints Overview

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | /health | Health check | No |
| POST | /auth/register | Register user | No |
| POST | /auth/login | Login user | No |
| GET | /auth/me | Get current user | Yes |
| POST | /auth/logout | Logout user | Yes |
| GET | /users/profile | Get profile | Yes |
| PUT | /users/profile | Update profile | Yes |
| PUT | /users/password | Change password | Yes |
| GET | /tasks | Get all tasks | Yes |
| GET | /tasks/stats | Get task statistics | Yes |
| GET | /tasks/:id | Get single task | Yes |
| POST | /tasks | Create task | Yes |
| PUT | /tasks/:id | Update task | Yes |
| DELETE | /tasks/:id | Delete task | Yes |

---

## Health Check

### Check Server Status

GET /health



**Response:** `200 OK`

```json
{
  "success": true,
  "message": "Server is running"
}


Authentication Endpoints
Register User
POST /auth/register

Request Body:
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}


Validation Rules:

name: Required, 2-50 characters
email: Required, valid email format
password: Required, minimum 6 characters

Response: 201 Created

{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "6578a1b2c3d4e5f6a7b8c9d0",
    "name": "John Doe",
    "email": "john@example.com",
    "avatar": "",
    "bio": ""
  }
}


Error Responses:

400 Bad Request - Validation error or user exists
JSON

{
  "success": false,
  "message": "User already exists with this email"
}


Login User

POST /auth/login

Request Body:

{
  "email": "john@example.com",
  "password": "password123"
}

Response: 200 OK
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "6578a1b2c3d4e5f6a7b8c9d0",
    "name": "John Doe",
    "email": "john@example.com",
    "avatar": "",
    "bio": ""
  }
}

Error Responses:

401 Unauthorized - Invalid credentials

{
  "success": false,
  "message": "Invalid credentials"
}

Get Current User

GET /auth/me

Headers:
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "user": {
    "id": "6578a1b2c3d4e5f6a7b8c9d0",
    "name": "John Doe",
    "email": "john@example.com",
    "avatar": "",
    "bio": "",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}

Logout User
POST /auth/logout

Headers:
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "message": "Logged out successfully"
}

User Endpoints
Get Profile

GET /users/profile

Headers:
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "user": {
    "id": "6578a1b2c3d4e5f6a7b8c9d0",
    "name": "John Doe",
    "email": "john@example.com",
    "avatar": "",
    "bio": "Full stack developer",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}

Update Profile
PUT /users/profile

Headers:
Authorization: Bearer <token>
Content-Type: application/json

Request Body:
{
  "name": "John Updated",
  "bio": "Senior Full Stack Developer"
}

Validation Rules:

name: Optional, max 50 characters
bio: Optional, max 200 characters
Response: 200 OK

{
  "success": true,
  "message": "Profile updated successfully",
  "user": {
    "id": "6578a1b2c3d4e5f6a7b8c9d0",
    "name": "John Updated",
    "email": "john@example.com",
    "avatar": "",
    "bio": "Senior Full Stack Developer"
  }
}

Change Password
PUT /users/password

Headers:
Authorization: Bearer <token>
Content-Type: application/json

Request Body:
{
  "currentPassword": "password123",
  "newPassword": "newpassword456"
}

Response: 200 OK
{
  "success": true,
  "message": "Password changed successfully"
}

Error Responses:

401 Unauthorized - Current password incorrect

{
  "success": false,
  "message": "Current password is incorrect"
}

Task Endpoints
Get All Tasks

GET /tasks


Headers:
Authorization: Bearer <token>

Query Parameters:
Parameter	Type	Description	Values
status	string	Filter by status	pending, in-progress, completed
priority	string	Filter by priority	low, medium, high
search	string	Search in title/description	any string
sortBy	string	Sort field	createdAt, dueDate, priority, title
order	string	Sort order	asc, desc


Example:
GET /tasks?status=pending&priority=high&sortBy=createdAt&order=desc


Response: 200 OK
{
  "success": true,
  "count": 2,
  "tasks": [
    {
      "_id": "6578a1b2c3d4e5f6a7b8c9d1",
      "title": "Complete project",
      "description": "Finish the task manager project",
      "status": "pending",
      "priority": "high",
      "dueDate": "2024-12-31T00:00:00.000Z",
      "user": "6578a1b2c3d4e5f6a7b8c9d0",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}


Get Task Statistics
GET /tasks/stats

Headers:
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "stats": {
    "total": 10,
    "byStatus": [
      { "_id": "pending", "count": 4 },
      { "_id": "in-progress", "count": 3 },
      { "_id": "completed", "count": 3 }
    ],
    "byPriority": [
      { "_id": "high", "count": 2 },
      { "_id": "medium", "count": 5 },
      { "_id": "low", "count": 3 }
    ]
  }
}

Get Single Task
GET /tasks/:id

Headers:
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "task": {
    "_id": "6578a1b2c3d4e5f6a7b8c9d1",
    "title": "Complete project",
    "description": "Finish the task manager project",
    "status": "pending",
    "priority": "high",
    "dueDate": "2024-12-31T00:00:00.000Z",
    "user": "6578a1b2c3d4e5f6a7b8c9d0",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}

Error Responses:

404 Not Found - Task not found

{
  "success": false,
  "message": "Task not found"
}

Create Task
POST /tasks

Headers:
Authorization: Bearer <token>
Content-Type: application/json

Request Body:
{
  "title": "New Task",
  "description": "Task description here",
  "status": "pending",
  "priority": "medium",
  "dueDate": "2024-12-31"
}

Validation Rules:

title: Required, max 100 characters
description: Optional, max 500 characters
status: Optional, enum [pending, in-progress, completed], default: pending
priority: Optional, enum [low, medium, high], default: medium
dueDate: Optional, valid date
Response: 201 Created

{
  "success": true,
  "message": "Task created successfully",
  "task": {
    "_id": "6578a1b2c3d4e5f6a7b8c9d1",
    "title": "New Task",
    "description": "Task description here",
    "status": "pending",
    "priority": "medium",
    "dueDate": "2024-12-31T00:00:00.000Z",
    "user": "6578a1b2c3d4e5f6a7b8c9d0",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}

Update Task

PUT /tasks/:id

Headers:
Authorization: Bearer <token>
Content-Type: application/json

Request Body:
{
  "title": "Updated Task Title",
  "status": "completed",
  "priority": "low"
}

Response: 200 OK
{
  "success": true,
  "message": "Task updated successfully",
  "task": {
    "_id": "6578a1b2c3d4e5f6a7b8c9d1",
    "title": "Updated Task Title",
    "description": "Task description here",
    "status": "completed",
    "priority": "low",
    "dueDate": "2024-12-31T00:00:00.000Z",
    "user": "6578a1b2c3d4e5f6a7b8c9d0",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T12:00:00.000Z"
  }
}

Delete Task
DELETE /tasks/:id

Headers:
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "message": "Task deleted successfully"
}

Error Responses
Standard Error Format

{
  "success": false,
  "message": "Error message here"
}

Validation Error Format
{
  "success": false,
  "errors": [
    {
      "field": "email",
      "message": "Please provide a valid email"
    },
    {
      "field": "password",
      "message": "Password must be at least 6 characters"
    }
  ]
}


HTTP Status Codes
Code	Description
200	Success
201	Created
400	Bad Request - Validation error
401	Unauthorized - Invalid or missing token
404	Not Found - Resource doesn't exist
429	Too Many Requests - Rate limit exceeded
500	Internal Server Error


Rate Limiting
API is rate limited to 100 requests per 15 minutes per IP address.

When exceeded:

Security Features
Password Hashing - bcrypt with 12 salt rounds
JWT Authentication - Tokens expire in 7 days
Input Validation - Server-side validation on all inputs
Rate Limiting - Protection against brute force attacks
Helmet - Security headers enabled
CORS - Configured for frontend origin only



---

## File 2: docs/SCALING_NOTES.md

Create file `docs/SCALING_NOTES.md` and paste:

```markdown
# Scaling Notes for Production

## Table of Contents

1. [Current Architecture](#current-architecture)
2. [Frontend Scaling](#frontend-scaling)
3. [Backend Scaling](#backend-scaling)
4. [Database Scaling](#database-scaling)
5. [Security Enhancements](#security-enhancements)
6. [Deployment Architecture](#deployment-architecture)
7. [Monitoring & Logging](#monitoring--logging)
8. [Cost Estimation](#cost-estimation)

---

## Current Architecture

┌─────────────┐ ┌─────────────┐ ┌─────────────┐
│ React │────▶│ Express │────▶│ MongoDB │
│ Frontend │ │ Backend │ │ Database │
│ (Vite) │ │ (Node.js) │ │ │
└─────────────┘ └─────────────┘ └─────────────┘
:5173 :5000 :27017


**Current Stack:**
- Frontend: React.js with Vite
- Backend: Node.js with Express
- Database: MongoDB
- Authentication: JWT

---

## Frontend Scaling

### 1. Code Splitting & Lazy Loading

```javascript
// Current: All components loaded at once
import Dashboard from './Dashboard';
import TaskList from './TaskList';

// Scaled: Lazy load components
const Dashboard = React.lazy(() => import('./Dashboard'));
const TaskList = React.lazy(() => import('./TaskList'));

// Usage with Suspense
<Suspense fallback={<Loading />}>
  <Dashboard />
</Suspense>

2. State Management Upgrade
Current: React Context API

Scaled: Redux Toolkit or Zustand for complex state


// Redux Toolkit example
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import taskReducer from './taskSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    tasks: taskReducer,
  },
});


3. Server State Management
Implement React Query for caching and synchronization:
import { useQuery, useMutation, useQueryClient } from 'react-query';

function useTasks() {
  return useQuery('tasks', fetchTasks, {
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 30 * 60 * 1000, // 30 minutes
  });
}

4. Build Optimization

// vite.config.js
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          bootstrap: ['react-bootstrap', 'bootstrap'],
        },
      },
    },
    minify: 'terser',
    sourcemap: false,
  },
});

5. CDN Integration
Host static assets on CDN (CloudFlare, AWS CloudFront)
Enable gzip/brotli compression
Implement cache headers

Backend Scaling
1. Horizontal Scaling with Load Balancer

Nginx Configuration:

upstream backend {
    least_conn;
    server 127.0.0.1:5001;
    server 127.0.0.1:5002;
    server 127.0.0.1:5003;
}

server {
    listen 80;
    
    location /api {
        proxy_pass http://backend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

2. Process Manager (PM2)

// ecosystem.config.js
module.exports = {
  apps: [{
    name: 'task-manager-api',
    script: 'server.js',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
    },
  }],
};

Commands:

pm2 start ecosystem.config.js
pm2 scale task-manager-api 4
pm2 reload task-manager-api

3. Caching Layer (Redis)

const redis = require('redis');
const client = redis.createClient();

// Cache middleware
const cache = (duration) => async (req, res, next) => {
  const key = req.originalUrl;
  
  const cached = await client.get(key);
  if (cached) {
    return res.json(JSON.parse(cached));
  }
  
  res.sendResponse = res.json;
  res.json = async (body) => {
    await client.setEx(key, duration, JSON.stringify(body));
    res.sendResponse(body);
  };
  
  next();
};

// Usage
app.get('/api/tasks', cache(300), getTasks);


4. API Optimization
Pagination:

exports.getTasks = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const tasks = await Task.find({ user: req.user.id })
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });

  const total = await Task.countDocuments({ user: req.user.id });

  res.json({
    success: true,
    tasks,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  });
};

5. Request Queuing
Use Bull for background jobs:
const Queue = require('bull');
const emailQueue = new Queue('email');

// Add job
emailQueue.add({
  to: user.email,
  subject: 'Welcome!',
  body: 'Thank you for registering.',
});

// Process job
emailQueue.process(async (job) => {
  await sendEmail(job.data);
});

Database Scaling
1. MongoDB Replica Set

┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Primary   │────▶│  Secondary  │────▶│  Secondary  │
│   (Write)   │     │   (Read)    │     │   (Read)    │
└─────────────┘     └─────────────┘     └─────────────┘

Connection String:

mongodb://primary:27017,secondary1:27017,secondary2:27017/taskmanager?replicaSet=rs0
2. Indexing Strategy
// User indexes
userSchema.index({ email: 1 }, { unique: true });

// Task indexes
taskSchema.index({ user: 1, status: 1 });
taskSchema.index({ user: 1, createdAt: -1 });
taskSchema.index({ user: 1, priority: 1 });
taskSchema.index({ title: 'text', description: 'text' });

3. MongoDB Atlas (Managed)
Benefits:

Auto-scaling
Automated backups
Global clusters
Performance monitoring
4. Data Archiving
// Archive completed tasks older than 1 year
const archiveOldTasks = async () => {
  const oneYearAgo = new Date();
  oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);

  await Task.updateMany(
    { status: 'completed', updatedAt: { $lt: oneYearAgo } },
    { $set: { archived: true } }
  );
};

Security Enhancements
1. Enhanced Security Headers
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true,
  },
}));

2. Refresh Token Implementation
// Generate tokens
const generateTokens = (userId) => {
  const accessToken = jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: '15m',
  });
  
  const refreshToken = jwt.sign({ id: userId }, process.env.REFRESH_SECRET, {
    expiresIn: '7d',
  });
  
  return { accessToken, refreshToken };
};

// Refresh endpoint
app.post('/api/auth/refresh', async (req, res) => {
  const { refreshToken } = req.body;
  
  try {
    const decoded = jwt.verify(refreshToken, process.env.REFRESH_SECRET);
    const tokens = generateTokens(decoded.id);
    res.json(tokens);
  } catch (error) {
    res.status(401).json({ message: 'Invalid refresh token' });
  }
});

3. Input Sanitization
const mongoSanitize = require('express-mongo-sanitize');
const xss = require('xss-clean');

app.use(mongoSanitize());
app.use(xss());

4. Rate Limiting by User
const rateLimit = require('express-rate-limit');
const RedisStore = require('rate-limit-redis');

const limiter = rateLimit({
  store: new RedisStore({
    client: redisClient,
  }),
  windowMs: 15 * 60 * 1000,
  max: 100,
  keyGenerator: (req) => req.user?.id || req.ip,
});

Deployment Architecture
Production Setup

┌────────────────────────────────────────────────────────────┐
│                         CDN                                 │
│                   (CloudFlare/AWS)                          │
└───────────────────────────┬────────────────────────────────┘
                            │
┌───────────────────────────▼────────────────────────────────┐
│                    Load Balancer                            │
│                    (Nginx/ALB)                              │
└───────────────────────────┬────────────────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        │                   │                   │
┌───────▼───────┐   ┌───────▼───────┐   ┌───────▼───────┐
│   Frontend    │   │   Backend     │   │   Backend     │
│   (Static)    │   │   Container   │   │   Container   │
│   S3/Vercel   │   │   (Docker)    │   │   (Docker)    │
└───────────────┘   └───────┬───────┘   └───────┬───────┘
                            │                   │
                            └─────────┬─────────┘
                                      │
                    ┌─────────────────▼─────────────────┐
                    │           Redis Cache             │
                    │         (ElastiCache)             │
                    └─────────────────┬─────────────────┘
                                      │
                    ┌─────────────────▼─────────────────┐
                    │         MongoDB Atlas             │
                    │        (Replica Set)              │
                    └───────────────────────────────────┘


Docker Configuration
Backend Dockerfile:
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 5000

USER node

CMD ["node", "server.js"]

docker-compose.yml:

version: '3.8'

services:
  backend:
    build: ./server
    ports:
      - "5000:5000"
    environment:
      - NODE_ENV=production
      - MONGODB_URI=mongodb://mongo:27017/taskmanager
    depends_on:
      - mongo
      - redis
    restart: always

  mongo:
    image: mongo:6
    volumes:
      - mongo_data:/data/db
    restart: always

  redis:
    image: redis:alpine
    restart: always

volumes:
  mongo_data:


CI/CD Pipeline (GitHub Actions)
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm test

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to server
        run: |
          # Deploy commands here


Monitoring & Logging
1. Winston Logging
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' }),
  ],
});

if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple(),
  }));
}

module.exports = logger;

2. Request Logging
const morgan = require('morgan');

// Log to file in production
if (process.env.NODE_ENV === 'production') {
  const accessLogStream = fs.createWriteStream(
    path.join(__dirname, 'access.log'),
    { flags: 'a' }
  );
  app.use(morgan('combined', { stream: accessLogStream }));
} else {
  app.use(morgan('dev'));
}


3. Error Tracking (Sentry)

const Sentry = require('@sentry/node');

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
});

app.use(Sentry.Handlers.requestHandler());
app.use(Sentry.Handlers.errorHandler());


4. Health Checks
app.get('/api/health', async (req, res) => {
  const health = {
    uptime: process.uptime(),
    message: 'OK',
    timestamp: Date.now(),
    database: 'connected',
    redis: 'connected',
  };

  try {
    await mongoose.connection.db.admin().ping();
  } catch (e) {
    health.database = 'disconnected';
  }

  res.json(health);
});
5. Recommended Tools
Purpose	Tools
APM	New Relic, Datadog, PM2
Logging	Winston, ELK Stack
Error Tracking	Sentry, Rollbar
Metrics	Prometheus, Grafana
Uptime	UptimeRobot, Pingdom



---

## File 3: README.md (Root)

Create file `README.md` in project root and paste:

```markdown
# Task Manager - Full Stack Application

A scalable web application with authentication and dashboard features built with React.js and Node.js.

![Task Manager](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## 🚀 Features

- ✅ User Authentication (Register/Login/Logout)
- ✅ JWT-based Security
- ✅ Protected Routes
- ✅ CRUD Operations for Tasks
- ✅ Search and Filter Functionality
- ✅ Responsive Design with Bootstrap
- ✅ Form Validation (Client & Server side)
- ✅ Password Hashing with bcrypt
- ✅ Rate Limiting
- ✅ Error Handling

## 🛠️ Tech Stack

### Frontend
- React.js 18 with Vite
- React Router v6
- Bootstrap 5 & React-Bootstrap
- Axios for API calls
- React Toastify for notifications
- React Icons

### Backend
- Node.js with Express
- MongoDB with Mongoose
- JWT for Authentication
- bcryptjs for Password Hashing
- express-validator for Validation
- Helmet for Security Headers

## 📁 Project Structure
task-manager/
├── client/ # React Frontend
│ ├── src/
│ │ ├── components/ # UI Components
│ │ ├── context/ # React Context
│ │ ├── hooks/ # Custom Hooks
│ │ ├── services/ # API Services
│ │ └── utils/ # Utility Functions
│ └── package.json
├── server/ # Node.js Backend
│ ├── config/ # Database Config
│ ├── controllers/ # Route Controllers
│ ├── middleware/ # Custom Middleware
│ ├── models/ # Mongoose Models
│ ├── routes/ # API Routes
│ └── package.json
├── docs/ # Documentation
│ ├── API_DOCUMENTATION.md
│ └── SCALING_NOTES.md
├── postman/ # Postman Collection
│ └── collection.json
└── README.md


## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/yourusername/task-manager.git
cd task-manager


Setup Backend
cd server
npm install

Create .env file in server folder

PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=your_super_secret_key_here_make_it_long
JWT_EXPIRE=7d
NODE_ENV=development
CLIENT_URL=http://localhost:5173


Start Backend
npm run dev

Setup Frontend (new terminal)
cd client
npm install
npm run dev


Access Application
Frontend: http://localhost:5173
Backend: http://localhost:5000
API Health: http://localhost:5000/api/health
📚 API Documentation
See docs/API_DOCUMENTATION.md for complete API reference.

Quick API Overview
Method	Endpoint	Description
POST	/api/auth/register	Register user
POST	/api/auth/login	Login user
GET	/api/auth/me	Get current user
GET	/api/tasks	Get all tasks
POST	/api/tasks	Create task
PUT	/api/tasks/:id	Update task
DELETE	/api/tasks/:id	Delete task
🔧 Environment Variables
Backend (.env)
Variable	Description	Example
PORT	Server port	5000
MONGODB_URI	MongoDB connection string	mongodb://localhost:27017/taskmanager
JWT_SECRET	Secret key for JWT	your_secret_key
JWT_EXPIRE	Token expiration	7d
NODE_ENV	Environment	development
CLIENT_URL	Frontend URL	http://localhost:5173