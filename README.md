# Task Management API

## 📌 Project Overview

Task Management API is a RESTful backend application developed using **Node.js**, **Express.js**, and **MySQL**. It allows users to perform CRUD (Create, Read, Update, Delete) operations on tasks assigned to users.

This project was developed as part of an internship assignment to demonstrate backend API development and MySQL database integration using RESTful APIs.

---

## 🚀 Features

* Create a new task
* View all tasks
* View a task by ID
* Update task status
* Delete a task
* MySQL database integration
* RESTful API architecture

---

## 🛠 Technologies Used

* Node.js
* Express.js
* MySQL
* MySQL2
* CORS
* Postman

---

## 📂 Project Structure

```text
task_management_api/
│
├── routes/
│   └── tasks.js
├── screenshots/
├── database.sql
├── db.js
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone <repository-link>
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create the database

Run the SQL script:

```text
database.sql
```
using MySQL Workbench or any MySQL client.

The database.sql file contains the database schema and sample user records required to run the project.


### 4. Update database credentials

Open **db.js** and update:

* host
* user
* password
* database

according to your MySQL configuration.

### 5. Start the server

```bash
npm run dev
```

The server will run at:

```text
http://localhost:3000
```

---

## 📌 API Endpoints

| Method | Endpoint   | Description        |
| ------ | ---------- | ------------------ |
| POST   | /tasks     | Create a new task  |
| GET    | /tasks     | Get all tasks      |
| GET    | /tasks/:id | Get task by ID     |
| PUT    | /tasks/:id | Update task status |
| DELETE | /tasks/:id | Delete a task      |

---

## 📷 API Testing

### Server Running

![Server Running](screenshots/server-running.png)

---

### Create Task (POST)

![POST API](screenshots/post-api.png)

---

### Get All Tasks

![GET All Tasks](screenshots/get-all-tasks.png)

---

### Get Task By ID

![GET Task By ID](screenshots/get-task-by-id.png)

---

### Update Task

![Update Task](screenshots/update-task.png)

---

### Verify Updated Task

![Updated Task](screenshots/task-updated.png)

---

### Delete Task

![Delete Task](screenshots/delete-task.png)

---

### Verify Deleted Task

![Deleted Task](screenshots/task-4-deleted.png)

---

## 👩‍💻 Author

**Sheeza Waqar**
