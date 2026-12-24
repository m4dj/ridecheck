import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const indexFile = path.join(__dirname, 'index.html');

const app = express();
const port = Number(process.env.PORT) || 3000;
const host = '0.0.0.0';

app.get(['/', '/index.html'], (_req, res) => {
  res.sendFile(indexFile);
});

app.use((_req, res) => {
  res.sendFile(indexFile);
});

app.listen(port, host, () => {
  console.log(`RideCheck server running on http://${host}:${port}`);
});
