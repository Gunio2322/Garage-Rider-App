const express = require('express');
const React = require('react');
const { renderToString } = require('react-dom/server');
const path = require('path');
const fs = require('fs');
const blogRouter = require('./blogRouter');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware dla plików statycznych
app.use('/static', express.static(path.resolve(__dirname, '../dist/client')));
app.use('/assets', express.static(path.resolve(__dirname, '../src/assets')));
app.use(express.static(path.resolve(__dirname, '../public')));

// Router dla postów bloga
app.use('/blog/posts', blogRouter);

// Funkcja do odczytania nazw bundli z katalogu dist/client
const getBundleFiles = () => {
  try {
    const clientDir = path.resolve(__dirname, '../dist/client');
    const files = fs.readdirSync(clientDir);
    
    const jsFiles = files.filter(file => file.endsWith('.js') && file.startsWith('bundle.'));
    const cssFiles = files.filter(file => file.endsWith('.css') && file.startsWith('styles.'));
    
    return {
      js: jsFiles,
      css: cssFiles
    };
  } catch (error) {
    console.error('Błąd odczytu bundli:', error);
    return { js: [], css: [] };
  }
};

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
  const bundles = getBundleFiles();
  
  const jsScripts = bundles.js.map(file => 
    `<script src="/static/${file}"></script>`
  ).join('\n    ');
  
  const cssLinks = bundles.css.map(file => 
    `<link rel="stylesheet" href="/static/${file}">`
  ).join('\n    ');

  return `
<!DOCTYPE html>
<html lang="pl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Garage Rider - American Dream Custom Motorcycles</title>
    
    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Roboto+Slab:wght@300;400;500;700&family=Oswald:wght@300;400;500;600&display=swap" rel="stylesheet">
    
    <!-- CSS -->
    <link rel="stylesheet" href="/assets/css/style.css">
    ${cssLinks}
    
    <!-- External Libraries -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="https://unpkg.com/aos@2.3.1/dist/aos.css">
    
    <!-- Meta Tags -->
    <meta name="description" content="Garage Rider - Pasja do amerykańskich motocykli. Custom builds, restauracje i vintage classics w stylu lat 50.">
    <meta name="keywords" content="motocykle, harley davidson, custom, americana, vintage, garage, custom build">
    
    <!-- Open Graph -->
    <meta property="og:title" content="Garage Rider - American Dream Custom Motorcycles">
    <meta property="og:description" content="Pasja do amerykańskich motocykli. Custom builds, restauracje i vintage classics.">
    <meta property="og:type" content="website">
    
    <!-- Favicon -->
    <link rel="icon" type="image/x-icon" href="/assets/images/favicon.ico">
</head>
<body>
    <div id="root">${reactContent}</div>
    
    <!-- External Scripts -->
    <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
    
    <!-- App Bundle -->
    ${jsScripts}
</body>
</html>
`;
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
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🏍️  Garage Rider SSR Server running on:`);
  console.log(`   Local:   http://localhost:${PORT}`);
  console.log(`   Network: http://192.168.8.101:${PORT}`);
  console.log(`   Mobile:  http://192.168.8.101:${PORT}`);
});

module.exports = app;
