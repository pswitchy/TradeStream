# 📈 TradeStream - Real-Time Wealth Management Dashboard

**TradeStream** is a high-frequency trading simulation platform built with a microservices architecture. It simulates a self-clearing securities processing environment where users can view real-time market data via WebSockets and execute buy orders through a secure transaction layer.

> **Target Role:** Associate Software Engineer (FinTech / Wealth Management)
> **Key Focus:** Angular 17+, Microservices, Real-Time Data, and Secure Transaction Handling.

---

## 🏗️ Architecture & Tech Stack

This project is built as a **Monorepo** containing distinct microservices to mimic a distributed cloud environment.

| Component | Tech Stack | Role in System |
| :--- | :--- | :--- |
| **Frontend** | **Angular 17+** (Standalone) | **Signals** for state management, **OnPush** change detection for performance, **RxJS**. |
| **Service A** | **Node.js** (Express) | **Authentication Service**. Handles JWT issuance and secure login. |
| **Service B** | **Node.js** + **GraphQL** | **Market Data Service**. Streams live prices via **Socket.io** and exposes data via GraphQL. |
| **DevOps** | **Docker** & **Jasmine** | Containerization for cloud deployment and Unit Testing for financial logic. |

---

## 🚀 Key Features (Job Description Mapping)

### 1. High-Performance UI (Angular 17+)
*   Utilized **Angular Signals** to manage high-frequency price updates without zoning out the entire application.
*   Implemented **ChangeDetectionStrategy.OnPush** to ensure 60fps rendering even during market volatility.
*   Custom **Pipes** for currency and number formatting suited for financial data.

### 2. Microservices & Backend Logic
*   **GraphQL Integration:** Market data is accessible via a flexible GraphQL schema (Apollo Server), satisfying modern API requirements.
*   **Real-Time Ticker:** Integrated **Socket.io** to push stock price updates every 2 seconds, simulating a live exchange feed (Nasdaq/NYSE simulation).
*   **Transactional Integrity:** "Buy Order" endpoints validate trade parameters before execution, mimicking back-office controls.

### 3. Security & Best Practices
*   **JWT Authentication:** Implemented secure token-based authentication.
*   **HTTP Interceptors:** Angular interceptors automatically attach authorization headers to secure transactions.
*   **Unit Testing:** Financial calculation logic (Total Equity) is fully tested using **Jasmine/Karma**.

---

## ☁️ Cloud Readiness (AWS Mapping)

While currently deployed via Docker locally, this architecture is designed to be "Cloud Native" and maps directly to **AWS** services:

| Local Component | AWS Equivalent |
| :--- | :--- |
| `auth-service` (Node) | **AWS Lambda** (Serverless Auth) or **AWS Cognito** |
| `market-service` (Socket) | **AWS ECS** (Fargate) for long-running WebSocket connections |
| In-Memory Data | **AWS DynamoDB** (NoSQL Database for fast transaction logging) |
| Docker Compose | **AWS CloudFormation** or **Terraform** |

---

## 🛠️ Installation & Setup

You can run the entire suite using **Docker** (Recommended) or manually via Node.

### Option A: Docker (One Command)
Simulates a production environment with isolated networks.
```bash
docker-compose up --build
```
*   **Frontend:** `http://localhost:4200`
*   **Auth API:** `http://localhost:3000`
*   **Market API:** `http://localhost:4000`

### Option B: Manual Setup
If you don't have Docker installed, run the services individually:

**1. Start Auth Service**
```bash
cd auth-service
npm install
npm start
```

**2. Start Market Service**
```bash
cd market-service
npm install
npm start
```

**3. Start Frontend**
```bash
cd client
npm install
ng serve
```

---

## 🧪 Running Tests
To ensure the integrity of the portfolio calculations:

```bash
cd client
ng test --watch=false --browsers=ChromeHeadless
```

---

## 📸 Project Previews

### Dashboard View
*Displays live ticking data using Angular Signals and CSS animations.*

### Buy Order Simulation
*Simulates the Order Management System (OMS) lifecycle: User Request -> Validation -> Execution.*

---
