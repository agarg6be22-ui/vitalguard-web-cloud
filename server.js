const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(cors());

// 🔴 BLYNK DEVICE AUTH TOKEN
const BLYNK_TOKEN = "bw0IFsMZQMpgbTpiON7hl8ndJsBMIGQO";
const BLYNK_URL = "https://blynk.cloud/external/api";

// Serve frontend files
app.use(express.static(__dirname));

// READ data from Blynk
app.get('/read/:pin', async (req, res) => {
    try {
        const pin = req.params.pin;
        const r = await axios.get(
            `${BLYNK_URL}/get?token=${BLYNK_TOKEN}&${pin}`
        );
        res.json({ value: r.data[0] });
    } catch {
        res.json({ value: "OFFLINE" });
    }
});

// WRITE data to Blynk
app.get('/write/:pin/:value', async (req, res) => {
    try {
        const { pin, value } = req.params;
        await axios.get(
            `${BLYNK_URL}/update?token=${BLYNK_TOKEN}&${pin}=${value}`
        );
        res.send("OK");
    } catch {
        res.send("ERROR");
    }
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});

