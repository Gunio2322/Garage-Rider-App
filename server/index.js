const express = require('express');
const React = require('react');
const { renderToString } = require('react-dom/server');
const path = require('path');
const mongoose = require('mongoose');
const fs = require('fs');
const blogRoutes = require('./routes/blogRoutes');
const getHTMLTemplate = require('./views/getHTMLTemplate');
const uploadRouter = require('./upload');
const multer = require('multer');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware dla plików statycznych
app.use('/static', express.static(path.resolve(__dirname, '../dist/client')));
app.use('/assets', express.static(path.resolve(__dirname, '../src/assets')));
app.use(express.static(path.resolve(__dirname, '../public')));

// Serwowanie plików z katalogu uploads
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Middleware do parsowania JSON
app.use(express.json());

// API bloga
app.use('/api/blog', blogRoutes);

// Routing uploadu
app.use(uploadRouter);

// Konfiguracja Multer do obsługi przesyłania plików
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname)); // Dodajemy timestamp do unikalności
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 4 * 1024 * 1024 } // 2 MB
});

// Importowanie komponentu App (SSR)
let ServerApp;
try {
  ServerApp = require('../dist/server').default;
} catch (error) {
  console.log('ServerApp component not built yet. Run npm run build first.');
  ServerApp = () => React.createElement('div', null, 'Please run npm run build first');
}

// SSR Middleware
app.use((req, res) => {
  try {
    const context = {};
    const reactContent = renderToString(
      React.createElement(ServerApp, { url: req.url, context })
    );
    if (context.url) return res.redirect(301, context.url);
    if (context.status === 404) res.status(404);
    const html = getHTMLTemplate(reactContent);
    res.send(html);
  } catch (error) {
    console.error('SSR Error:', error);
    res.status(500).send('Server Error');
  }
});

// Połącz z MongoDB
mongoose.connect('mongodb://localhost:27017/garage-blog', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Uruchom serwer
app.listen(PORT, () => {
  console.log(`🏍️  Garage Rider SSR Server running on http://localhost:${PORT}`);
});

module.exports = app;
