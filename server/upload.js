const express = require('express');
const multer = require('multer');
const path = require('path');
const router = express.Router();

// Katalog na uploady
const uploadDir = path.join(__dirname, '../uploads');
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const name = Date.now() + '-' + Math.round(Math.random() * 1E9) + ext;
    cb(null, name);
  }
});
const upload = multer({ storage });

// Endpoint uploadu
router.post('/api/upload', upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'Brak pliku' });
  // Zakładamy, że serwujesz katalog uploads statycznie
  const url = `/uploads/${req.file.filename}`;
  res.json({ url });
});

module.exports = router;