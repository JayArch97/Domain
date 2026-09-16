/*
server.js
*/

import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// React Router framework mode outputs the SPA build to build/client.
const distPath = path.join(__dirname, "build", "client");

app.use(express.static(distPath));

// React Router fallback
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(distPath, "index.html"));
});

const port = process.env.PORT || 8080;

app.listen(port, "0.0.0.0", () => {
  console.log(`Server is listening on port ${port}`);
});
