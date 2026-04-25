# FreelanceHub — Full Stack Web App

A freelance services platform where users can browse, save, and hire freelancers. Built with vanilla HTML/CSS/JS on the frontend and Node.js + Express.js on the backend.

---

## Features

- Browse freelance services (fetched from backend API)
- Search by title
- Filter by category (Design, Development, Marketing)
- Sort by price or rating
- View detailed info in a modal popup
- Save and Hire services with button click
- Drag and Drop cards to save or hire
- Dashboard shows your saved and hired services
- Toast notifications instead of annoying alerts
- Fully responsive (mobile friendly)

---

## Project Structure

```
FreelanceHub/
├── client/
│   ├── index.html          (Home page)
│   ├── services.html       (Browse services)
│   ├── dashboard.html      (User dashboard)
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── main.js         (shared API helper)
│       ├── services.js     (services page logic)
│       └── dashboard.js    (dashboard page logic)
├── server/
│   ├── server.js           (main Express server)
│   ├── routes/
│   │   └── servicesRoutes.js
│   ├── controllers/
│   │   └── serviceController.js
│   └── data/
│       └── services.json
├── package.json
└── README.md
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/services | Get all services |
| GET | /api/services/:id | Get one service by ID |
| POST | /api/services | Add a new service (bonus) |
| POST | /api/save | Save a service |
| POST | /api/hire | Hire a service |
| GET | /api/saved | Get all saved services |
| GET | /api/hired | Get all hired services |

---

## Setup Instructions

### Requirements
- Node.js installed (download from https://nodejs.org)

### Steps

1. Clone or download the project
2. Open terminal in the project folder
3. Run: `npm install`
4. Run: `npm start`
5. Open browser and go to: `http://localhost:3000`

---

## Tech Stack

- **Frontend**: HTML, CSS, JavaScript (vanilla)
- **Backend**: Node.js, Express.js
- **Data**: JSON file (in-memory storage)
- **Styling**: CSS Grid, Flexbox, CSS Variables