const fs = require('fs');
const path = require('path');

function getBundleScripts() {
  const clientDir = path.resolve(__dirname, '../../dist/client');
  const files = fs.readdirSync(clientDir);
  return files
    .filter(f => f.endsWith('.js'))
    .map(f => `<script src="/static/${f}"></script>`)
    .join('\n');
}

const getHTMLTemplate = (reactContent) => `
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
    <!-- External Libraries -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="https://unpkg.com/aos@2.3.4/dist/aos.css">
    <link rel="icon" href="/favicon.ico">
    <!-- Meta Tags -->
    <meta name="description" content="Garage Rider - Pasja do amerykańskich motocykli. Custom builds, restauracje i vintage classics w stylu lat 50.">
    <meta name="keywords" content="motocykle, harley davidson, custom, americana, vintage, garage, custom build">
    <!-- Open Graph -->
    <meta property="og:title" content="Garage Rider - American Dream Custom Motorcycles">
    <meta property="og:description" content="Pasja do amerykańskich motocykli. Custom builds, restauracje i vintage classics.">
    <meta property="og:type" content="website">
</head>
<body>
    <img src="/assets/images/logo.png" alt="logo">
    <div id="root">${reactContent}</div>
    <!-- External Scripts -->
    <script src="https://unpkg.com/aos@2.3.4/dist/aos.js"></script>
    ${getBundleScripts()}
</body>
</html>
`;

module.exports = getHTMLTemplate;