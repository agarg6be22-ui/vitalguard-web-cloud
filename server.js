const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());

const BLYNK_TOKEN = "bw0IFsMZQMpgbTpiON7hl8ndJsBMIGQO";

// Serve frontend
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

// 🔴 READ FROM BLYNK (PLAIN TEXT – CORRECT WAY)
app.get("/read/:pin", async (req, res) => {
  try {
    const pin = req.params.pin; // V0, V1, etc

    const url = `https://blynk.cloud/external/api/get?token=${BLYNK_TOKEN}&${pin}`;
    const response = await axios.get(url);

    // IMPORTANT: send plain text, NOT JSON
    res.send(String(response.data));

  } catch (err) {
    res.send("OFFLINE");
  }
});

// WRITE TO BLYNK (RELAYS)
app.get("/write/:pin/:value", async (req, res) => {
  try {
    const pin = req.params.pin;
    const value = req.params.value;

    const url = `https://blynk.cloud/external/api/update?token=${BLYNK_TOKEN}&${pin}=${value}`;
    await axios.get(url);

    res.send("OK");
  } catch {
    res.send("ERROR");
  }
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});

