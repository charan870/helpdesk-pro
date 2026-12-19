# HelpDesk Pro – IT Helpdesk Ticket Management System

## Project Overview

HelpDesk Pro is a MERN stack-based IT Helpdesk Ticket Management System that helps organizations create, manage, track, and resolve IT support tickets.

The application provides a dashboard to monitor support tickets, manage priorities, update ticket statuses, and organize IT support requests.

## Technologies Used

- **MongoDB Atlas** – Database
- **Express.js** – Backend framework
- **React.js** – Frontend framework
- **Node.js** – JavaScript runtime environment
- **Axios** – API communication
- **CSS** – User interface styling
- **Mongoose** – MongoDB object modeling
- **Postman** – API testing
- **CodeZero AI IDE** – AI-assisted code review and development support

## Features

- Create new support tickets.
- View all support tickets.
- Update ticket status.
- Delete support tickets.
- Categorize tickets by Hardware, Software, Network, and Other.
- Set ticket priorities: Low, Medium, and High.
- Track Open, In Progress, and Resolved tickets.
- Dashboard with ticket statistics.
- Form validation for ticket information.
- Backend API error handling.
- Responsive user interface.
- MongoDB database integration.

## Project Structure

```text
helpdesk-pro/
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
├── backend/
│   ├── controllers/
│   │   └── ticketController.js
│   ├── models/
│   │   └── Ticket.js
│   ├── routes/
│   │   └── ticketRoutes.js
│   ├── server.js
│   └── package.json
│
├── screenshots/
├── .gitignore
├── README.md
└── CODE0_USAGE.md
```

**Note:** The backend `.env` file contains private database credentials. It is not included in the public repository.

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/charan870/helpdesk-pro.git
cd helpdesk-pro
```

### 2. Backend Setup

Open a terminal in the project directory:

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder:

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
```

Replace the placeholder with your own MongoDB Atlas connection string.

Start the backend server:

```bash
npm run dev
```

The backend server runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal in the project directory:

```bash
cd frontend
npm install
npm run dev
```

Open the frontend URL displayed in the terminal, usually:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tickets` | Create a ticket |
| GET | `/api/tickets` | Retrieve all tickets |
| GET | `/api/tickets/:id` | Retrieve a ticket by ID |
| PUT | `/api/tickets/:id` | Update a ticket |
| DELETE | `/api/tickets/:id` | Delete a ticket |

## Validation

The Ticket model includes Mongoose validation:

- Ticket title is required and must contain 3–100 characters.
- Ticket description is required and must contain 10–2,000 characters.
- Category must be Hardware, Software, Network, or Other.
- Priority must be Low, Medium, or High.
- Status must be Open, In Progress, or Resolved.

## Testing

The backend APIs were tested using Postman.

The following operations were tested:

- Creating a support ticket.
- Retrieving all tickets.
- Updating ticket status.
- Deleting a ticket.
- Rejecting invalid ticket data.
- Accepting valid ticket data.

Validation testing confirmed that invalid ticket data returns HTTP 400 Bad Request, while valid ticket creation returns HTTP 201 Created.

## Screenshots

### Application Dashboard

![HelpDesk Pro Dashboard](screenshots/Screenshot%202026-12-18%20152950.png)

### Ticket Management Interface

![HelpDesk Pro Ticket Management](screenshots/Screenshot%202026-12-18%20153748.png)

### CodeZero AI Development Evidence

The following screenshots document CodeZero-assisted code reviews, development suggestions, validation improvements, and testing.

1. [CodeZero Screenshot 1](screenshots/Screenshot%202026-12-18%20171341.png)
2. [CodeZero Screenshot 2](screenshots/Screenshot%202026-12-18%20171355.png)
3. [CodeZero Screenshot 3](screenshots/Screenshot%202026-12-18%20171409.png)
4. [CodeZero Screenshot 4](screenshots/Screenshot%202026-12-18%20171839.png)
5. [CodeZero Screenshot 5](screenshots/Screenshot%202026-12-18%20171858.png)
6. [CodeZero Screenshot 6](screenshots/Screenshot%202026-12-18%20171913.png)
7. [CodeZero Screenshot 7](screenshots/Screenshot%202026-12-18%20171930.png)
8. [CodeZero Screenshot 8](screenshots/Screenshot%202026-12-18%20171942.png)
9. [CodeZero Screenshot 9](screenshots/Screenshot%202026-12-18%20172337.png)
10. [CodeZero Screenshot 10](screenshots/Screenshot%202026-12-18%20172352.png)
11. [CodeZero Screenshot 11](screenshots/Screenshot%202026-12-18%20172406.png)
12. [CodeZero Screenshot 12](screenshots/Screenshot%202026-12-18%20172422.png)
13. [CodeZero Screenshot 13](screenshots/Screenshot%202026-12-18%20172435.png)
14. [CodeZero Screenshot 14](screenshots/Screenshot%202026-12-18%20172501.png)
15. [CodeZero Screenshot 15](screenshots/Screenshot%202026-12-18%20172510.png)
16. [CodeZero Screenshot 16](screenshots/Screenshot%202026-12-18%20172754.png)

## CodeZero AI Usage

CodeZero AI IDE was used to review the backend model, backend controllers, and React frontend, and to improve Mongoose schema validation.

The prompts, suggestions, changes, and independent verification activities are documented in [`CODE0_USAGE.md`](CODE0_USAGE.md).

## Author

HelpDesk Pro – MERN Stack Technical Assignment

**GitHub Repository:**  
https://github.com/charan870/helpdesk-pro