import React, { useEffect, useState } from 'react';
import Head from '../components/Head';
import Layout from '../components/Layout';

const BlogCard = ({ post, delay = 0 }) => (
  <article className={`blog-card ${post.featured ? 'featured' : ''}`} data-aos="fade-up" data-aos-delay={delay}>
    <div className="blog-image">
      <div className="image-placeholder">
        <i className="fas fa-motorcycle"></i>
      </div>
      <div className="blog-category">{post.category}</div>
      {post.featured && <div className="featured-badge">Wyróżniony</div>}
    </div>
    <div className="blog-content">
      <h3 className="blog-title">{post.title}</h3>
      <p className="blog-excerpt">{post.excerpt}</p>
      <div className="blog-meta">
        <span className="blog-date">
          <i className="fas fa-calendar"></i>
          {post.date}
        </span>
        <span className="blog-read-time">
          <i className="fas fa-clock"></i>
          {post.readTime}
        </span>
      </div>
    </div>
  </article>
);

const Blog = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch('/api/posts')
      .then(res => res.json())
      .then(setPosts);
  }, []);

  useEffect(() => {
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 100
      });
    }
  }, [posts]);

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
            <p className="page-subtitle">Projekty, porady i amerykańska motoryzacja lat 50.</p>
          </div>
        </div>
      </section>
      {/* Blog Section */}
      <section className="blog page-section">
        <div className="container">
          <div className="blog-grid">
            {posts.map((post, index) => (
              <BlogCard
                key={post._id}
                post={post}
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
