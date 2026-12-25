# ✨ Todo App

**Organize. Prioritize. Accomplish.**

A modern RESTful Todo Management API designed to simplify everyday task management. Built with **Node.js, Express.js, and PostgreSQL**, this project focuses on clean API architecture, efficient data management, and reliable CRUD operations.

---

## 🚀 Core Features

- 📝 **Task Creation** – Create new tasks with a title, description, and initial completion status to keep daily activities organized.
- 📋 **Task Retrieval** – Retrieve all available tasks or fetch specific tasks using their unique IDs.
- 🗑️ **Task Deletion** – Permanently remove tasks that are no longer relevant or need to be cleared from the list.
- ✅ **Progress Tracking** – Monitor task completion by distinguishing between pending and completed activities.
- 💾 **Persistent Storage** – Store task information in a PostgreSQL database to ensure data remains available even after restarting the server.
- 🔗 **RESTful API Architecture** – Provide structured HTTP endpoints for seamless communication between clients and the backend.
- ⚠️ **Error Handling** – Handle invalid requests, missing task IDs, and unsuccessful operations with appropriate HTTP status codes.

## ⚡ Tech Stack

| Technology | Role |
|---|---|
| 🟢 Node.js | JavaScript Runtime |
| 🚂 Express.js | Backend Framework |
| 🐘 PostgreSQL | Relational Database |
| 🔌 pg | Database Connectivity |
| 🔐 dotenv | Environment Configuration |
| 🔄 Nodemon | Development Workflow |

## 🛠️ Installation & Setup

Get the project running locally in just a few steps.

```bash
# Clone the repository
git clone <https://github.com/Aakashbaral333/todo_app.git>

# Navigate to the backend directory
cd todo_app/backend

# Install dependencies
npm install

# Start the development server
npm run dev
```

Once the server is running, access it at:

**http://localhost:5000**

## 🔗 API Endpoints

| Method | Endpoint | Functionality |
|---|---|---|
| `GET` | `/api/todos` | Retrieve all tasks |
| `GET` | `/api/todos/:id` | Retrieve a specific task |
| `POST` | `/api/todos` | Create a new task |
| `PUT` | `/api/todos/:id` | Update an existing task |
| `DELETE` | `/api/todos/:id` | Delete a task |

## 🔮 What's Next?

The journey doesn't end with CRUD. Here are some features planned for future iterations:

- 🔑 **Authentication & Authorization** – Secure user accounts with JWT.
- 🎯 **Task Prioritization** – Organize tasks by importance.
- 📅 **Deadline Management** – Set due dates and track deadlines.
- 🔍 **Advanced Filtering** – Search and filter tasks effortlessly.
- 📄 **Pagination** – Efficiently handle growing datasets.
- 📚 **API Documentation** – Interactive documentation with Swagger.
- 🧪 **Automated Testing** – Improve reliability with Jest and Supertest.
- 🎨 **Frontend Experience** – Build an interactive React-based interface.

## 🤝 Contributing

Have an idea to make this project better?

Contributions, suggestions, and improvements are always welcome. Fork the repository, create a branch, and submit a pull request.
---
