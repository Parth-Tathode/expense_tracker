
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.parse import urlparse
import json

from database import initialize_database
from transactions import (
    get_transactions,
    add_transaction,
    update_transaction,
    delete_transaction,
    get_summary
)

from config import INCOME_CATEGORIES, EXPENSE_CATEGORIES


class Handler(BaseHTTPRequestHandler):

    # Send JSON response
    def send_json(self, data, status=200):
        response = json.dumps(data).encode("utf-8")

        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(response)))
        self.end_headers()

        self.wfile.write(response)

    # Read incoming JSON data
    def read_json(self):
        length = int(self.headers.get("Content-Length", 0))

        if not 0 < length <= 100000:
            raise ValueError("Invalid request size")

        data = self.rfile.read(length)
        body = json.loads(data.decode("utf-8"))

        if not isinstance(body, dict):
            raise ValueError("Expected a JSON object")

        return body



    # GET request
    def do_GET(self):
        path = urlparse(self.path).path.rstrip("/")

        if path == "":
            self.send_json({
                "message": "Expense Tracker API is running"
            })

        elif path == "/api/transactions":
            self.send_json(get_transactions())

        elif path == "/api/summary":
            self.send_json(get_summary())

        elif path == "/api/categories":
            self.send_json({
                "income": INCOME_CATEGORIES,
                "expense": EXPENSE_CATEGORIES
            })

        else:
            self.send_json({
                "error": "Page not found"
            }, 404)



    # POST request - Add transaction
    def do_POST(self):
        path = urlparse(self.path).path.rstrip("/")

        if path == "/api/transactions":
            try:
                data = self.read_json()

                transaction_id = add_transaction(
                    data["type"],
                    data["category"],
                    data["amount"],
                    data.get("description", ""),
                    data["date"]
                )

                self.send_json({
                    "message": "Transaction added successfully",
                    "id": transaction_id
                }, 201)

            except (ValueError, KeyError) as error:
                self.send_json({
                    "error": str(error)
                }, 400)

        else:
            self.send_json({
                "error": "Page not found"
            }, 404)

    # PUT request - Update transaction
    def do_PUT(self):
        path = urlparse(self.path).path.rstrip("/")

        if path.startswith("/api/transactions/"):
            try:
                transaction_id = int(path.split("/")[-1])
                data = self.read_json()

                updated = update_transaction(
                    transaction_id,
                    data["type"],
                    data["category"],
                    data["amount"],
                    data.get("description", ""),
                    data["date"]
                )

                if updated:
                    self.send_json({
                        "message": "Transaction updated successfully"
                    })

                else:
                    self.send_json({
                        "error": "Transaction not found"
                    }, 404)

            except (ValueError, KeyError) as error:
                self.send_json({
                    "error": str(error)
                }, 400)

        else:
            self.send_json({
                "error": "Page not found"
            }, 404)

    # DELETE request - Delete transaction
    def do_DELETE(self):
        path = urlparse(self.path).path.rstrip("/")

        if path.startswith("/api/transactions/"):
            try:
                transaction_id = int(path.split("/")[-1])

                deleted = delete_transaction(transaction_id)

                if deleted:
                    self.send_json({
                        "message": "Transaction deleted successfully"
                    })

                else:
                    self.send_json({
                        "error": "Transaction not found"
                    }, 404)

            except ValueError:
                self.send_json({
                    "error": "Invalid transaction ID"
                }, 400)

        else:
            self.send_json({
                "error": "Page not found"
            }, 404)


# Start server
if __name__ == "__main__":

    initialize_database()

    server = HTTPServer(("127.0.0.1", 8000), Handler)

    print("Server running at http://127.0.0.1:8000")

    try:
        server.serve_forever()

    except KeyboardInterrupt:
        print("\nServer stopped.")

    finally:
        server.server_close()
