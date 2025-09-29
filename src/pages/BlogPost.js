import { useState, useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import Head from '../components/Head';
import Layout from '../components/Layout';
import BlogCard from '../components/blog/BlogCard';
import { loadPost, getRelatedPosts } from '../blog/utils/blogLoader';
import { parseMarkdown } from '../blog/utils/markdownParser';

const BlogPost = () => {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadPostData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Załaduj post
        const postData = await loadPost(slug);
        if (!postData) {
          setError('Post nie został znaleziony');
          return;
        }

        setPost(postData);

        // Załaduj powiązane posty
        const related = await getRelatedPosts(slug, postData.category, 3);
        setRelatedPosts(related);

      } catch (err) {
        console.error('Błąd ładowania posta:', err);
        setError('Wystąpił błąd podczas ładowania posta');
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      loadPostData();
    }
  }, [slug]);

  // Inicjalizacja AOS po załadowaniu
  useEffect(() => {
    if (post && typeof AOS !== 'undefined') {
      AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 100
      });
    }
  }, [post]);

  // Obsługa mediów po renderze
  useEffect(() => {
    if (post) {
      // Inicjalizacja galerii
      const galleries = document.querySelectorAll('[data-gallery="true"]');
      galleries.forEach(gallery => {
        // Dodaj klasę dla stylowania
        gallery.classList.add('blog-content-gallery');
      });

      // Inicjalizacja porównań before/after
      const comparisons = document.querySelectorAll('[data-comparison="true"]');
      comparisons.forEach(comparison => {
        // Dodaj interaktywność dla porównań
        comparison.classList.add('blog-content-comparison');
      });
    }
  }, [post]);

  if (loading) {
    return (
      <Layout>
        <div className="page-section">
          <div className="container">
            <div className="loading-spinner" data-aos="fade-up">
              <i className="fas fa-motorcycle fa-spin"></i>
              <p>Ładowanie posta...</p>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (error) {
    return <Navigate to="/blog" replace />;
  }

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const formattedDate = new Date(post.date).toLocaleDateString('pl-PL', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <Layout>
      <Head
        title={`${post.title} - Garage Rider Blog`}
        description={post.excerpt}
        image={post.image}
        type="article"
      />

      {/* Breadcrumbs */}
      <section className="breadcrumbs">
        <div className="container">
          <nav aria-label="breadcrumb" data-aos="fade-right">
            <ol className="breadcrumb-list">
              <li>
                <Link to="/">Główna</Link>
              </li>
              <li>
                <Link to="/blog">Blog</Link>
              </li>
              <li>
                <span>{post.category}</span>
              </li>
              <li className="active">
                <span>{post.title}</span>
              </li>
            </ol>
          </nav>
        </div>
      </section>

      {/* Post Header */}
      <section className="blog-post-header">
        <div className="container">
          <div className="blog-post-header-content" data-aos="fade-up">
            <div className="blog-post-category">{post.category}</div>
            <h1 className="blog-post-title">{post.title}</h1>
            
            <div className="blog-post-meta">
              <span className="blog-post-date">
                <i className="fas fa-calendar"></i>
                {formattedDate}
              </span>
              <span className="blog-post-read-time">
                <i className="fas fa-clock"></i>
                {post.readTime}
              </span>
              <span className="blog-post-author">
                <i className="fas fa-user"></i>
                {post.author}
              </span>
            </div>

            {post.tags && post.tags.length > 0 && (
              <div className="blog-post-tags">
                {post.tags.map((tag, index) => (
                  <span key={index} className="blog-post-tag">
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {post.image && (
            <div className="blog-post-featured-image" data-aos="fade-up" data-aos-delay="200">
              <img src={post.image} alt={post.title} />
            </div>
          )}
        </div>
      </section>

      {/* Post Content */}
      <section className="blog-post-content page-section">
        <div className="container">
          <div className="blog-post-wrapper">
            <article className="blog-post-article" data-aos="fade-up">
              <div 
                className="blog-content"
                dangerouslySetInnerHTML={{ 
                  __html: parseMarkdown(post.content) 
                }}
              />
            </article>

            {/* Post Navigation */}
            <div className="blog-post-navigation" data-aos="fade-up">
              <div className="blog-post-share">
                <h4>Podziel się artykułem</h4>
                <div className="share-buttons">
                  <a 
                    href={`https://www.facebook.com/sharer/sharer.php?u=${window.location.href}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="share-btn facebook"
                  >
                    <i className="fab fa-facebook-f"></i>
                  </a>
                  <a 
                    href={`https://twitter.com/intent/tweet?url=${window.location.href}&text=${encodeURIComponent(post.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="share-btn twitter"
                  >
                    <i className="fab fa-twitter"></i>
                  </a>
                  <a 
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${window.location.href}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="share-btn linkedin"
                  >
                    <i className="fab fa-linkedin-in"></i>
                  </a>
                  <button 
                    onClick={() => navigator.clipboard.writeText(window.location.href)}
                    className="share-btn copy"
                    title="Skopiuj link"
                  >
                    <i className="fas fa-link"></i>
                  </button>
                </div>
              </div>

              <Link to="/blog" className="btn btn-outline back-to-blog">
                <i className="fas fa-arrow-left"></i>
                Powrót do bloga
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="related-posts page-section">
          <div className="container">
            <h2 className="section-title" data-aos="fade-up">
              Powiązane artykuły
            </h2>
            <div className="blog-grid">
              {relatedPosts.map((relatedPost, index) => (
                <BlogCard
                  key={relatedPost.slug}
                  post={relatedPost}
                  delay={index * 100}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
};

export default BlogPost;