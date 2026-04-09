# 🚀 3-Tier Todo App with Docker Compose

A full-stack Todo application built with **React**, **Node.js**, and **MongoDB**, fully containerized using **Docker** and orchestrated with **Docker Compose**.

## 🏗️ Architecture
This project demonstrates a classic 3-tier architecture:
- **Frontend**: React (served via Nginx)
- **Backend**: Node.js & Express API
- **Database**: MongoDB (with Persistent Volumes)

## 🛠️ Key DevOps Features
- **Container Orchestration**: Seamlessly managed via Docker Compose.
- **Environment Management**: Dynamic API configuration using Docker build arguments.
- **Data Persistence**: Uses Docker Volumes to ensure data survives container restarts.
- **Service Dependency**: Implemented `depends_on` to manage startup order.

## 🚀 How to Run
1. Clone the repository.
2. Ensure you have Docker & Docker Compose installed.
3. Run the following command:
   ```bash
   docker-compose up -d --build