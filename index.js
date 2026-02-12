require("dotenv").config();
const express = require("express");
const cors = require("cors");
const http = require("http");
const mongoose = require("mongoose");
const initSocket = require("./socket");

const app = express();
const server = http.createServer(app);

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI);

initSocket(server);

app.use("/api/ambulance", require("./routes/ambulanceRoutes"));
app.use("/api/alerts", require("./routes/alertRoutes"));

server.listen(process.env.PORT, () =>
  console.log("Server running on port " + process.env.PORT)
);
