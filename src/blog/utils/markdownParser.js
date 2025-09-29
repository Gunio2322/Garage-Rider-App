// Kompatybilność Node.js/Browser
let marked, DOMPurify;

// Synchroniczna inicjalizacja dla Node.js
if (typeof window === 'undefined') {
  try {
    const markedModule = require('marked');
    marked = markedModule.marked;
  } catch (error) {
    console.warn('Marked not available in Node.js:', error);
  }
} else {
  // Asynchroniczna inicjalizacja dla przeglądarki
  Promise.all([
    import('marked'),
    import('dompurify')
  ]).then(([markedModule, dompurifyModule]) => {
    marked = markedModule.marked;
    DOMPurify = dompurifyModule.default;
  }).catch(error => {
    console.error('Błąd ładowania bibliotek:', error);
  });
}

// Funkcja inicjalizacji marked
const initializeMarked = () => {
  if (!marked) return null;
  
  // Konfiguracja marked dla bezpieczeństwa i funkcjonalności
  marked.setOptions({
    breaks: true,
    gfm: true, // GitHub Flavored Markdown
    headerIds: true,
    mangle: false
  });

  // Custom renderer dla lepszej kontroli nad HTML
  const renderer = new marked.Renderer();
  return renderer;
};

// Lazy initialization
let renderer = null;

// Funkcja do konfiguracji renderera
const setupRenderer = (renderer) => {
  // Custom rendering dla obrazków z lazy loading
  renderer.image = (href, title, text) => {
    const titleAttr = title ? ` title="${title}"` : '';
    return `<img src="${href}" alt="${text}"${titleAttr} class="blog-content-image" loading="lazy" />`;
  };

  // Custom rendering dla linków (bezpieczne otwarcie)
  renderer.link = (href, title, text) => {
    const titleAttr = title ? ` title="${title}"` : '';
    const isExternal = href.startsWith('http') && (typeof window === 'undefined' || !href.includes(window.location.hostname));
    const target = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `<a href="${href}"${titleAttr}${target}>${text}</a>`;
  };

  // Custom rendering dla cytatów
  renderer.blockquote = (quote) => {
    return `<blockquote class="blog-quote">${quote}</blockquote>`;
  };

  // Custom rendering dla kodu
  renderer.code = (code, language) => {
    const validLang = language || 'text';
    return `<pre class="blog-code"><code class="language-${validLang}">${code}</code></pre>`;
  };

  marked.use({ renderer });
};

/**
 * Parsuje metadane z początku pliku Markdown (YAML front matter)
 */
export const parseMetadata = (content) => {
  const metadataRegex = /^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/;
  const match = content.match(metadataRegex);
  
  if (!match) {
    return {
      metadata: {},
      content: content
    };
  }

  const [, yamlString, markdownContent] = match;
  const metadata = {};
  
  // Proste parsowanie YAML (dla podstawowych pól)
  yamlString.split('\n').forEach(line => {
    const [key, ...valueParts] = line.split(':');
    if (key && valueParts.length > 0) {
      const value = valueParts.join(':').trim().replace(/^["']|["']$/g, '');
      metadata[key.trim()] = value;
    }
  });

  return {
    metadata,
    content: markdownContent
  };
};

/**
 * Konwertuje Markdown do HTML z obsługą multimediów
 */
export const parseMarkdown = (markdown) => {
  try {
    // Inicjalizuj marked jeśli potrzeba
    if (!marked) {
      console.warn('Marked not initialized');
      return '<p>Markdown parser nie jest dostępny.</p>';
    }

    if (!renderer) {
      renderer = initializeMarked();
      if (renderer) {
        setupRenderer(renderer);
      }
    }
    
    let html = marked(markdown);
    
    // Dodatkowe przetwarzanie dla multimediów
    html = processMultimedia(html);
    
    // Sanityzacja HTML dla bezpieczeństwa (tylko w przeglądarce)
    if (typeof window !== 'undefined' && DOMPurify && DOMPurify.isSupported) {
      html = DOMPurify.sanitize(html, {
        ALLOWED_TAGS: [
          'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
          'p', 'br', 'strong', 'em', 'u', 'del',
          'ul', 'ol', 'li',
          'blockquote', 'pre', 'code',
          'a', 'img', 'video', 'audio', 'iframe',
          'div', 'span', 'figure', 'figcaption',
          'table', 'thead', 'tbody', 'tr', 'th', 'td'
        ],
        ALLOWED_ATTR: [
          'href', 'src', 'alt', 'title', 'class', 'id',
          'width', 'height', 'controls', 'autoplay', 'loop', 'muted',
          'frameborder', 'allowfullscreen', 'loading',
          'target', 'rel'
        ]
      });
    }
    
    return html;
  } catch (error) {
    console.error('Błąd parsowania Markdown:', error);
    return '<p>Błąd podczas ładowania treści.</p>';
  }
};

/**
 * Przetwarza specjalne komponenty multimedialne
 */
const processMultimedia = (html) => {
  // Galerię zdjęć
  html = html.replace(
    /<div class="blog-gallery">([\s\S]*?)<\/div>/g,
    '<div class="blog-gallery" data-gallery="true">$1</div>'
  );
  
  // Video z custom kontrolkami
  html = html.replace(
    /<video([^>]*?)>/g,
    '<video$1 class="blog-video" controls preload="metadata">'
  );
  
  // Audio z custom kontrolkami
  html = html.replace(
    /<audio([^>]*?)>/g,
    '<audio$1 class="blog-audio" controls preload="metadata">'
  );
  
  // YouTube embeds - zamień linki na embeddy
  html = html.replace(
    /https:\/\/(?:www\.)?youtube\.com\/watch\?v=([a-zA-Z0-9_-]+)/g,
    '<div class="blog-video-embed"><iframe src="https://www.youtube.com/embed/$1" frameborder="0" allowfullscreen></iframe></div>'
  );
  
  // Before/After comparisons
  html = html.replace(
    /<div class="before-after">([\s\S]*?)<\/div>/g,
    '<div class="before-after-container" data-comparison="true">$1</div>'
  );
  
  return html;
};

/**
 * Generuje excerpt (skrót) z treści Markdown
 */
export const generateExcerpt = (content, maxLength = 150) => {
  // Usuń metadane
  const { content: markdown } = parseMetadata(content);
  
  // Usuń markdown formatting i weź tylko tekst
  const plainText = markdown
    .replace(/#{1,6}\s+/g, '') // nagłówki
    .replace(/\*\*(.*?)\*\*/g, '$1') // bold
    .replace(/\*(.*?)\*/g, '$1') // italic
    .replace(/\[(.*?)\]\(.*?\)/g, '$1') // linki
    .replace(/!\[(.*?)\]\(.*?\)/g, '') // obrazki
    .replace(/```[\s\S]*?```/g, '') // kod
    .replace(/`(.*?)`/g, '$1') // inline kod
    .replace(/\n+/g, ' ') // nowe linie
    .trim();
  
  if (plainText.length <= maxLength) return plainText;
  
  return plainText.substring(0, maxLength).trim() + '...';
};

/**
 * Wyciąga pierwszy obrazek z treści jako featured image
 */
export const extractFeaturedImage = (content) => {
  const { content: markdown } = parseMetadata(content);
  const imageRegex = /!\[.*?\]\((.*?)\)/;
  const match = markdown.match(imageRegex);
  return match ? match[1] : null;
};