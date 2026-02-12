const router = require("express").Router();
const Alert = require("../models/Alert");

router.post("/", async (req, res) => {
  const alert = await Alert.create(req.body);
  res.json(alert);
});

router.get("/", async (req, res) => {
  res.json(await Alert.find());
});

module.exports = router;
