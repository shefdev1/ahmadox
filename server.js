
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Serve CSS, JavaScript, images and videos
app.use(express.static(__dirname));

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    site: "AhmadOx Store"
  });
});

// Serve the homepage
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Start server locally
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`AhmadOx Store running on port ${PORT}`);
  });
}

module.exports = app;
