const express = require("express");
const app = express();

app.use(express.json());

const VERIFY_TOKEN = "my_whatsapp_verify_2026";

// Verify webhook
app.get("/webhook", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    console.log("Webhook verified");
    return res.status(200).send(challenge);
  } else {
    return res.sendStatus(403);
  }
});

// Receive WhatsApp messages
app.post("/webhook", (req, res) => {
  const body = req.body;

  console.log("Webhook payload:");
  console.log(JSON.stringify(body, null, 2));

  if (body.object === "whatsapp_business_account") {
    const message =
      body.entry?.[0]?.changes?.[0]?.value?.messages?.[0]?.text?.body;

    if (message) {
      console.log("Incoming message:", message);
    }
  }

  res.sendStatus(200);
});

app.get("/", (req, res) => {
  res.send("WhatsApp webhook running");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
