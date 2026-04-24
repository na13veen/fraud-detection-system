from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json
    return jsonify({"fraud": False})

if __name__ == "__main__":
    app.run(port=8000)
