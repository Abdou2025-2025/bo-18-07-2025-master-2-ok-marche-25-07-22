const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');
const app = express();
const PORT = 3001;

const SPORTMONKS_API_KEY = process.env.SPORTMONKS_API_KEY || 'VOTRE_CLE_API_SPORTMONKS';

app.use(cors());

app.get('/api/sportmonks/:playerId/:type', async (req, res) => {
  const { playerId, type } = req.params;
  let endpoint = '';
  if (type === 'media') {
    endpoint = `https://api.sportmonks.com/v3/football/players/${playerId}/probabilities`;
  } else if (type === 'bookmaker') {
    endpoint = `https://api.sportmonks.com/v3/football/players/${playerId}/odds`;
  } else {
    endpoint = `https://api.sportmonks.com/v3/football/players/${playerId}`;
  }
  try {
    const response = await fetch(endpoint, {
      headers: { 'Authorization': `Bearer ${SPORTMONKS_API_KEY}` }
    });
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => console.log(`SportMonks proxy running on http://localhost:${PORT}`)); 