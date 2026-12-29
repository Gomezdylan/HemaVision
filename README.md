# HemaVision

HemaVision is a university capstone software development project
designed to assist with blood cell classification using machine
learning and explainable artificial intelligence.

The application allows pathologists to upload blood cell images, receive
model predictions, visualize Grad-CAM heatmaps, and provide feedback
on classification results.

**Current Version:** v0.5.0

## Features

- Blood cell image classification using ResNet-18
- Classification probabilities
- Grad-CAM heatmap visualization
- Individual prediction history
- Reviewer feedback and comments
- Persistent SQLite database storage

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React, Vite |
| Backend | Python, FastAPI |
| Machine Learning | PyTorch, ResNet-18 |
| Explainability | Grad-CAM |
| Database | SQLite |
| Authentication | JWT, Argon2 |
| Containerization | Docker, Docker Compose |
| Production Web Server | Nginx |

## Prerequisites

- Git
- Docker Desktop or Docker Engine
- Docker Compose v2
- Python 3 (for generating the JWT secret)
- Access to the trained HemaVision model checkpoint

The application dependencies are installed automatically
during the Docker build process.

## Development Setup

### 1. Clone the Repository

Clone the HemaVision repository and navigate to the project
root directory.

### 2. Model Configuration

Ensure the trained model checkpoint is available at:

`HemavisionModel/hemavision_resnet18_v1_best.pth`

### 3. Environment Configuration

Generate a JWT secret using the following command:

```bash
python -c "import secrets; print(secrets.token_hex(32))"
```

Create a `.env` file in the project root containing:

```env
JWT_SECRET_KEY=your_generated_secret
```

Replace `your_generated_secret` with the generated value.

Do not commit the `.env` file or share its contents.

The `.env.development` file is included in the repository
and does not require manual configuration.

### 4. Start the Development Environment

```bash
docker compose up -d --build
```

The development environment supports automatic reloading
for both the frontend and backend.

### 5. Create an Administrator Account

For first-time setup, run:

```bash
docker compose exec app python -m backend.scripts.create_admin
```

Follow the prompts to create an administrator account.

Additional user accounts can be created by an administrator
through Swagger.

### 6. Access the Application

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:8000 |
| Swagger API Documentation | http://localhost:8000/docs |

### 7. Stop the Development Environment

```bash
docker compose down
```

Database records are preserved when containers are removed.

## Production Environment

The production environment uses a compiled React frontend
served by Nginx, with API requests forwarded to FastAPI.

To build and start the production environment:

```bash
docker compose -f docker-compose.prod.yaml up -d --build
```

The application is accessible locally at:

http://localhost

For complete production configuration, administrator setup,
and hosting instructions, see the Deployment Guide.

Development and production environments use separate
databases and should not run simultaneously with the
current port configuration.

## User Roles

| Role | Permissions |
|---|---|
| Admin | Create user accounts, perform predictions, and manage personal prediction records |
| Developer | Perform predictions and manage personal prediction records |
| Pathologist | Perform predictions and manage personal prediction records |

All users can only access and review their own prediction
records.