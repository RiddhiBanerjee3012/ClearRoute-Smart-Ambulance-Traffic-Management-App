from flask import Flask, request, jsonify # type: ignore
from traffic_predictor import TrafficPredictor

app = Flask(__name__)
model = TrafficPredictor()

@app.route("/predict", methods=["POST"])
def predict():
    d = request.json

    congestion = model.predict(d["hour"], d["vehicles"], d["weather"])

    route = "FASTEST"
    if congestion > 60:
        route = "EMERGENCY LANE"
    elif congestion > 30:
        route = "ALTERNATIVE"

    return jsonify({
        "congestion": congestion,
        "route": route
    })

if __name__ == "__main__":
    app.run(port=8000)
