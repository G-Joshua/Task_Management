# Task Management SaaS 📋

A complete full-stack task management application built with FastAPI backend, MySQL database, and multiple frontend options (React or HTML/CSS/JavaScript).

## Features ✨

- ✅ **Create, Read, Update, Delete Tasks** (CRUD operations)
- ✅ **Task Filtering** by status and priority
- ✅ **Task Statistics** (completion rate, pending tasks, etc.)
- ✅ **Priority Levels** (Low, Medium, High)
- ✅ **Task Status** (Pending, In Progress, Completed)
- ✅ **Responsive Design** - Works on desktop, tablet, and mobile
- ✅ **REST API** with full documentation
- ✅ **MySQL Database** with proper schema
- ✅ **Two Frontend Options** - React SPA or Standalone HTML/JS

## Project Structure 📁

```
task-management-saas/
├── main.py                 # FastAPI backend application
├── requirements.txt        # Python dependencies
├── docker-compose.yml      # MySQL + PhpMyAdmin setup
├── .env                    # Environment variables
├── index.html             # Standalone HTML/CSS/JS frontend
├── App.jsx                # React component
├── App.css                # React styling
└── README.md              # This file
```

## Tech Stack 🛠️

### Backend
- **FastAPI** - Modern async web framework
- **SQLAlchemy** - ORM for database operations
- **MySQL** - Relational database
- **Pydantic** - Data validation
- **Uvicorn** - ASGI server

### Frontend Options
- **Option 1:** React + CSS (Interactive SPA)
- **Option 2:** HTML/CSS/Vanilla JavaScript (Standalone)

## Installation & Setup 🚀

### Prerequisites

- Python 3.8+
- Docker & Docker Compose (for MySQL)
- Node.js 14+ (for React option)
- Git

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd task-management-saas
```

### Step 2: Set Up MySQL Database

#### Option A: Using Docker Compose (Recommended)

```bash
docker-compose up -d
```

This will start:
- MySQL on `localhost:3306`
- PhpMyAdmin on `http://localhost:8080`

**MySQL Credentials:**
- Username: `root`
- Password: `rootpassword`

**PhpMyAdmin Access:**
- Visit: `http://localhost:8080`
- Login with above credentials

#### Option B: Manual MySQL Setup

If MySQL is already installed locally, update `.env`:

```
DATABASE_URL=mysql+mysqlconnector://your_user:your_password@localhost:3306/task_management
```

Then create the database:

```sql
CREATE DATABASE task_management;
```

### Step 3: Set Up Python Backend

```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start the server
python main.py
```

The API will be available at `http://localhost:8000`

**API Documentation:**
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

### Step 4: Set Up Frontend

#### Option A: Standalone HTML/CSS/JavaScript

1. Open `index.html` in your browser, or serve it with a simple HTTP server:

```bash
# Using Python 3
python -m http.server 8080

# Or using Node.js http-server
npx http-server -p 8080
```

2. Visit `http://localhost:8080`

#### Option B: React Frontend

1. Create a React app:

```bash
npx create-react-app task-management-frontend
cd task-management-frontend

# Copy the files
cp ../App.jsx src/
cp ../App.css src/
```

2. Update `src/App.js`:

```javascript
export { default } from './App';
```

3. Create `.env` file in the React project:

```
REACT_APP_API_URL=http://localhost:8000
```

4. Start the React development server:

```bash
npm start
```

Visit `http://localhost:3000`

## API Endpoints 📡

### Tasks

#### Create Task
```bash
POST /api/tasks
Content-Type: application/json

{
  "title": "Learn FastAPI",
  "description": "Study FastAPI documentation",
  "priority": "high",
  "due_date": "2024-12-31T23:59:59"
}
```

#### Get All Tasks
```bash
GET /api/tasks?skip=0&limit=100&status=pending&priority=high
```

#### Get Single Task
```bash
GET /api/tasks/{task_id}
```

#### Update Task
```bash
PUT /api/tasks/{task_id}
Content-Type: application/json

{
  "title": "Updated title",
  "status": "in_progress",
  "completed": false
}
```

#### Delete Task
```bash
DELETE /api/tasks/{task_id}
```

### Statistics

#### Get Stats
```bash
GET /api/stats
```

Response:
```json
{
  "total_tasks": 10,
  "completed": 5,
  "pending": 3,
  "in_progress": 2,
  "completion_rate": 50.0
}
```

## Environment Variables 🔐

Update `.env` file:

```env
# Database
DATABASE_URL=mysql+mysqlconnector://user:password@localhost:3306/task_management

# FastAPI
DEBUG=True
ENVIRONMENT=development

# CORS (for frontend)
CORS_ORIGINS=["http://localhost:3000", "http://localhost:8080"]

# Server
HOST=0.0.0.0
PORT=8000
```

## Database Schema 📊

### Tasks Table

| Column | Type | Description |
|--------|------|-------------|
| id | INT | Primary Key |
| title | VARCHAR(255) | Task title |
| description | VARCHAR(1000) | Task description |
| status | VARCHAR(50) | pending, in_progress, completed |
| priority | VARCHAR(50) | low, medium, high |
| due_date | DATETIME | Task deadline |
| created_at | DATETIME | Creation timestamp |
| updated_at | DATETIME | Last update timestamp |
| completed | BOOLEAN | Completion status |

## Usage Examples 💡

### Create a Task

```bash
curl -X POST http://localhost:8000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Complete project",
    "description": "Finish the task management app",
    "priority": "high"
  }'
```

### Update Task Status

```bash
curl -X PUT http://localhost:8000/api/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{
    "status": "in_progress"
  }'
```

### Get Task Statistics

```bash
curl http://localhost:8000/api/stats
```

## Features Guide 🎯

### Creating Tasks
1. Click the **"+ New Task"** button
2. Fill in the title (required)
3. Add description (optional)
4. Select priority level
5. Click **"Create Task"**

### Filtering Tasks
- Use the status dropdown to filter by: All, Pending, In Progress, Completed
- Use the priority dropdown to filter by: All, Low, Medium, High

### Updating Tasks
- Change status using the status dropdown on each task card
- Click **"Edit"** to modify task details
- Check the checkbox to mark as completed

### Deleting Tasks
- Click **"Delete"** button on a task card
- Confirm the deletion

## Troubleshooting 🔧

### Database Connection Error

```
Error: Can't connect to MySQL server
```

**Solution:**
- Ensure MySQL is running: `docker-compose ps`
- Check DATABASE_URL in `.env`
- Verify MySQL credentials

### CORS Errors

```
Access to XMLHttpRequest blocked by CORS policy
```

**Solution:**
- Update CORS_ORIGINS in `.env` with your frontend URL
- Restart FastAPI server

### Port Already in Use

```
Address already in use
```

**Solution:**
```bash
# Change port in .env
PORT=8001

# Or kill the process using the port
# On Windows:
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# On macOS/Linux:
lsof -i :8000
kill -9 <PID>
```

### React Module Not Found

```
Module not found
```

**Solution:**
```bash
npm install
# or
yarn install
```

## Performance Tips ⚡

1. **Add Pagination**: Limit returned tasks per request
2. **Database Indexing**: Add indexes on frequently queried columns
3. **Caching**: Implement Redis for frequently accessed data
4. **API Rate Limiting**: Protect against abuse

## Security Recommendations 🔒

1. **Authentication**: Add JWT-based authentication
2. **Authorization**: Implement role-based access control
3. **Input Validation**: Validate all user inputs
4. **SQL Injection**: SQLAlchemy ORM prevents this by default
5. **HTTPS**: Use HTTPS in production
6. **Environment Variables**: Never commit `.env` to version control

## Deployment 🚢

### Using Heroku

1. Install Heroku CLI
2. Create Procfile:

```
web: uvicorn main:app --host 0.0.0.0 --port $PORT
```

3. Create runtime.txt:

```
python-3.11.5
```

4. Deploy:

```bash
heroku login
heroku create task-management-saas
git push heroku main
```

### Using Docker

```bash
docker build -t task-management .
docker run -p 8000:8000 task-management
```

## Future Enhancements 🚀

- [ ] User authentication and authorization
- [ ] Task sharing and collaboration
- [ ] Task reminders and notifications
- [ ] Task categories/projects
- [ ] Dark mode
- [ ] Mobile app (React Native)
- [ ] Real-time updates (WebSockets)
- [ ] File attachments
- [ ] Task comments and history
- [ ] Analytics dashboard

## Contributing 🤝

1. Fork the repository
2. Create a feature branch
3. Commit changes
4. Push to the branch
5. Create a Pull Request

## License 📄

This project is licensed under the MIT License.

## Support 💬

For issues or questions:
1. Check the troubleshooting section
2. Review the API documentation at `/docs`
3. Open an issue on GitHub

---

**Happy Task Managing!** 🎉

Built with ❤️ using FastAPI + React + MySQL
