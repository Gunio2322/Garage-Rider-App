import { useState, useEffect } from 'react';
import Head from '../components/Head';
import Layout from '../components/Layout';
import BlogCard from '../components/blog/BlogCard';
import { loadAllPosts, getCategories, searchPosts } from '../blog/utils/blogLoader';

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredPosts, setFilteredPosts] = useState([]);

  // Ładowanie postów i kategorii
  useEffect(() => {
    const loadBlogData = async () => {
      try {
        setLoading(true);
        const [allPosts, allCategories] = await Promise.all([
          loadAllPosts(),
          getCategories()
        ]);
        
        setPosts(allPosts);
        setCategories(allCategories);
        setFilteredPosts(allPosts);
      } catch (error) {
        console.error('Błąd ładowania danych bloga:', error);
        // Fallback - użyj pustej listy
        setPosts([]);
        setCategories([]);
        setFilteredPosts([]);
      } finally {
        setLoading(false);
      }
    };

    loadBlogData();
  }, []);

  // Filtrowanie postów
  useEffect(() => {
    let filtered = posts;

    // Filtruj po kategorii
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(post => post.category === selectedCategory);
    }

    // Filtruj po wyszukiwaniu
    if (searchQuery.trim()) {
      filtered = filtered.filter(post =>
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredPosts(filtered);
  }, [posts, selectedCategory, searchQuery]);

  // Inicjalizacja AOS
  useEffect(() => {
    if (!loading && typeof AOS !== 'undefined') {
      AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 100
      });
    }
  }, [loading]);

  // Obsługa wyszukiwania
  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  // Obsługa filtrowania kategorii
  const handleCategoryFilter = (category) => {
    setSelectedCategory(category);
  };

  return (
    <Layout>
      <Head
        title="Blog - Garage Rider"
        description="Najnowsze projekty, porady i inspiracje z garażu. Custom builds i amerykańskie klasyki."
      />

      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <div className="page-header-content" data-aos="fade-up">
            <h1 className="page-title">Najnowsze z Garażu</h1>
            <p className="page-subtitle">Projekty, porady i amerikańska motoryzacja lat 50.</p>
          </div>
        </div>
      </section>

      {/* Blog Filters */}
      <section className="blog-filters">
        <div className="container">
          <div className="blog-controls" data-aos="fade-up">
            {/* Search */}
            <div className="blog-search">
              <div className="search-input-wrapper">
                <i className="fas fa-search"></i>
                <input
                  type="text"
                  placeholder="Szukaj artykułów..."
                  value={searchQuery}
                  onChange={handleSearch}
                  className="search-input"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="blog-categories">
              <button
                className={`category-btn ${selectedCategory === 'all' ? 'active' : ''}`}
                onClick={() => handleCategoryFilter('all')}
              >
                Wszystkie
              </button>
              {categories.map((category) => (
                <button
                  key={category}
                  className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => handleCategoryFilter(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="blog page-section">
        <div className="container">
          {loading ? (
            <div className="loading-spinner" data-aos="fade-up">
              <i className="fas fa-motorcycle fa-spin"></i>
              <p>Ładowanie postów...</p>
            </div>
          ) : (
            <>
              {filteredPosts.length > 0 ? (
                <>
                  <div className="blog-grid">
                    {filteredPosts.map((post, index) => (
                      <BlogCard
                        key={post.slug}
                        post={post}
                        featured={post.featured}
                        delay={index * 100}
                      />
                    ))}
                  </div>

                  {/* Results info */}
                  <div className="blog-results-info" data-aos="fade-up">
                    <p>
                      Wyświetlono {filteredPosts.length} z {posts.length} artykułów
                      {selectedCategory !== 'all' && ` w kategorii "${selectedCategory}"`}
                      {searchQuery && ` dla "${searchQuery}"`}
                    </p>
                  </div>
                </>
              ) : (
                <div className="no-results" data-aos="fade-up">
                  <i className="fas fa-search"></i>
                  <h3>Brak wyników</h3>
                  <p>
                    {searchQuery
                      ? `Nie znaleziono artykułów dla "${searchQuery}"`
                      : `Brak artykułów w kategorii "${selectedCategory}"`}
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                    }}
                    className="btn btn-outline"
                  >
                    Pokaż wszystkie artykuły
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Blog;
