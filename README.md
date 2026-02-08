AEGIS — Automated Ethical Governance and Intelligence System
============================================================

This repository contains a production-oriented, microservices-based implementation skeleton for **AEGIS**, an AI-powered real-time urban intelligence and alerting platform.

### Services

- **backend/alert-engine**: NestJS-based alert orchestration engine (rules engine, RBAC, WebSocket notifications, PostgreSQL, Redis, Kafka).
- **ai-service**: Python-based AI pipeline for processing video frames and emitting detection events.
- **video-ingestion**: RTSP ingestion and frame publisher service.
- **frontend**: Next.js-based command-center dashboard UI.
- **desktop-app**: Electron-based desktop application embedding the dashboard, with native notifications.
- **infra**: Docker and (optionally) Kubernetes manifests for local and production deployment.

### Getting Started (local, via Docker Compose)

1. Install Docker and Docker Compose.
2. From the repository root, run:

   ```bash
   docker compose -f infra/docker-compose.yml up --build
   ```

3. Once all containers are healthy:
   - Frontend dashboard: `http://localhost:3000`
   - Alert engine API / WebSocket: `http://localhost:3001`
   - Postgres: `localhost:5432`
   - Redis: `localhost:6379`
   - Kafka: `localhost:9092`

### Notes

- This codebase is intentionally structured for **production-readiness** (separation of concerns, configuration via env, security primitives), but models and some business logic are stubs that you should adapt for your city’s policies and infrastructure.
- All secrets in this repository (JWT keys, DB passwords, encryption keys) are **development-only placeholders** and **must be replaced** with proper secret management (e.g., AWS Secrets Manager) before deployment.

