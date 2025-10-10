import React, { useState } from 'react';

const BlogForm = ({ post, onSave, onCancel }) => {
  const [title, setTitle] = useState(post.title || '');
  const [content, setContent] = useState(post.content || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      alert('Tytuł i treść są wymagane!');
      return;
    }
    onSave({ ...post, title, content });
  };

  return (
    <div className="admin-panel">
    <form onSubmit={handleSubmit}>
      <div>
        <label>Tytuł:</label>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
        />
      </div>
      <div>
        <label>Treść:</label>
        <textarea
          value={content}
          onChange={e => setContent(e.target.value)}
          required
          rows={8}
        />
      </div>
      <button type="submit">Zapisz</button>
      <button type="button" onClick={onCancel}>Anuluj</button>
    </form>
    </div>
  );
};

export default BlogForm;