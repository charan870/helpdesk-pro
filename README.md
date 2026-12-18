
# HelpDesk Pro – IT Helpdesk Ticket Management System

## Project Overview

HelpDesk Pro is a MERN stack-based IT Helpdesk Ticket Management System that helps organizations create, manage, track, and resolve IT support tickets.

## Technologies Used

- MongoDB – Database
- Express.js – Backend framework
- React.js – Frontend framework
- Node.js – Runtime environment
- Axios – API communication
- CSS – User interface styling

## Features

- Create new support tickets.
- View all support tickets.
- Update ticket status.
- Delete support tickets.
- Categorize tickets by Hardware, Software, Network, and Other.
- Set ticket priorities: Low, Medium, and High.
- Track Open, In Progress, and Resolved tickets.
- Dashboard with ticket statistics.
- Responsive user interface.
- Backend API error handling.

## Project Structure

```text
helpdesk-pro/
├── frontend/
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       └── index.css
├── backend/
│   ├── controllers/
│   │   └── ticketController.js
│   ├── models/
│   │   └── Ticket.js
│   ├── routes/
│   │   └── ticketRoutes.js
│   ├── server.js
│   └── .env
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd helpdesk-pro
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the frontend URL shown in the terminal, usually:

http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/tickets | Create ticket |
| GET | /api/tickets | Get all tickets |
| GET | /api/tickets/:id | Get ticket by ID |
| PUT | /api/tickets/:id | Update ticket |
| DELETE | /api/tickets/:id | Delete ticket |

## Testing

The backend API was tested using Postman.

Tested operations:
- Create ticket
- Retrieve tickets
- Update ticket
- Delete ticket

## Screenshots

Add screenshots of the application here.

## Author

HelpDesk Pro – MERN Stack Technical Assignment
