# Task Manager API

REST API with Express.js, MongoDB (Mongoose), and JWT authentication.

## Features
- User signup & login with hashed passwords (bcrypt)
- JWT-protected task CRUD (title, completed)
- Input validation with `express-validator`
- Centralized error handling
- Optional GET caching using `apicache`
- `/health` endpoint

## Quickstart
```bash
npm install
cp .env.example .env
# Edit .env values
npm run dev
```

Default base URL: `http://localhost:4000`

## Endpoints

### Auth
- `POST /api/auth/signup` — body: `{ "name": "Alice", "email": "a@b.com", "password": "secret123" }`
- `POST /api/auth/login` — body: `{ "email": "a@b.com", "password": "secret123" }`

### Tasks (require `Authorization: Bearer <token>`)
- `POST /api/tasks` — body: `{ "title": "Buy milk", "completed": false }`
- `GET /api/tasks`
- `GET /api/tasks/:id`
- `PATCH /api/tasks/:id` — body: `{ "title": "Buy milk 2", "completed": true }`
- `DELETE /api/tasks/:id`

### Health
- `GET /health`

## Scripts
- `npm run dev` — start with nodemon
- `npm start` — start production server

## Deployment (Render example)
1. Create a MongoDB Atlas cluster and get the connection string.
2. Push this repo to GitHub.
3. On Render, create a new Web Service from your repo:
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Add Environment Variables from `.env`.
4. Set `PORT` to the one Render provides (usually injected).

## License
MIT
