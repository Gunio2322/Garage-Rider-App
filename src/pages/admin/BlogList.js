import React from 'react';

const BlogList = ({ posts, onEdit, onDelete }) => (
  <div>
   <div className="admin-panel">
    <h3>Lista postów</h3>
    <ul>
      {posts.map(post => (
        <li key={post._id}>
          <strong>{post.title}</strong>
          <button onClick={() => onEdit(post)}>Edytuj</button>
          <button onClick={() => onDelete(post._id)}>Usuń</button>
        </li>
      ))}
    </ul>
  </div>
  </div>
);

export default BlogList;