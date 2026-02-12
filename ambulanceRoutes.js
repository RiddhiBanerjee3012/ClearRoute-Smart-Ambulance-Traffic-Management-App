const router = require("express").Router();
const Ambulance = require("../models/Ambulance");
const axios = require("axios");

router.post("/start", async (req, res) => {
  const ambulance = await Ambulance.create(req.body);
  res.json(ambulance);
});

router.get("/", async (req, res) => {
  res.json(await Ambulance.find());
});

router.post("/predict-route", async (req, res) => {
  const response = await axios.post(process.env.ML_API + "/predict", req.body);
  res.json(response.data);
});

module.exports = router;
