const express = require('express');
const React = require('react');
const { renderToString } = require('react-dom/server');
const path = require('path');
const mongoose = require('mongoose');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware dla plików statycznych
app.use('/static', express.static(path.resolve(__dirname, '../dist/client')));
app.use('/assets', express.static(path.resolve(__dirname, '../src/assets')));
// app.use(express.static(path.resolve(__dirname, '../public')));

// Importowanie komponentu App (wymagane po bundlowaniu)
let ServerApp;
try {
  // W trybie produkcyjnym ServerApp będzie dostępny po bundlowaniu
  ServerApp = require('../dist/server').default;
} catch (error) {
  console.log('ServerApp component not built yet. Run npm run build first.');
  ServerApp = () => React.createElement('div', null, 'Please run npm run build first');
}

// Template HTML
const getHTMLTemplate = (reactContent) => {
  // Wczytaj index.html wygenerowany przez HtmlWebpackPlugin
  let template = fs.readFileSync(
    path.resolve(__dirname, '../dist/client/index.html'),
    'utf8'
  );
  // Podmień <div id="root"></div> na <div id="root">${reactContent}</div>
  return template.replace(
    '<div id="root"></div>',
    `<div id="root">${reactContent}</div>`
  );
};

// SSR Route Handler
app.get('*', (req, res) => {
  try {
    const context = {};
    
    const reactContent = renderToString(
      React.createElement(ServerApp, { url: req.url, context })
    );

    // Sprawdź czy wystąpił redirect
    if (context.url) {
      return res.redirect(301, context.url);
    }

    // Sprawdź czy strona nie została znaleziona
    if (context.status === 404) {
      res.status(404);
    }

    const html = getHTMLTemplate(reactContent);
    res.send(html);
    
  } catch (error) {
    console.error('SSR Error:', error);
    res.status(500).send('Server Error');
  }
});

// Uruchomienie serwera
// app.listen(PORT, () => {
//   console.log(`🏍️  Garage Rider SSR Server running on http://localhost:${PORT}`);
// });

// MongoDB connection and backend server
mongoose.connect('mongodb://localhost:27017/garage-blog')
  .then(() => {
    app.listen(PORT, () => {
      console.log('Backend running on http://localhost:3001');
    });
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
  });

const postsRouter = require('./routes/posts');
app.use(express.json());
app.use('/api/posts', postsRouter);

module.exports = app;
