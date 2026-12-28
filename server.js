const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;
const root = __dirname;

app.disable("x-powered-by");
app.use(express.static(root, { extensions: ["html"] }));
app.get("/health", (_req, res) => res.json({ status: "ok", site: "AhmadOx Store" }));
app.get("*", (req, res) => {
  if (req.path.startsWith("/api/")) return res.status(404).json({ error: "Not found" });
  res.sendFile(path.join(root, "index.html"));
});
app.listen(PORT, () => console.log(`AhmadOx Store running at http://localhost:${PORT}`));
