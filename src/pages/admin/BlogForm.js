import React, { useState, useEffect } from 'react';

const initialState = {
  title: '',
  content: '',
  author: '',
  tags: '',
};

const BlogForm = ({ post, onSave, onDelete }) => {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const isEdit = !!post;

  useEffect(() => {
    if (isEdit) setForm(post);
  }, [post, isEdit]);

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Tytuł jest wymagany';
    if (!form.content.trim()) errs.content = 'Treść jest wymagana';
    if (!form.author.trim()) errs.author = 'Autor jest wymagany';
    return errs;
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      onSave && onSave(form);
    }
  };

  const handleDelete = () => {
    if (window.confirm('Czy na pewno chcesz usunąć ten post?')) {
      onDelete && onDelete(form);
    }
  };

  return (
    <div className="blog-form-container" style={{ maxWidth: 600, margin: '0 auto' }}>
      <h2>{isEdit ? 'Edytuj post' : 'Dodaj nowy post'}</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label>Tytuł</label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            className={errors.title ? 'error' : ''}
            autoFocus
          />
          {errors.title && <span className="error-msg">{errors.title}</span>}
        </div>
        <div className="form-group">
          <label>Treść</label>
          <textarea
            name="content"
            value={form.content}
            onChange={handleChange}
            rows={8}
            className={errors.content ? 'error' : ''}
          />
          {errors.content && <span className="error-msg">{errors.content}</span>}
        </div>
        <div className="form-group">
          <label>Autor</label>
          <input
            type="text"
            name="author"
            value={form.author}
            onChange={handleChange}
            className={errors.author ? 'error' : ''}
          />
          {errors.author && <span className="error-msg">{errors.author}</span>}
        </div>
        <div className="form-group">
          <label>Tagi (oddzielone przecinkami)</label>
          <input
            type="text"
            name="tags"
            value={form.tags}
            onChange={handleChange}
          />
        </div>
        <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
          <button type="submit" className="btn btn-primary">
            {isEdit ? 'Zapisz zmiany' : 'Dodaj post'}
          </button>
          {isEdit && (
            <button
              type="button"
              className="btn btn-danger"
              onClick={handleDelete}
              style={{ marginLeft: 'auto' }}
            >
              Usuń post
            </button>
          )}
        </div>
      </form>
      <style>{`
        .blog-form-container { background: #fff; padding: 2em; border-radius: 8px; box-shadow: 0 2px 8px #0001; }
        .form-group { margin-bottom: 1.2em; }
        label { display: block; font-weight: 500; margin-bottom: 0.3em; }
        input, textarea { width: 100%; padding: 0.5em; border: 1px solid #ccc; border-radius: 4px; }
        .error { border-color: #e74c3c; }
        .error-msg { color: #e74c3c; font-size: 0.95em; }
        .btn { padding: 0.6em 1.4em; border: none; border-radius: 4px; cursor: pointer; font-weight: 600; }
        .btn-primary { background: #007bff; color: #fff; }
        .btn-danger { background: #e74c3c; color: #fff; }
      `}</style>
    </div>
  );
};

export default BlogForm;