[README.md](https://github.com/user-attachments/files/29263543/README.md)
<div align="center">

# 🪣 Token Bucket Rate Limiter Service

![Java](https://img.shields.io/badge/Java-24-ED8B00?style=flat-square&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-6DB33F?style=flat-square&logo=spring-boot&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)
![Build](https://img.shields.io/badge/build-passing-brightgreen?style=flat-square)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square)

> **A production-inspired API Rate Limiter** built with Spring Boot, MySQL, and React — implementing the **Token Bucket Algorithm** to control request flow, prevent API abuse, and expose live metrics through an interactive dashboard.

</div>

---

## 📋 Table of Contents

- [Project Overview](#-project-overview)
- [Features](#-features)
- [System Architecture](#-system-architecture)
- [Tech Stack](#-tech-stack)
- [Folder Structure](#-folder-structure)
- [Database Schema](#-database-schema)
- [API Endpoints](#-api-endpoints)
- [Installation](#-installation)
- [Running the Backend](#-running-the-backend)
- [Running the Frontend](#-running-the-frontend)
- [Database Configuration](#-database-configuration)
- [Screenshots](#-screenshots)
- [Future Enhancements](#-future-enhancements)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🚀 Project Overview

The **Token Bucket Rate Limiter Service** is a full-stack application that demonstrates a core distributed systems concept used in production APIs at companies like AWS, Stripe, and Cloudflare. Each client is assigned a virtual "bucket" filled with tokens at a configured refill rate. Every incoming request consumes a token — if the bucket is empty, the request is rejected.

The system is designed to be:
- ⚡ **Thread-safe** — uses `ConcurrentHashMap` and `ReentrantLock` for safe concurrent access
- 🔧 **Dynamically configurable** — client capacity and refill rates can be updated at runtime
- 💾 **Persistent** — bucket state is stored in MySQL, surviving service restarts
- 📊 **Observable** — a React dashboard tracks allowed/denied requests in real time

---

## ✨ Features

### 🔧 Backend

| Feature | Description |
|---|---|
| 🪣 Token Bucket Algorithm | Classic rate limiting algorithm with configurable capacity and refill rate |
| 🔒 Thread-Safe Design | `ConcurrentHashMap` + `ReentrantLock` prevent race conditions under high load |
| ⚙️ Dynamic Client Config | Configure any client's bucket parameters via REST without restarting |
| 💾 Persistent Bucket State | MySQL-backed state survives service restarts |
| ✅ Request Validation API | Exposes a `/api/check` endpoint to allow or deny requests |
| 📈 Metrics Collection | Tracks total allowed and denied request counts per client |
| 🔄 Metrics Reset | One-call reset of all metrics via `POST /metrics/reset` |
| 📖 Swagger / OpenAPI Docs | Auto-generated interactive API documentation |
| 🛡️ Global Exception Handling | Consistent error responses across all endpoints |

### 🎨 Frontend

| Feature | Description |
|---|---|
| 🖥️ Configure Client Dashboard | Set capacity and refill rate for any client ID |
| 🔍 Check Request Dashboard | Simulate requests and see real-time allow/deny decisions |
| 📊 Metrics Dashboard | View allowed vs denied statistics per client |
| 🔄 Reset Metrics Button | One-click reset of all tracked metrics |
| 📱 Responsive UI | Tailwind CSS-powered layout that works across screen sizes |

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT (Browser)                         │
│                     React + Vite + Tailwind                     │
└──────────────────────────────┬──────────────────────────────────┘
                               │ HTTP (Axios)
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                     SPRING BOOT BACKEND                         │
│                                                                 │
│  ┌─────────────┐   ┌──────────────┐   ┌─────────────────────┐  │
│  │ AdminConfig │   │  RateLimit   │   │   MetricsController │  │
│  │ Controller  │   │  Controller  │   │                     │  │
│  └──────┬──────┘   └──────┬───────┘   └──────────┬──────────┘  │
│         └────────────┬────┘                       │             │
│                      ▼                            │             │
│         ┌─────────────────────────┐               │             │
│         │   TokenBucketService    │               │             │
│         │  ConcurrentHashMap      │               │             │
│         │  + ReentrantLock        │               │             │
│         └────────────┬────────────┘               │             │
│         ┌────────────▼────────────────────────────▼──────────┐  │
│         │              Spring Data JPA                        │  │
│         └────────────────────────────────────────────────────┘  │
└──────────────────────────────┬──────────────────────────────────┘
                               │ JDBC
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                          MySQL Database                         │
│        ┌──────────────────┐    ┌───────────────────┐           │
│        │  client_config   │    │   bucket_state    │           │
│        └──────────────────┘    └───────────────────┘           │
└─────────────────────────────────────────────────────────────────┘
```

### 🔄 Token Bucket Algorithm — How It Works

```
Client Request
     │
     ▼
┌────────────────────────┐
│  Load bucket_state     │◄──── MySQL (persistent)
│  for clientId          │
└──────────┬─────────────┘
           ▼
┌────────────────────────┐
│  Refill tokens based   │
│  on elapsed time       │
│  (refillRate × Δt)     │
└──────────┬─────────────┘
           ▼
┌────────────────────────┐        ┌─────────────────┐
│  tokens available > 0? │──YES──►│  Consume 1 token│──► ✅ ALLOW
└──────────┬─────────────┘        └─────────────────┘
           │ NO
           ▼
    Return 429 ──────────────────────────────────────► ❌ DENY
```

---

## 🛠️ Tech Stack

### Backend

| Technology | Version | Purpose |
|---|---|---|
| Java | 24 | Core language |
| Spring Boot | Latest | Application framework |
| Spring Data JPA | — | ORM & database abstraction |
| MySQL | 8.x | Persistent storage |
| Maven | — | Build & dependency management |
| Swagger / OpenAPI | — | API documentation |

### Frontend

| Technology | Purpose |
|---|---|
| React | Component-based UI framework |
| Vite | Fast dev server & build tool |
| Axios | HTTP client for API calls |
| Tailwind CSS | Utility-first styling |

---

## 📁 Folder Structure

```
RateLimiterService/
│
├── Token/                              # 🍃 Spring Boot Backend
│   ├── src/main/java/com/example/token/
│   │   ├── controller/
│   │   │   ├── AdminConfigController.java
│   │   │   ├── RateLimitController.java
│   │   │   └── MetricsController.java
│   │   ├── service/
│   │   │   └── TokenBucketService.java
│   │   ├── model/
│   │   │   ├── ClientConfig.java
│   │   │   └── BucketState.java
│   │   ├── repository/
│   │   │   ├── ClientConfigRepository.java
│   │   │   └── BucketStateRepository.java
│   │   ├── dto/
│   │   ├── exception/
│   │   └── TokenApplication.java
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
│
└── tokenfronted/                       # ⚛️ React Frontend
    ├── src/
    │   ├── components/
    │   │   ├── ConfigureClient.jsx
    │   │   ├── CheckRequest.jsx
    │   │   └── MetricsDashboard.jsx
    │   ├── App.jsx
    │   └── main.jsx
    ├── tailwind.config.js
    ├── vite.config.js
    └── package.json
```

---

## 🗄️ Database Schema

### `client_config`

| Column | Type | Description |
|---|---|---|
| `id` | BIGINT (PK) | Auto-generated primary key |
| `client_id` | VARCHAR | Unique identifier for the client |
| `capacity` | INT | Maximum number of tokens the bucket can hold |
| `refill_rate` | DOUBLE | Tokens added per second |

### `bucket_state`

| Column | Type | Description |
|---|---|---|
| `id` | BIGINT (PK) | Auto-generated primary key |
| `client_id` | VARCHAR | References the client |
| `available_tokens` | DOUBLE | Current token count in the bucket |
| `last_refill_time` | BIGINT | Epoch ms of the last refill calculation |

---

## 📡 API Endpoints

### Base URL: `http://localhost:8080`

| Method | Endpoint | Description | Request Body |
|---|---|---|---|
| `POST` | `/admin/config` | Configure a client's bucket | `{ "clientId": "c1", "capacity": 10, "refillRate": 2 }` |
| `POST` | `/api/check` | Check if a request is allowed | `{ "clientId": "c1" }` |
| `GET` | `/metrics` | Retrieve allowed/denied statistics | — |
| `POST` | `/metrics/reset` | Reset all tracked metrics | — |

### Example Requests & Responses

<details>
<summary><b>POST /admin/config — Configure a client</b></summary>

**Request:**
```json
{
  "clientId": "user-42",
  "capacity": 10,
  "refillRate": 2.0
}
```

**Response `200 OK`:**
```json
{
  "message": "Client configured successfully",
  "clientId": "user-42"
}
```
</details>

<details>
<summary><b>POST /api/check — Check a request</b></summary>

**Request:**
```json
{ "clientId": "user-42" }
```

**Response `200 OK` (Allowed):**
```json
{
  "allowed": true,
  "remainingTokens": 7,
  "message": "Request allowed"
}
```

**Response `429 Too Many Requests` (Denied):**
```json
{
  "allowed": false,
  "remainingTokens": 0,
  "message": "Rate limit exceeded. Try again later."
}
```
</details>

<details>
<summary><b>GET /metrics — View statistics</b></summary>

**Response `200 OK`:**
```json
{
  "totalAllowed": 145,
  "totalDenied": 23,
  "acceptanceRate": "86.3%",
  "rejectionRate": "13.7%"
}
```
</details>

> 📖 Full interactive docs at **`http://localhost:8080/swagger-ui.html`** once the backend is running.

---

## 🔧 Installation

### Prerequisites

- ✅ [Java 24+](https://openjdk.org/)
- ✅ [Maven 3.8+](https://maven.apache.org/)
- ✅ [MySQL 8.x](https://www.mysql.com/)
- ✅ [Node.js 18+](https://nodejs.org/)

### Clone the Repository

```bash
git clone https://github.com/Burugula2006/RateLimiterService.git
cd RateLimiterService
```

---

## ▶️ Running the Backend

**1. Create the database:**
```sql
CREATE DATABASE rate_limiter_db;
```

**2. Update `Token/src/main/resources/application.properties`:**
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/rate_limiter_db
spring.datasource.username=YOUR_MYSQL_USERNAME
spring.datasource.password=YOUR_MYSQL_PASSWORD
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQL8Dialect

server.port=8080
```

**3. Build and run:**
```bash
cd Token
mvn clean install
mvn spring-boot:run
```

Backend starts at **`http://localhost:8080`** · Swagger UI at **`http://localhost:8080/swagger-ui.html`**

---

## ⚛️ Running the Frontend

```bash
cd tokenfronted
npm install
npm run dev
```

React app starts at **`http://localhost:5173`**

> ⚠️ Ensure the backend is running before launching the frontend.

---

## 🗃️ Database Configuration

Spring Boot with `ddl-auto=update` auto-creates tables on first run. To verify:

```sql
USE rate_limiter_db;
SHOW TABLES;
-- bucket_state
-- client_config
```

---

## 📸 Screenshots

> _Add screenshots of your application here._

| Configure Client | Check Request | Metrics Dashboard |
|:---:|:---:|:---:|
| ![Configure](screenshots/configure.png) | ![Check](screenshots/check.png) | ![Metrics](screenshots/metrics.png) |

---

## 🔮 Future Enhancements

| Enhancement | Description |
|---|---|
| 🔐 JWT Authentication | Secure admin endpoints with token-based auth |
| 🚦 Multiple Algorithms | Add **Leaky Bucket** and **Sliding Window** support |
| 📦 Redis Integration | Move bucket state to Redis for low-latency distributed rate limiting |
| 🐳 Docker Support | Containerize everything with `docker-compose` |
| 📈 Real-Time Charts | Push live metrics via WebSockets or SSE |
| 🌍 Multi-Tier Limiting | Support per-IP, per-user, and per-endpoint tiers |

---

## 🤝 Contributing

1. Fork the repository
2. Create a branch: `git checkout -b feature/your-feature-name`
3. Commit: `git commit -m 'feat: add some feature'`
4. Push: `git push origin feature/your-feature-name`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

⭐ **If you found this project helpful, consider giving it a star!**

Built with ❤️ using Spring Boot & React

[![GitHub](https://img.shields.io/badge/GitHub-Burugula2006-181717?style=flat-square&logo=github)](https://github.com/Burugula2006)

</div>
