# RabbitMQ Learning project

[![Node.js](https://img.shields.io/badge/Node.js-Node-blue?logo=node.js&logoColor=white)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-%23007ACC.svg?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![RabbitMQ](https://img.shields.io/badge/RabbitMQ-%23CC0000.svg?logo=rabbitmq&logoColor=white)](https://www.rabbitmq.com/)
[![Docker](https://img.shields.io/badge/Docker-%230db7ed.svg?logo=docker&logoColor=white)](https://www.docker.com/)

Simple Node.js + TypeScript example project demonstrating RabbitMQ usage (with Docker support).

Prerequisites

- Node.js (LTS)
- npm or yarn
- Docker (for running RabbitMQ locally)

Install

1. Clone repository
2. Install dependencies:
   - npm: npm install
   - yarn: yarn

Run RabbitMQ (local, management UI)
docker run -d --hostname my-rabbit --name rabbitmq -p 5672:5672 -p 15672:15672 rabbitmq:3-management

Build & Run

- Build TypeScript: npm run build
- Start: npm start
- Dev (if available): npm run dev

Dependencies

- This project uses Node.js and TypeScript and communicates with RabbitMQ. See package.json for the exact dependencies (e.g. amqplib, typescript, ts-node, etc).

Notes

- Open http://localhost:15672 for the RabbitMQ management UI (default guest/guest).
- Adjust Docker ports/commands as needed for your environment.
