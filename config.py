
from pathlib import Path

# Application settings
PROJECT_NAME = "Personal Expense Tracker"
CURRENCY = "₹"

# Database configuration
BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
DB_PATH = DATA_DIR / "expenses.db"

# Create data directory if it does not exist
DATA_DIR.mkdir(parents=True, exist_ok=True)

# Income categories
INCOME_CATEGORIES = [
    "Salary",
    "Pocket Money",
    "Scholarship",
    "Internship Stipend",
    "Freelancing",
    "Business Income",
    "Gifts",
    "Investment Returns",
    "Other"
]

# Expense categories
EXPENSE_CATEGORIES = [
    "Food",
    "Transportation",
    "Education",
    "Rent",
    "Shopping",
    "Entertainment",
    "Healthcare",
    "Groceries",
    "Utilities",
    "Subscriptions",
    "Other"
]

# Budget warning threshold
BUDGET_WARNING_THRESHOLD = 0.80
