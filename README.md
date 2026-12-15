# Personal Expense Tracker

A full-stack Personal Expense Tracker developed using Core Python, React and SQLite. The application helps users manage their income, track daily expenses and monitor their available balance through a responsive dark-themed dashboard.

## Features

- Add income and expense transactions
- View transaction history
- Edit existing transactions
- Delete transactions with confirmation
- Automatic income and expense calculations
- Available balance calculation
- Category-based transactions
- Persistent SQLite database storage
- Transaction input validation
- Responsive dark-themed user interface
- REST API using Python's built-in HTTP server

## Technology Stack

| Technology | Purpose |
|---|---|
| Core Python | Backend development |
| http.server | REST API server |
| SQLite | Database management |
| React | Frontend development |
| JavaScript | Frontend functionality |
| CSS | User interface styling |
| Vite | Frontend development and build tool |
| Git | Version control |

No external Python frameworks or runtime packages are required.

## System Architecture

React Frontend → REST API → Core Python Backend → SQLite Database

The React frontend communicates with the Python backend using HTTP requests and the JavaScript Fetch API. The backend validates requests, performs database operations and returns JSON responses.

## Project Structure

- expense-tracker/
  - config.py — Application configuration
  - database.py — Database initialization
  - transactions.py — CRUD operations and validation
  - server.py — HTTP server and REST API
  - requirements.txt — Python dependency information
  - data/ — Local SQLite database
  - frontend/ — React frontend application
    - src/App.jsx — Main application component
    - src/App.css — Dashboard styling
    - src/index.css — Global styling
    - src/main.jsx — React entry point
    - vite.config.js — Vite and API proxy configuration
    - package.json — Frontend dependencies
  - .gitignore
  - README.md

## Installation and Setup

### Prerequisites

- Python 3.10 or later
- Node.js compatible with the project's Vite version
- npm
- Git

### 1. Create a Python Virtual Environment

From the project root, execute:

```powershell
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

### 2. Initialize the Database

```powershell
python database.py
```

### 3. Start the Backend Server

```powershell
python server.py
```

Backend URL: http://127.0.0.1:8000

### 4. Install Frontend Dependencies

Open a separate terminal:

```powershell
cd frontend
npm install
```

### 5. Start the React Application

```powershell
npm run dev
```

Frontend URL: http://localhost:5173

Keep both the backend and frontend servers running while using the application.

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/transactions | Retrieve all transactions |
| POST | /api/transactions | Add a transaction |
| PUT | /api/transactions/:id | Update a transaction |
| DELETE | /api/transactions/:id | Delete a transaction |
| GET | /api/summary | Retrieve financial summary |
| GET | /api/categories | Retrieve transaction categories |

## Database Design

The application uses SQLite for persistent storage.

Transaction records contain:

- Transaction ID
- Transaction type
- Category
- Amount
- Description
- Transaction date
- Creation timestamp

Monetary amounts are stored as integer paise to avoid floating-point rounding errors.

The available balance is calculated by subtracting total expenses from total income.

## Testing and Build

Run frontend code validation:

```powershell
cd frontend
npm run lint
```

Generate the frontend production build:

```powershell
npm run build
```

## Future Enhancements

- Monthly budget management
- Category-wise expense analytics
- Interactive financial charts
- CSV export functionality
- Transaction search and filtering
- User authentication

## Limitations

This project is designed for local development and educational purposes. Python's built-in HTTP server is not intended for production deployment.

## Author

**Parth Tathode**

Developed as a full-stack Python and React portfolio project to demonstrate backend development, REST API implementation, database management and frontend integration.