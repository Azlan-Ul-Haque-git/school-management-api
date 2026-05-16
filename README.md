# School Management API

Node.js + Express.js + MySQL based backend API for managing schools.

## Features

- Add new schools
- List schools sorted by proximity
- MySQL database integration
- REST APIs
- Distance calculation using latitude & longitude

## Tech Stack

- Node.js
- Express.js
- MySQL
- Thunder Client

## API Endpoints

### Add School

POST /addSchool

Example JSON:

```json
{
  "name": "ABC School",
  "address": "Delhi",
  "latitude": 28.7041,
  "longitude": 77.1025
}
```

### List Schools

GET /listSchools?latitude=28.7041&longitude=77.1025

## Run Locally

```bash
npm install
npm run dev
```