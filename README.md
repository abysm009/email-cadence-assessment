# 📧 Email Cadence Monorepo

A **full-stack email cadence system** built with **Next.js**, **NestJS**, and **Temporal.io**.  

This project includes:

- **Frontend (Web)** – Basic UI to create/update cadences and manage enrollments.
- **Backend (API)** – NestJS endpoints for cadences and enrollments.
- **Worker** – Temporal.io workflows that execute cadence steps sequentially.


---

## 🛠️ Installation
### Clone the repo
- git clone https://github.com/your-username/email-cadence-monorepo.git
- cd email-cadence-monorepo

### Install dependencies
- pnpm install


---

## ⚙️ Temporal.io Configuration
You can configure Temporal.io via a .env file:

- TEMPORAL_GRPC_ENDPOINT=localhost:7233
- TEMPORAL_NAMESPACE=default
- TEMPORAL_TASK_QUEUE=cadence-queue


---

### 📝 Monorepo Scripts

| Script            | Description                        |
| ----------------- | ---------------------------------- |
| `pnpm dev`        | Runs all apps (web + api + worker) |
| `pnpm dev:web`    | Runs frontend only                 |
| `pnpm dev:api`    | Runs API only                      |
| `pnpm dev:worker` | Runs Temporal worker only          |


---

## 📌 API Endpoints
### Cadences

| Method | Endpoint        | Body                  | Description               |
| ------ | --------------- | --------------------- | ------------------------- |
| POST   | `/cadences`     | `{ id, name, steps }` | Create a new cadence      |
| GET    | `/cadences/:id` | —                     | Get cadence by ID         |
| PUT    | `/cadences/:id` | `{ id, name, steps }` | Update cadence definition |

### Enrollments

| Method | Endpoint                          | Body                          | Description                            |
| ------ | --------------------------------- | ----------------------------- | -------------------------------------- |
| POST   | `/enrollments`                    | `{ cadenceId, contactEmail }` | Start workflow for a contact           |
| GET    | `/enrollments/:id`                | —                             | Get workflow state                     |
| POST   | `/enrollments/:id/update-cadence` | `{ steps }`                   | Update running workflow with new steps |


---

## 🧪 Example API Calls
### Create a Cadence 
```bash 
curl -X POST http://localhost:3001/cadences \
-H "Content-Type: application/json" \
-d '{
  "id": "cad_123",
  "name": "Welcome Flow",
  "steps": [
    { "id": 1, "type": "SEND_EMAIL", "subject": "Welcome!" },
    { "id": 2, "type": "WAIT", "seconds": 10 },
    { "id": 3, "type": "SEND_EMAIL", "subject": "Follow-up" }
  ]
}'
```

### Start Enrollment
```bash
curl -X POST http://localhost:3001/enrollments \
-H "Content-Type: application/json" \
-d '{
  "cadenceId": "cad_123",
  "contactEmail": "test@example.com"
}'
```

### Poll Workflow State
```bash
curl http://localhost:3001/enrollments/<enrollment-id>
```

### Update Running Workflow
```bash
curl -X POST http://localhost:3001/enrollments/<enrollment-id>/update-cadence \
-H "Content-Type: application/json" \
-d '{
  "steps": [
    { "id": 1, "type": "SEND_EMAIL", "subject": "Updated Welcome" },
    { "id": 2, "type": "WAIT", "seconds": 5 }
  ]
}'
```
## 🖼️ Visual Workflow

## 🌟 Features
```text
📝 Cadence Created
      │
      ▼
👤 Enrollment Started
      │
      ▼
⚙️ Temporal Worker executes workflow
      │
      ├─ WAIT steps → ⏱ Sleep
      └─ SEND_EMAIL → 📧 Mock email logged
      │
      ▼
📊 Workflow state updated
      │
      └─ Can be polled via GET /enrollments/:id
```

### Cadence Management
- Create, read, and update cadences.
- Each cadence has steps: `SEND_EMAIL` and `WAIT`.

### Enrollment & Workflow
- Start a workflow with a cadence and a contact email.
- Poll workflow state: `currentStepIndex`, `status`, `stepsVersion`, and step details.
- Update a running workflow with new steps via a signal.

### Mock Email Activity
- `SEND_EMAIL` activity **does not send real emails**.
- Logs the action with:

```json
{
  "success": true,
  "messageId": "string",
  "timestamp": 123456789
}