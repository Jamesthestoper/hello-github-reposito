
const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    name: "Balagbag Hosting API",
    status: "online",
    version: "1.0.0"
  });
});

app.get("/api/servers", (req, res) => {
  res.json({
    servers: [],
    message: "Balagbag Hosting API is working!"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Balagbag API running on port ${PORT}`);
});
