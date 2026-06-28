# Ziptrrip Todo App

## Setup & Run

### Backend
```
cd backend
npm install
npm run dev
# Server starts at http://localhost:5000
```

### Frontend
```
cd frontend
npm install
npm start
# App opens at http://localhost:3000
```

## API Endpoints
| Method | Endpoint              | Description          |
|--------|-----------------------|----------------------|
| GET    | /api/todos            | Get all todos        |
| GET    | /api/todos/:id        | Get single todo      |
| POST   | /api/todos            | Create a todo        |
| PUT    | /api/todos/:id        | Update a todo        |
| DELETE | /api/todos/:id        | Delete a todo        |
| PATCH  | /api/todos/:id/toggle | Toggle complete      |
