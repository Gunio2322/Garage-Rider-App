import { parseMetadata, generateExcerpt, extractFeaturedImage } from './markdownParser.js';

// Cache dla postów bloga
let postsCache = null;
let lastLoadTime = null;
const CACHE_DURATION = 5 * 60 * 1000; // 5 minut w development

/**
 * Ładuje wszystkie posty bloga
 */
export const loadAllPosts = async () => {
  // Sprawdź cache w development
  if (postsCache && lastLoadTime && (Date.now() - lastLoadTime < CACHE_DURATION)) {
    return postsCache;
  }

  try {
    // W production posty będą dostępne jako modul
    const posts = [];
    
    // Lista dostępnych postów (będzie rozszerzana automatycznie)
    const postSlugs = [
      'harley-sportster-53',
      'custom-poradnik-poczatkujacy',
      'kolory-ameryki-lat-50',
      'tuning-silnika-v-twin',
      'legendy-route-66',
      'bobber-indian-scout'
    ];

    // Ładuj każdy post
    for (const slug of postSlugs) {
      try {
        // W development używamy fetch, w production będzie require
        const response = await loadPostContent(slug);
        if (response) {
          const postData = processPostContent(response, slug);
          if (postData) {
            posts.push(postData);
          }
        }
      } catch (error) {
        console.warn(`Nie można załadować posta: ${slug}`, error);
      }
    }

    // Sortuj posty po dacie (najnowsze pierwsze)
    posts.sort((a, b) => new Date(b.date) - new Date(a.date));

    // Aktualizuj cache
    postsCache = posts;
    lastLoadTime = Date.now();

    return posts;
  } catch (error) {
    console.error('Błąd ładowania postów:', error);
    return [];
  }
};

/**
 * Ładuje pojedynczy post po slug
 */
export const loadPost = async (slug) => {
  try {
    const content = await loadPostContent(slug);
    if (!content) return null;

    return processPostContent(content, slug);
  } catch (error) {
    console.error(`Błąd ładowania posta ${slug}:`, error);
    return null;
  }
};

/**
 * Ładuje zawartość posta z pliku
 */
const loadPostContent = async (slug) => {
  try {
    // W przeglądarce używamy fetch
    if (typeof window !== 'undefined') {
      const response = await fetch(`/blog/posts/${slug}.md`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.text();
    }
    
    // W Node.js/SSR używamy fs (tylko jeśli dostępny)
    if (typeof require !== 'undefined') {
      try {
        const fs = require('fs');
        const path = require('path');
        const filePath = path.resolve(__dirname, '../posts', `${slug}.md`);
        
        if (fs.existsSync(filePath)) {
          return fs.readFileSync(filePath, 'utf8');
        }
      } catch (fsError) {
        console.warn('fs not available:', fsError);
      }
    }
    
    return null;
  } catch (error) {
    console.warn(`Nie można załadować pliku ${slug}.md:`, error);
    return null;
  }
};

/**
 * Przetwarza surową zawartość posta
 */
const processPostContent = (content, slug) => {
  try {
    const { metadata, content: markdownContent } = parseMetadata(content);
    
    // Podstawowe metadane z fallbackami
    const post = {
      slug,
      title: metadata.title || 'Bez tytułu',
      excerpt: metadata.excerpt || generateExcerpt(markdownContent),
      category: metadata.category || 'Inne',
      date: metadata.date || new Date().toISOString().split('T')[0],
      readTime: metadata.readTime || calculateReadTime(markdownContent),
      featured: metadata.featured === 'true' || metadata.featured === true,
      image: metadata.image || extractFeaturedImage(markdownContent),
      tags: metadata.tags ? metadata.tags.split(',').map(tag => tag.trim()) : [],
      author: metadata.author || 'Garage Rider',
      content: markdownContent,
      metadata: metadata
    };

    // Jeśli brak obrazka, użyj placeholdera
    if (!post.image) {
      post.image = '/assets/images/blog-placeholder.jpg';
    }

    return post;
  } catch (error) {
    console.error(`Błąd przetwarzania posta ${slug}:`, error);
    return null;
  }
};

/**
 * Oblicza czas czytania na podstawie liczby słów
 */
const calculateReadTime = (content) => {
  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / wordsPerMinute);
  return `${minutes} min czytania`;
};

/**
 * Pobiera powiązane posty (z tej samej kategorii)
 */
export const getRelatedPosts = async (currentSlug, category, limit = 3) => {
  try {
    const allPosts = await loadAllPosts();
    
    const relatedPosts = allPosts
      .filter(post => post.slug !== currentSlug && post.category === category)
      .slice(0, limit);
    
    // Jeśli za mało postów z tej kategorii, dodaj inne
    if (relatedPosts.length < limit) {
      const otherPosts = allPosts
        .filter(post => post.slug !== currentSlug && post.category !== category)
        .slice(0, limit - relatedPosts.length);
      
      relatedPosts.push(...otherPosts);
    }
    
    return relatedPosts;
  } catch (error) {
    console.error('Błąd ładowania powiązanych postów:', error);
    return [];
  }
};

/**
 * Pobiera posty z określonej kategorii
 */
export const getPostsByCategory = async (category) => {
  try {
    const allPosts = await loadAllPosts();
    return allPosts.filter(post => post.category === category);
  } catch (error) {
    console.error(`Błąd ładowania postów z kategorii ${category}:`, error);
    return [];
  }
};

/**
 * Pobiera wszystkie kategorie
 */
export const getCategories = async () => {
  try {
    const allPosts = await loadAllPosts();
    const categories = [...new Set(allPosts.map(post => post.category))];
    return categories.sort();
  } catch (error) {
    console.error('Błąd ładowania kategorii:', error);
    return [];
  }
};

/**
 * Szuka postów po tytule/treści
 */
export const searchPosts = async (query) => {
  try {
    if (!query || query.length < 2) return [];
    
    const allPosts = await loadAllPosts();
    const searchTerm = query.toLowerCase();
    
    return allPosts.filter(post => 
      post.title.toLowerCase().includes(searchTerm) ||
      post.excerpt.toLowerCase().includes(searchTerm) ||
      post.category.toLowerCase().includes(searchTerm) ||
      (post.tags && post.tags.some(tag => tag.toLowerCase().includes(searchTerm)))
    );
  } catch (error) {
    console.error('Błąd wyszukiwania postów:', error);
    return [];
  }
};