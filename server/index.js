const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const rsvpRouter = require('./routes/rsvp');
const guestbookRouter = require('./routes/guestbook');
const weddingRouter = require('./routes/wedding');
const transportRouter = require('./routes/transport');
const accountRouter = require('./routes/account');

app.use('/api/rsvp', rsvpRouter);
app.use('/api/guestbook', guestbookRouter);
app.use('/api/wedding', weddingRouter);
app.use('/api/transport', transportRouter);
app.use('/api/account', accountRouter);

app.get('/api/dday', (req, res) => {
  const weddingDate = new Date('2026-05-01');
  const today = new Date();
  const diff = Math.ceil((weddingDate - today) / (1000 * 60 * 60 * 24));
  res.json({ dday: diff, message: diff > 0 ? 'D-' + diff : diff === 0 ? 'D-Day!' : 'D+' + Math.abs(diff) });
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log('서버 실행 중: http://localhost:' + PORT);
});
