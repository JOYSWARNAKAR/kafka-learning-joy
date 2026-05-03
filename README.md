# Live Location Tracker (kafka-learning-project)

A beginner-friendly Apache Kafka learning project built to understand real-time event-driven systems using producers and consumers.

---

## About

This project is created for learning and experimenting with:

- Apache Kafka
- Producers & Consumers
- Event-driven architecture
- Real-time communication
- Distributed systems basics

It helps understand how modern backend systems process and stream data in real time. :contentReference[oaicite:1]{index=1}

---

## Tech Stack

- Node.js
- Apache Kafka
- JavaScript
- Docker
- Express.js

---

## Features

- Kafka Producer
- Kafka Consumer
- Topic-based messaging
- Real-time event handling
- Basic distributed system flow
- Local Kafka setup using Docker

---

## Project Structure

```bash
.
├── producer.js
├── consumer.js
├── package.json
├── docker-compose.yml
└── README.md
```

---

## Kafka Concepts Used

### Producer
Sends messages/events to Kafka topics.

### Consumer
Reads messages from Kafka topics.

### Topic
A stream where events/messages are stored.

### Broker
Kafka server that manages messages.

---

## Installation

### 1. Clone Repository

```bash
git clone https://github.com/JOYSWARNAKAR/kafka-learning-joy.git
cd kafka-learning-joy
```

---

## Install Dependencies

```bash
npm install
```

---

## Start Kafka with Docker

```bash
docker compose up -d
```

---

## Run Producer

```bash
node producer.js
```

---

## Run Consumer

```bash
node consumer.js
```

---

## Learning Goals

This project is built to learn:

- Real-time backend systems
- Kafka fundamentals
- Distributed architecture basics
- Event streaming
- Scalable system design

---

## Future Improvements

- Multiple consumers
- Consumer groups
- Kafka partitions
- WebSocket integration
- Real-time dashboard
- Microservices architecture

---

## Author

Built by Joy Swarnakar for learning Apache Kafka and backend scalability concepts.


- Apache Kafka official concepts and beginner learning repositories inspired the architecture and workflow. :contentReference[oaicite:2]{index=2}

