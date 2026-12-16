
# Personal Expense Tracker

A full-stack Personal Expense Tracker developed using Core Python, React.js and SQLite. The application helps users manage their income, track daily expenses and monitor their available balance through a modern and responsive dashboard.

## Live Demo

[![Live Demo](https://img.shields.io/badge/Live_Demo-View_Project-success?style=for-the-badge)](https://parth-tathode.github.io/expense_tracker/)

- **Live Website:** https://parth-tathode.github.io/expense_tracker/
- **GitHub Repository:** https://github.com/Parth-Tathode/expense_tracker

## Technology Stack

![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![SQLite](https://img.shields.io/badge/SQLite-07405E?style=for-the-badge&logo=sqlite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)

| Component | Technology |
|-----------|------------|
| Frontend | React.js, JavaScript, HTML, CSS |
| Backend | Core Python |
| HTTP Server | Python built-in http.server |
| Database | SQLite |
| API | REST API |
| Build Tool | Vite |
| Version Control | Git and GitHub |
| Hosting | GitHub Pages |
| CI/CD | GitHub Actions |
| Live Demo Storage | Browser LocalStorage |

## Features

- Add income and expense transactions.
- View complete transaction history.
- Edit existing transactions.
- Delete transactions with confirmation.
- Automatically calculate total income.
- Automatically calculate total expenses.
- Calculate available balance.
- Categorize income and expenses.
- Validate transaction amounts and dates.
- Store transactions permanently in SQLite locally.
- Save live demo transactions using LocalStorage.
- Responsive dark-themed dashboard.
- Automated deployment using GitHub Actions.
- No external Python backend frameworks required.


## Project Screenshots

### 1. Financial Dashboard

Displays total income, total expenses and available balance with automatic calculations.

![Financial Dashboard](screenshots/Dashboard.webp)

### 2. Add Transaction

Allows users to add income and expense transactions with category, amount, date and description.

![Add Transaction](screenshots/Add_Transaction.webp)

### 3. Transaction History

Displays all transaction records with edit and delete functionality.

![Transaction History](screenshots/Transaction_History.webp)


## System Architecture

### Local Full-Stack Application

```text
React Frontend
      |
      v
Vite Proxy
      |
      v
Core Python HTTP Server
      |
      v
REST API
      |
      v
SQLite Database
```

### Public Live Demo

```text
GitHub Repository
      |
      v
GitHub Actions
      |
      v
Vite Production Build
      |
      v
GitHub Pages
      |
      v
React Dashboard
      |
      v
JavaScript Demo API
      |
      v
Browser LocalStorage
```

## Project Structure

```text
expense-tracker/
|
|-- .github/
|   |-- workflows/
|       |-- deploy.yml
|
|-- data/
|   |-- expenses.db
|
|-- frontend/
|   |-- public/
|   |-- src/
|   |   |-- App.jsx
|   |   |-- App.css
|   |   |-- demoApi.js
|   |   |-- main.jsx
|   |-- index.html
|   |-- package.json
|   |-- package-lock.json
|   |-- vite.config.js
|
|-- config.py
|-- database.py
|-- transactions.py
|-- server.py
|-- requirements.txt
|-- .gitignore
|-- README.md
```

The SQLite database is generated locally and is excluded from version control.

## Prerequisites

Before running the application locally, install:

- Python 3
- Node.js compatible with the project's Vite version
- npm
- Git
- Visual Studio Code (optional)

## Installation and Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/Parth-Tathode/expense_tracker.git
cd expense_tracker
```

### Step 2: Create a Python Virtual Environment

```powershell
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

### Step 3: Install Python Dependencies

```powershell
python -m pip install -r requirements.txt
```

The backend uses Python standard library modules and does not require external Python frameworks.

### Step 4: Initialize the Database

```powershell
python database.py
```

The SQLite database stores transaction records locally.

### Step 5: Start the Python Backend

```powershell
python server.py
```

Backend URL:

```text
http://127.0.0.1:8000
```

Keep the backend terminal running.

### Step 6: Start the React Frontend

Open a new terminal in the project root.

```powershell
cd frontend
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173/
```

Open this URL in your browser to access the full-stack application.

## REST API Documentation

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | / | Check backend status |
| GET | /api/transactions | Retrieve all transactions |
| GET | /api/summary | Retrieve financial summary |
| GET | /api/categories | Retrieve transaction categories |
| POST | /api/transactions | Create a transaction |
| PUT | /api/transactions/{id} | Update a transaction |
| DELETE | /api/transactions/{id} | Delete a transaction |

### Sample Transaction Request

```json
{
  "type": "Income",
  "category": "Salary",
  "amount": "10000.00",
  "description": "Monthly salary",
  "date": "2026-12-15"
}
```

### Financial Summary Calculation

```text
Available Balance = Total Income - Total Expenses
```

Example:

```text
Total Income     = Rs. 10,000
Total Expenses   = Rs. 2,500
Available Balance = Rs. 7,500
```

## Database Design

The SQLite database stores the following transaction information:

| Column | Description |
|--------|-------------|
| id | Unique transaction ID |
| type | Income or Expense |
| category | Transaction category |
| amount | Transaction amount in paise |
| description | Optional transaction description |
| date | Transaction date |
| created_at | Record creation timestamp |

Financial amounts are stored as integer paise to avoid floating-point rounding issues in financial calculations.

## Transaction Categories

### Income Categories

- Salary
- Pocket Money
- Scholarship
- Internship Stipend
- Freelancing
- Business Income
- Gifts
- Investment Returns
- Other

### Expense Categories

- Food
- Transportation
- Education
- Rent
- Shopping
- Entertainment
- Healthcare
- Groceries
- Utilities
- Subscriptions
- Other

## Testing and Production Build

Navigate to the frontend directory:

```powershell
cd frontend
```

Check code quality:

```powershell
npm run lint
```

Generate the production build:

```powershell
npm run build
```

Preview the production application:

```powershell
npm run preview
```

Production preview URL:

```text
http://localhost:4173/expense_tracker/
```

## Deployment

The React application is deployed using GitHub Pages and GitHub Actions.

The automated deployment workflow performs the following operations:

1. Checks out the repository.
2. Configures Node.js.
3. Installs frontend dependencies.
4. Runs ESLint validation.
5. Builds the React application.
6. Uploads the production build artifact.
7. Deploys the application to GitHub Pages.

Every push to the main branch automatically triggers the deployment workflow.

## Local Application vs Live Demo

| Feature | Local Application | Live Demo |
|---------|-------------------|-----------|
| Frontend | React.js | React.js |
| Backend | Core Python | JavaScript Demo API |
| Storage | SQLite | LocalStorage |
| REST API | Python HTTP Server | Browser API Simulation |
| Python Server Required | Yes | No |
| Hosting | Localhost | GitHub Pages |
| Public Access | No | Yes |

GitHub Pages supports static website hosting and cannot execute a Python backend.

Therefore, the public live demo uses browser LocalStorage, while the original local application uses Core Python REST APIs and SQLite.

## Limitations

- The live demo stores data in the user's browser.
- Clearing browser storage removes live demo transactions.
- Transactions are not synchronized across devices.
- User authentication is not currently implemented.
- The application is designed for personal use and educational purposes.

## Future Enhancements

- User registration and authentication.
- Monthly expense reports.
- Interactive financial charts.
- Budget planning and alerts.
- CSV and PDF report exports.
- Advanced transaction filtering.
- Cloud database integration.
- Multi-user support.

## Learning Outcomes

Through this project, I gained practical experience in:

- Core Python programming.
- REST API development.
- SQLite database management.
- CRUD operations.
- React frontend development.
- Frontend and backend integration.
- Financial data validation.
- Git version control.
- GitHub repository management.
- CI/CD automation.
- Production builds and website deployment.

## Author

**Parth Tathode**

GitHub: https://github.com/Parth-Tathode

## Acknowledgement

This project was developed as an independent full-stack portfolio project to demonstrate practical knowledge of Python, React, database management, REST APIs and automated website deployment.

---

If you find this project useful, consider giving the repository a star.
