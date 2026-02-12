import numpy as np
from sklearn.linear_model import LinearRegression

class TrafficPredictor:
    def __init__(self):
        self.model = LinearRegression()
        self.train()

    def train(self):
        X = []
        y = []

        for _ in range(500):
            hour = np.random.randint(0, 24)
            vehicles = np.random.randint(10, 200)
            weather = np.random.randint(0, 3)

            congestion = vehicles*0.4 + weather*15 + hour*0.5
            X.append([hour, vehicles, weather])
            y.append(congestion)

        self.model.fit(X, y)

    def predict(self, hour, vehicles, weather):
        value = self.model.predict([[hour, vehicles, weather]])[0]
        return round(min(100, max(0, value)), 2)
