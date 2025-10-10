import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Head from '../components/Head';
import Layout from '../components/Layout';

const BlogCard = ({ id, title, excerpt, category, date, readTime, featured = false, delay = 0 }) => (
  <article className={`blog-card ${featured ? 'featured' : ''}`} data-aos="fade-up" data-aos-delay={delay}>
    <div className="blog-image">
      <div className="image-placeholder">
        <i className="fas fa-motorcycle"></i>
      </div>
      <div className="blog-category">{category}</div>
      {featured && <div className="featured-badge">Wyróżniony</div>}
    </div>
    <div className="blog-content">
      <h3 className="blog-title">{title}</h3>
      {/* <p className="blog-excerpt">{excerpt}</p> */}
      <div className="blog-meta">
        <span className="blog-date">
          <i className="fas fa-calendar"></i>
          {date}
        </span>
        <span className="blog-read-time">
          <i className="fas fa-clock"></i>
          {readTime}
        </span>
      </div>
      <Link to={`/blog/${id}`} className="btn btn-outline">
        <i className="fas fa-arrow-right"></i>
        Czytaj więcej
      </Link>
    </div>
  </article>
);

const Blog = () => {
  const [blogPosts, setBlogPosts] = useState([]);

  useEffect(() => {
    // Pobierz posty z API
    fetch('/api/blog')
      .then(res => res.json())
      .then(data => {
        // Zamień dane z bazy na format oczekiwany przez BlogCard
        const posts = data.map(post => ({
          id: post._id, // Poprawka: użyj _id z MongoDB
          title: post.title,
          // excerpt: post.content.length > 150 ? post.content.slice(0, 150) + '...' : post.content,
          category: post.category || 'Blog',
          date: new Date(post.createdAt).toLocaleDateString('pl-PL'),
          readTime: Math.max(1, Math.round(post.content.length / 800)) + ' min czytania',
          featured: false
        }));
        setBlogPosts(posts);
      });

    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 100
      });
    }
  }, []);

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

      {/* Blog Section */}
      <section className="blog page-section">
        <div className="container">
          <div className="blog-grid">
            {blogPosts.map((post, index) => (
              <BlogCard
                key={index}
                {...post}
                delay={index * 100}
              />
            ))}
          </div>

          {/* Pagination */}
          <div className="pagination" data-aos="fade-up">
            <a href="#" className="pagination-link active">1</a>
            <a href="#" className="pagination-link">2</a>
            <a href="#" className="pagination-link">3</a>
            <a href="#" className="pagination-link">
              <i className="fas fa-chevron-right"></i>
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Blog;
