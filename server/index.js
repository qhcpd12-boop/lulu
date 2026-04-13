const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const rsvpRouter = require('./routes/rsvp');
const guestbookRouter = require('./routes/guestbook');
const weddingRouter = require('./routes/wedding');

app.use('/api/rsvp', rsvpRouter);
app.use('/api/guestbook', guestbookRouter);
app.use('/api/wedding', weddingRouter);

const PORT = 3001;
app.listen(PORT, () => {
  console.log('서버 실행 중: http://localhost:' + PORT);
});
