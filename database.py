
import sqlite3
from config import DB_PATH


# Establish database connection
def get_connection():
    connection = sqlite3.connect(DB_PATH)
    connection.row_factory = sqlite3.Row
    return connection


# Initialize database
def initialize_database():

    connection = get_connection()

    try:
        cursor = connection.cursor()

        # Create transactions table
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS transactions (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                type TEXT NOT NULL
                    CHECK (type IN ('Income', 'Expense')),
                category TEXT NOT NULL,
                amount INTEGER NOT NULL
                    CHECK (amount > 0),
                description TEXT DEFAULT '',
                date TEXT NOT NULL,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP
            )
        """)

        # Create budgets table
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS budgets (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                month TEXT NOT NULL UNIQUE,
                amount INTEGER NOT NULL
                    CHECK (amount > 0),
                created_at TEXT DEFAULT CURRENT_TIMESTAMP
            )
        """)

        # Save database changes
        connection.commit()

        print("Database initialized successfully!")

    except sqlite3.Error as error:
        connection.rollback()
        print(f"Database error: {error}")
        raise

    finally:
        connection.close()


# Run database initialization
if __name__ == "__main__":
    initialize_database()
