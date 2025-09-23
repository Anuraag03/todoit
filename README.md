# TodoIt - Fullstack Todo App

A simple **Todo application** built with **React**, **Node.js + Express**, and **PostgreSQL**, fully containerized using **Docker**.

---

## 🏗️ Project Structure

```
todoit/
├── client/       # React frontend
├── server/       # Node.js backend
├── db-init/      # SQL script to create tables
├── docker-compose.yml
└── README.md
```

---

## 🚀 Features

- Add, delete, and mark tasks as complete
- Persistent storage with PostgreSQL
- Fully containerized, runs with a single command
- Frontend (React) served with Nginx
- Backend (Express) connected to PostgreSQL

---

## 🐳 Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop) (Windows/macOS) or Docker Engine (Linux)
- Git (to clone the repo)

---

## 📦 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/todoit.git
cd todoit
```

### 2. Start the application with Docker Compose

```bash
docker compose up --build
```

This will start **3 containers**:

- `todoit-db` → PostgreSQL
- `todoit-backend` → Express API
- `todoit-frontend` → React app served via Nginx

> The first time you run this, the `db-init/init.sql` script will create the `tasks` table automatically.

### 3. Access the app

- Frontend: [http://localhost:3000](http://localhost:3000)  
- Backend API: [http://localhost:5000](http://localhost:5000)  
- PostgreSQL: `localhost:5432` (username: `postgres`, password: `secret`, database: `todoit`)

---

## ⬇️ Stopping the Application

```bash
docker compose down
```

To remove all data and start fresh:

```bash
docker compose down -v
```

---

## ⚙️ Environment Variables

The backend uses the following environment variables (set in `docker-compose.yml`):

| Variable      | Description           | Default       |
|---------------|--------------------|---------------|
| `PG_USER`     | Postgres username     | `postgres`    |
| `PG_PASSWORD` | Postgres password     | `secret`      |
| `PG_HOST`     | Postgres host         | `db`          |
| `PG_PORT`     | Postgres port         | `5432`        |
| `PG_DATABASE` | Postgres database     | `todoit`      |

> You can change these values in `docker-compose.yml` or use a `.env` file.

---

## 🛠️ Notes

- The `db-init/init.sql` script runs **only once** when the database volume is empty.  
- To re-run the initialization, remove the volume with `docker compose down -v`.
- The database volume `db_data` ensures that data persists across container restarts.

---

## 📚 Technologies Used

- Frontend: React, TailwindCSS, Nginx  
- Backend: Node.js, Express, Axios  
- Database: PostgreSQL  
- Containerization: Docker, Docker Compose

---

## 🎯 Usage

1. Add tasks using the input bar.  
2. Mark tasks as completed using the checkbox.  
3. Delete tasks using the delete button.  

All operations are persisted in the PostgreSQL database inside the Docker container.

---

## 📌 License

This project is open-source and free to use.