
from datetime import date
from decimal import Decimal, InvalidOperation
from contextlib import closing

from database import get_connection
from config import INCOME_CATEGORIES, EXPENSE_CATEGORIES


# Validate transaction details
def validate_transaction(transaction_type, category, amount, transaction_date):

    # Validate transaction type
    if transaction_type not in ["Income", "Expense"]:
        raise ValueError("Invalid transaction type.")

    # Validate category
    if transaction_type == "Income":
        valid_categories = INCOME_CATEGORIES
    else:
        valid_categories = EXPENSE_CATEGORIES

    if category not in valid_categories:
        raise ValueError("Invalid transaction category.")

    # Validate amount
    try:
        amount = Decimal(str(amount))
    except (InvalidOperation, ValueError):
        raise ValueError("Amount must be a valid number.")

    if not amount.is_finite() or amount <= 0:
        raise ValueError("Amount must be greater than zero.")

    # Convert rupees into paise
    amount_in_paise = amount * 100

    if amount_in_paise != amount_in_paise.to_integral_value():
        raise ValueError("Use a maximum of two decimal places.")

    # Validate date
    try:
        transaction_date = date.fromisoformat(str(transaction_date))
    except ValueError:
        raise ValueError("Invalid date. Use YYYY-MM-DD format.")

    return int(amount_in_paise), transaction_date.isoformat()


# Add a new transaction
def add_transaction(
    transaction_type,
    category,
    amount,
    description,
    transaction_date
):

    amount_in_paise, transaction_date = validate_transaction(
        transaction_type,
        category,
        amount,
        transaction_date
    )

    with closing(get_connection()) as connection:

        with connection:
            cursor = connection.cursor()

            cursor.execute("""
                INSERT INTO transactions
                (type, category, amount, description, date)
                VALUES (?, ?, ?, ?, ?)
            """, (
                transaction_type,
                category,
                amount_in_paise,
                description,
                transaction_date
            ))

            transaction_id = cursor.lastrowid

    return transaction_id

# Retrive all transactions
def get_transactions():
    with closing(get_connection()) as connection:

        cursor = connection.cursor()

        cursor.execute("""
            SELECT * FROM transactions
            ORDER BY date DESC, id DESC
        """)

        rows = cursor.fetchall()

    return [dict(row) for row in rows]

# Update an existing transaction
def update_transaction(
    transaction_id,
    transaction_type,
    category,
    amount,
    description,
    transaction_date
):

    amount_in_paise, transaction_date = validate_transaction(
        transaction_type,
        category,
        amount,
        transaction_date    
    )

    with closing(get_connection()) as connection:

        with connection:
            cursor = connection.cursor()

            cursor.execute("""
            UPDATE transactions
            SET type = ?,
                category = ?,
                amount = ?,
                description = ?,
                date = ?
            WHERE id = ?
            """, (
                transaction_type,
                category,
                amount_in_paise,
                description,
                transaction_date,
                transaction_id
            ))

            return cursor.rowcount > 0

# Delete a transaction
def delete_transaction(transaction_id):

    with closing(get_connection()) as connection:

        with connection:
            cursor = connection.cursor()

            cursor.execute("""
                DELETE FROM transactions
                WHERE ID = ?
                """, (transaction_id,))
            return cursor.rowcount > 0


def get_summary():
    transactions = get_transactions()

    total_income = 0
    total_expenses = 0

    for transaction in transactions:

        if transaction["type"] == "Income":
            total_income += transaction["amount"]

        elif transaction["type"] == "Expense":
            total_expenses += transaction["amount"]

    balance = total_income - total_expenses

    return {
        "total_income": total_income,
        "total_expenses": total_expenses,
        "balance": balance
    }
