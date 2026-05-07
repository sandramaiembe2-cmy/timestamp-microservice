const express = require('express');
const app = express();
const cors = require('cors');

app.use(cors({ optionsSuccessStatus: 200 }));
app.use(express.static('public'));

app.get('/api/:date?', (req, res) => {
  const { date } = req.params;

  // Sem parâmetro → retorna hora atual
  if (!date) {
    const now = new Date();
    return res.json({ unix: now.getTime(), utc: now.toUTCString() });
  }

  // Número puro → Unix timestamp em ms
  let parsed;
  if (/^\d+$/.test(date)) {
    parsed = new Date(parseInt(date));
  } else {
    parsed = new Date(date);
  }

  // Data inválida
  if (isNaN(parsed.getTime())) {
    return res.json({ error: 'Invalid Date' });
  }

  res.json({ unix: parsed.getTime(), utc: parsed.toUTCString() });
});

const listener = app.listen(process.env.PORT || 3000, () => {
  console.log('App a correr na porta ' + listener.address().port);
});