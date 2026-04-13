const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/guestbook.json');

router.get('/', (req, res) => {
  const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  res.json(data);
});

router.post('/', (req, res) => {
  const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  const newEntry = { id: Date.now(), ...req.body };
  data.push(newEntry);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  res.json({ success: true, data: newEntry });
});

module.exports = router;
