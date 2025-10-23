import React, { useEffect, useState } from 'react';
import Layout from '../../components/Layout';
import BlogForm from './BlogForm';

const BlogCard = ({ post, onEdit, onDelete, delay = 0 }) => (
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
      <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
        <button className="btn btn-outline" onClick={() => onEdit(post)}>
          <i className="fas fa-edit"></i> Edytuj
        </button>
        <button className="btn btn-danger" onClick={() => onDelete(post)}>
          <i className="fas fa-trash"></i> Usuń
        </button>
      </div>
    </div>
  </article>
);

const AdminBlog = () => {
  const [posts, setPosts] = useState([]);
  const [editingPost, setEditingPost] = useState(null);
  const [showForm, setShowForm] = useState(false);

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

  const handleAdd = () => {
    setEditingPost(null);
    setShowForm(true);
  };

  const handleEdit = (post) => {
    setEditingPost(post);
    setShowForm(true);
  };

  const handleDelete = async (post) => {
    if (window.confirm('Czy na pewno chcesz usunąć ten post?')) {
      await fetch(`/api/posts/${post._id}`, { method: 'DELETE' });
      setPosts(posts.filter(p => p._id !== post._id));
      setShowForm(false);
    }
  };

  const handleSave = async (form) => {
    if (editingPost) {
      const res = await fetch(`/api/posts/${editingPost._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const updated = await res.json();
      setPosts(posts.map(p => (p._id === updated._id ? updated : p)));
    } else {
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const created = await res.json();
      setPosts([created, ...posts]);
    }
    setShowForm(false);
    setEditingPost(null);
  };

  return (
    <Layout>
      <section className="page-header">
        <div className="container">
          <div className="page-header-content" data-aos="fade-up">
            <h1 className="page-title">Panel admina: Blog</h1>
            <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={handleAdd}>
              <i className="fas fa-plus"></i> Dodaj post
            </button>
          </div>
        </div>
      </section>
      <section className="blog page-section">
        <div className="container">
          {showForm && (
            <BlogForm
              post={editingPost}
              onSave={handleSave}
              onDelete={editingPost ? handleDelete : undefined}
              onCancel={() => { setShowForm(false); setEditingPost(null); }}
            />
          )}
          <div className="blog-grid">
            {posts.map((post, index) => (
              <BlogCard
                key={post._id}
                post={post}
                delay={index * 100}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AdminBlog;