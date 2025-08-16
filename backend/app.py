from flask import Flask, jsonify
from flask_cors import CORS
import random

app = Flask(__name__)
CORS(app)

quotes = [
    "hello i am saurabh",
    "how are you",
    "it is backend and frontend integration test",
    "are you happy!"
]




@app.route("/")
def get_quote():
    return jsonify({"quote": random.choice(quotes)})

if __name__ == "__main__":
    app.run(debug=True)
