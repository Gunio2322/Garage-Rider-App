// Middleware do serwowania plików Markdown jako statyczne pliki
const express = require('express');
const path = require('path');
const fs = require('fs');

const blogPostsRouter = express.Router();

// Serwuj pliki Markdown z katalogu blog/posts
blogPostsRouter.get('/:slug.md', (req, res) => {
  const { slug } = req.params;
  const filePath = path.join(__dirname, '../src/blog/posts', `${slug}.md`);
  
  // Sprawdź czy plik istnieje
  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: 'Post nie został znaleziony' });
  }

  try {
    const content = fs.readFileSync(filePath, 'utf8');
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.send(content);
  } catch (error) {
    console.error(`Błąd odczytu pliku ${slug}.md:`, error);
    res.status(500).json({ error: 'Błąd serwera' });
  }
});

// Lista dostępnych postów
blogPostsRouter.get('/', (req, res) => {
  const postsDir = path.join(__dirname, '../src/blog/posts');
  
  try {
    const files = fs.readdirSync(postsDir)
      .filter(file => file.endsWith('.md'))
      .map(file => file.replace('.md', ''));
    
    res.json({ posts: files });
  } catch (error) {
    console.error('Błąd odczytu katalogu postów:', error);
    res.status(500).json({ error: 'Błąd serwera' });
  }
});

module.exports = blogPostsRouter;