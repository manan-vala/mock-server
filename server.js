const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());            // allow calls from your frontend
app.use(express.json());    // parse incoming JSON (we'll ignore it)

const DATA_FILE = path.join(__dirname, 'response.json');

// Accept GET and POST (frontend can POST its JSON but we ignore it)
function sendMockFile(res) {
  fs.readFile(DATA_FILE, 'utf8', (err, data) => {
    if (err) {
      console.error('Failed to read mock file:', err);
      return res.status(500).json({ error: 'mock file read error' });
    }
    try {
      const json = JSON.parse(data);
      return res.json(json);
    } catch (parseErr) {
      console.error('Invalid JSON in response.json:', parseErr);
      return res.status(500).json({ error: 'invalid mock JSON' });
    }
  });
}

app.get('/api/data', (req, res) => {
  console.log('GET /api/data — ignoring any query/body');
  sendMockFile(res);
});

app.post('/api/data', (req, res) => {
  console.log('POST /api/data — received body (ignored):', req.body);
  sendMockFile(res);
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`Mock server listening on http://localhost:${PORT}`));
