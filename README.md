# Employee Management System - Backend API

A Node.js and Express-based REST API server for managing employee information and task assignments.

## Overview

This backend API provides endpoints for:
- **Employee Management** - Create, read, update, and delete employee records
- **Task Management** - Assign, update, and track tasks for employees
- **Database Integration** - MongoDB for persistent data storage

## Project Structure

```
Backend/
├── Config/
│   └── db.js              # MongoDB connection configuration
├── controllers/
│   ├── employeeController.js  # Employee business logic
│   └── taskController.js      # Task business logic
├── models/
│   ├── Employee.js        # Employee data schema
│   └── Task.js            # Task data schema
├── routes/
│   ├── employeeRoutes.js  # Employee API endpoints
│   └── taskRoutes.js      # Task API endpoints
├── server.js              # Main application entry point
├── package.json           # Project dependencies
├── .env                   # Environment variables (not in version control)
├── .gitignore             # Git ignore rules
└── README.md              # This file
```

## Technologies Used

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **CORS** - Cross-Origin Resource Sharing
- **dotenv** - Environment variable management

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or cloud instance like MongoDB Atlas)

## Installation

1. Navigate to the backend directory:
   ```bash
   cd Backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory with the following variables:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/employee-management
   ```

   For MongoDB Atlas:
   ```env
   PORT=5000
   MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/employee-management
   ```

## Available Scripts

### `npm start`
Runs the server in production mode on the configured PORT (default: 5000).
```bash
npm start
```

### `npm test`
Runs tests (test configuration pending).
```bash
npm test
```

## Running the Server

1. Ensure MongoDB is running and accessible
2. Configure the `.env` file with correct database URI
3. Start the server:
   ```bash
   npm start
   ```
4. The server will run on `http://localhost:5000`

## API Endpoints

### Employees
- `GET /api/employees` - Get all employees
- `GET /api/employees/:id` - Get employee by ID
- `POST /api/employees` - Create new employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

### Tasks
- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/:id` - Get task by ID
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

## Database Schema

### Employee Model
- `name` (String) - Employee name
- `email` (String) - Employee email
- `department` (String) - Department
- `position` (String) - Job position
- `createdAt` (Date) - Creation timestamp

### Task Model
- `title` (String) - Task title
- `description` (String) - Task description
- `assignedTo` (ObjectId) - Reference to Employee
- `status` (String) - Task status (pending, in-progress, completed)
- `dueDate` (Date) - Task due date
- `createdAt` (Date) - Creation timestamp

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 5000 |
| `MONGO_URI` | MongoDB connection string | - |

## CORS Configuration

The API enables CORS for all origins. Modify the CORS configuration in `server.js` for production:

```javascript
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000'
}));
```

## Error Handling

The API returns standard HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Internal Server Error

## Development Notes

- Use `.env` file to configure local environment variables
- Keep `.env` out of version control (added to `.gitignore`)
- Ensure MongoDB connection is established before running operations
- CORS is enabled for frontend development

## Deployment

1. Set up MongoDB instance on production (e.g., MongoDB Atlas)
2. Configure environment variables on the hosting platform
3. Build and deploy to your server/cloud platform
4. Update CORS origins for production frontend URL

## Troubleshooting

**MongoDB Connection Error:**
- Verify MongoDB is running
- Check `MONGO_URI` configuration
- Verify network access to MongoDB

**Port Already in Use:**
- Change `PORT` in `.env` file
- Or kill process using the current port

**CORS Issues:**
- Verify frontend URL in CORS configuration
- Check the `Access-Control-Allow-Origin` header

## Learn More

- [Express.js Documentation](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [CORS Documentation](https://enable-cors.org/)
