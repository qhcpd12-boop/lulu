const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/transport.json');

router.get('/', (req, res) => {
  const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  res.json(data);
});

router.put('/', (req, res) => {
  fs.writeFileSync(filePath, JSON.stringify(req.body, null, 2));
  res.json({ success: true, data: req.body });
});

module.exports = router;
