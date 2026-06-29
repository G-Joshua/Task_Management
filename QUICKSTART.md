# Quick Start Guide 🚀

Get the Task Management SaaS running in 5 minutes!

## Prerequisites

- Python 3.8+
- Docker & Docker Compose
- A browser

## Option 1: Full Setup (Recommended) ⭐

### Step 1: Start MySQL Database (1 minute)

```bash
docker-compose up -d
```

Verify it's running:
```bash
docker-compose ps
```

### Step 2: Run Backend (1 minute)

```bash
# Create virtual environment
python -m venv venv

# Activate it
source venv/bin/activate  # macOS/Linux
# or
venv\Scripts\activate  # Windows

# Install and run
pip install -r requirements.txt
python main.py
```

✅ Backend is running at: http://localhost:8000
✅ API Docs at: http://localhost:8000/docs

### Step 3: Run Frontend (1 minute)

**Option A: Standalone HTML (No installation needed)**
```bash
# Open in Python HTTP server
python -m http.server 8080

# Visit: http://localhost:8080
```

**Option B: React**
```bash
npm install
npm start

# Visit: http://localhost:3000
```

## Option 2: Minimal Setup (2 minutes) ⚡

If MySQL is already running locally:

```bash
# Update .env with your MySQL credentials
nano .env

# Then run:
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python main.py

# In another terminal, open index.html
python -m http.server 8080
```

## Testing the API 🧪

### Create a Task

```bash
curl -X POST http://localhost:8000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My First Task",
    "description": "Testing the API",
    "priority": "high"
  }'
```

### Get All Tasks

```bash
curl http://localhost:8000/api/tasks
```

### View API Documentation

Visit: http://localhost:8000/docs

## Using the Web Interface 🌐

1. **Create Tasks**: Click "+ New Task" button
2. **Filter**: Use status and priority dropdowns
3. **Update**: Click on status dropdown or "Edit" button
4. **Delete**: Click "Delete" button
5. **Track**: Check the statistics at the top

## Common Issues 🔧

**Can't connect to database?**
```bash
# Make sure MySQL is running
docker-compose ps

# If not, start it
docker-compose up -d
```

**Port 8000 already in use?**
```bash
# Change port in main.py line 112:
# uvicorn.run(app, host="0.0.0.0", port=8001)
```

**Can't open HTML file?**
```bash
# Always use a server, not file:// protocol
python -m http.server 8080
```

## File Structure 📁

```
.
├── main.py              ← FastAPI Backend
├── index.html           ← Standalone Frontend
├── App.jsx              ← React Frontend Component
├── requirements.txt     ← Python Dependencies
├── docker-compose.yml   ← MySQL Setup
├── .env                 ← Configuration
└── README.md            ← Full Documentation
```

## API Quick Reference 📡

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks |
| POST | `/api/tasks` | Create new task |
| GET | `/api/tasks/{id}` | Get specific task |
| PUT | `/api/tasks/{id}` | Update task |
| DELETE | `/api/tasks/{id}` | Delete task |
| GET | `/api/stats` | Get statistics |

## Environment Variables 🔐

```env
DATABASE_URL=mysql+mysqlconnector://root:rootpassword@localhost:3306/task_management
DEBUG=True
PORT=8000
```

## Docker Commands 🐳

```bash
# Start services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f

# Access MySQL
docker-compose exec mysql mysql -u root -p

# View database
# Visit: http://localhost:8080
# User: root
# Pass: rootpassword
```

## Next Steps 📚

1. ✅ API is running → Test at `/docs`
2. ✅ Frontend is ready → Create your first task
3. ✅ Database is connected → Data persists
4. 📖 Read full README for advanced features
5. 🚀 Deploy when ready

## Need Help? 💬

- **API Issues**: Check http://localhost:8000/docs
- **Frontend Issues**: Check browser console (F12)
- **Database Issues**: Use PhpMyAdmin at http://localhost:8080
- **Full Docs**: See README.md

---

**You're all set! Happy task managing! 🎉**
