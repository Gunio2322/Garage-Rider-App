import React, { useState, useEffect } from 'react';
import BlogList from './BlogList';
import BlogForm from './BlogForm';

const AdminBlog = () => {
  const [posts, setPosts] = useState([]);
  const [editingPost, setEditingPost] = useState(null);

  // Pobierz posty z API
  useEffect(() => {
    fetch('/api/blog')
      .then(res => res.json())
      .then(setPosts);
  }, []);

  // Dodaj lub edytuj post
  const handleSave = async (post) => {
    const method = post._id ? 'PUT' : 'POST';
    const url = post._id ? `/api/blog/${post._id}` : '/api/blog';
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(post),
    });
    const saved = await res.json();
    setPosts(posts => {
      if (post._id) {
        return posts.map(p => (p._id === saved._id ? saved : p));
      } else {
        return [saved, ...posts];
      }
    });
    setEditingPost(null);
  };

  // Usuń post
  const handleDelete = async (id) => {
    await fetch(`/api/blog/${id}`, { method: 'DELETE' });
    setPosts(posts => posts.filter(p => p._id !== id));
  };

  return (
    <div>
      <div className="admin-panel">
      <h2>Panel admina bloga</h2>
      <button onClick={() => setEditingPost({ title: '', content: '' })}>
        Dodaj nowy post
      </button>
      {editingPost && (
        <BlogForm
          post={editingPost}
          onSave={handleSave}
          onCancel={() => setEditingPost(null)}
        />
      )}
      <BlogList
        posts={posts}
        onEdit={setEditingPost}
        onDelete={handleDelete}
      />
    </div>
    </div>
  );
};

export default AdminBlog;