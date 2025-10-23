exports.uploadImage = (req, res) => {
  res.json({ url: `/uploads/${req.file.filename}` });
};

exports.listImages = (req, res) => {
  const fs = require('fs');
  const path = require('path');
  const uploadsDir = path.join(__dirname, '../uploads');
  fs.readdir(uploadsDir, (err, files) => {
    if (err) return res.status(500).json({ error: err.message });
    const images = files.filter(f => /\.(jpe?g|png|gif|webp)$/i.test(f));
    res.json(images.map(f => `/uploads/${f}`));
  });
};