const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend Running 🚀");
});

app.post("/check-fraud", async (req, res) => {
  try {
    const response = await axios.post("http://localhost:8000/predict", req.body);
    res.json(response.data);
  } catch (err) {
    res.status(500).send("ML API error");
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));
