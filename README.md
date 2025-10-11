# HRMS (Human Resource Management System)

**Updated: Backend deployed on Vercel, Frontend on GitHub Pages**

## Project Overview
This is a comprehensive Human Resource Management System (HRMS) built with a Python Flask backend using MongoDB, and a React frontend. It provides features for managing employees, tracking attendance, handling leave requests, conducting performance reviews, generating reports, and user authentication.

## Features
- User authentication and authorization (admin, manager, employee roles)
- Employee management (CRUD operations)
- Attendance tracking
- Leave management
- Performance reviews
- Reporting system
- Responsive web interface

## Setup Instructions

### Backend Setup
1. Navigate to the backend directory:
    ```
    cd backend
    ```
2. Install dependencies:
    ```
    pip install -r requirements.txt
    ```
3. Create a `.env` file in the backend directory with the following content:
    ```
    MONGO_URI=mongodb://localhost:27017/hrms
    ```
4. Start the backend server:
    ```
    python app.py
    ```
    The server will run on port 5000.

### Frontend Setup
1. Navigate to the frontend directory:
    ```
    cd frontend
    ```
2. Install dependencies:
    ```
    npm install
    ```
3. Start the frontend server:
    ```
    npm start
    ```
    The frontend will run on port 3000, proxying API requests to the backend.

## API Documentation

### Authentication
- `POST /api/users/login` - User login (requires username and password in body)
- `POST /api/users/register` - User registration (requires username, password, optional role)

### Employees
- `GET /api/employees` - List all employees (supports pagination with `page` and `limit` query params)
- `POST /api/employees` - Create a new employee
- `GET /api/employees/:id` - Get employee by ID
- `PUT /api/employees/:id` - Update employee by ID
- `DELETE /api/employees/:id` - Delete employee by ID (admin only)

### Attendance
- `GET /api/attendance` - List attendance records
- `POST /api/attendance` - Record attendance

### Leaves
- `GET /api/leaves` - List leave requests
- `POST /api/leaves` - Submit leave request

### Performance
- `GET /api/performance` - List performance reviews
- `POST /api/performance` - Create performance review

### Reports
- `GET /api/reports` - Generate reports

## Scalability Features
- **Pagination Support in APIs**: Endpoints like `GET /api/employees` support pagination using `page` and `limit` query parameters to handle large datasets efficiently.
- **Database Indexes Added**: Indexes have been added on frequently queried fields such as `department` and `position` in the employees collection to improve query performance.
- **Rate Limiting Implemented**: The application uses express-rate-limit middleware to limit requests to 100 per 15 minutes per IP address, preventing abuse and ensuring fair resource usage.