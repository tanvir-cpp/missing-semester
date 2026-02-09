---
title: "Docker for Developers: From Zero to Containers"
date: 2026-02-08
tags: ["docker", "containers", "devops", "deployment"]
author: "Missing Semester Team"
readingTime: 12
description: "Containers changed how we build and deploy software. Learn Docker fundamentals every developer needs."
---

Containers have fundamentally changed how we build, ship, and run software. Yet most CS programs don't cover them. Let's fix that.

## Why Containers?

The classic problem: **"It works on my machine."** Containers solve this by packaging your application with everything it needs to run — dependencies, runtime, system tools — into a portable, reproducible unit.

## Core Concepts

| Concept        | Description                                                     |
| -------------- | --------------------------------------------------------------- |
| **Image**      | A read-only template with instructions for creating a container |
| **Container**  | A running instance of an image                                  |
| **Dockerfile** | A text file with instructions to build an image                 |
| **Registry**   | A storage and distribution system for images (Docker Hub)       |
| **Volume**     | Persistent storage that survives container restarts             |

## Your First Dockerfile

```dockerfile
# Use an official base image
FROM python:3.12-slim

# Set working directory
WORKDIR /app

# Copy dependency file first (better caching)
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application code
COPY . .

# Expose port
EXPOSE 8000

# Run the application
CMD ["python", "app.py"]
```

## Essential Docker Commands

```bash
# Build an image
docker build -t my-app:latest .

# Run a container
docker run -d -p 8080:8000 --name my-app my-app:latest

# View running containers
docker ps

# View logs
docker logs -f my-app

# Execute a command in a running container
docker exec -it my-app /bin/bash

# Stop and remove
docker stop my-app && docker rm my-app

# Clean up unused resources
docker system prune -a
```

## Docker Compose for Multi-Service Apps

Most real applications need multiple services. Docker Compose makes this easy:

```yaml
# docker-compose.yml
version: "3.8"
services:
  web:
    build: .
    ports:
      - "8080:8000"
    environment:
      - DATABASE_URL=postgres://user:pass@db:5432/app
    depends_on:
      - db
    volumes:
      - .:/app

  db:
    image: postgres:16
    environment:
      POSTGRES_USER: user
      POSTGRES_PASSWORD: pass
      POSTGRES_DB: app
    volumes:
      - pgdata:/var/lib/postgresql/data

volumes:
  pgdata:
```

```bash
# Start all services
docker compose up -d

# View logs
docker compose logs -f web

# Stop everything
docker compose down
```

## Best Practices

1. **Use multi-stage builds** to keep images small
2. **Don't run as root** — use `USER` instruction
3. **Order Dockerfile instructions** from least to most frequently changed (leverage layer caching)
4. **Use `.dockerignore`** to exclude unnecessary files
5. **Pin versions** — use specific image tags, not `latest`

> Containers are not just a DevOps concern — they're a fundamental development tool. Understanding them makes you a more versatile and effective developer.
