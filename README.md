# Task Manager API

RESTful backend API built with TypeScript, Node.js (Express), and PostgreSQL.

## Features
- Full CRUD operations for tasks (Create, Read, Update, Delete)
- RESTful API design
- PostgreSQL relational database
- Service layer architecture (routes separated from database logic)
- Environment-based configuration
- Strict TypeScript typing

## API Endpoints

| Method | Endpoint     | Description        |
|--------|--------------|--------------------|
| GET    | `/tasks`     | Get all tasks      |
| POST   | `/tasks`     | Create a new task  |
| PUT    | `/tasks/:id` | Update a task      |
| DELETE | `/tasks/:id` | Delete a task      |

## Integration
This API is consumed by a simple frontend application built with vanilla JavaScript, validating the complete frontend-to-backend flow using the Fetch API.

## Tech Stack
- TypeScript
- Node.js
- Express
- PostgreSQL

## Status
🚧 In progress — part of a hands-on full-stack learning project focused on real-world backend practices.
