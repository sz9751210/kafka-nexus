# Kafka Nexus

> The definitive Operations & Debugging Center for Apache Kafka

[![License](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE)

## Overview

Kafka Nexus is a next-generation Kafka GUI designed to be the **Operations & Debugging Center** for Apache Kafka. Unlike existing tools, Kafka Nexus combines real-time observability, intelligent message browsing, and enterprise governance into a single, beautifully designed interface.

## Core Features

- 🖥️ **Multi-Cluster Management** - Manage Dev/Staging/Prod clusters with color-coded environments
- 📊 **Live Topology Map** - Auto-generated Broker → Topic → Consumer flow visualization
- 🔍 **Smart Message Browser** - KSQL-lite filtering, virtual scrolling, multi-format support
- 📈 **Integrated Lag Monitoring** - No more switching to Grafana
- 🔌 **Kafka Connect UI** - Full connector lifecycle management
- 🔐 **Enterprise Security** - RBAC, ACL management, audit logging, data masking

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 14 + TypeScript + Vanilla CSS |
| State | Zustand + TanStack Query |
| Visualization | React Flow + Recharts |
| Backend | Go (Chi) |
| Real-time | WebSocket + Redis Pub/Sub |
| Database | PostgreSQL + Redis |

## Project Structure

```
kafka-nexus/
├── frontend/          # Next.js 14 application
├── backend/           # Go API server
├── decoder/           # Rust WASM decoder module
├── docs/              # Documentation
└── deploy/            # Docker & Kubernetes configs
```

## Quick Start

### Prerequisites

- Node.js 20+
- Go 1.22+
- Docker & Docker Compose
- A running Kafka cluster

### Development

```bash
# Start all services
docker-compose up -d

# Frontend (localhost:3000)
cd frontend && npm install && npm run dev

# Backend (localhost:8080)
cd backend && go run ./cmd/kafka-nexus
```

## License

Apache License 2.0
