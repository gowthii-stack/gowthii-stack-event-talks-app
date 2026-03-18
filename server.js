const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint to get the talks data
app.get('/api/talks', (req, res) => {
  const talksDataPath = path.join(__dirname, 'data', 'talks.json');
  fs.readFile(talksDataPath, 'utf8', (err, data) => {
    if (err) {
      console.error('Error reading talks.json:', err);
      return res.status(500).json({ error: 'Failed to read talks data' });
    }
    try {
      const talks = JSON.parse(data);
      res.json(talks);
    } catch (parseErr) {
      console.error('Error parsing talks.json:', parseErr);
      res.status(500).json({ error: 'Failed to parse talks data' });
    }
  });
});

// For any other route, serve index.html (SPA support)
app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
