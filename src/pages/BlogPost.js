import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Layout from '../components/Layout';

const BlogPost = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    fetch(`/api/blog/${id}`)
      .then(res => res.json())
      .then(setPost);
  }, [id]);

  if (!post) return <Layout><div className="loading">Ładowanie...</div></Layout>;

  return (
    <Layout>
      <section className="page-header">
        <div className="container">
          <div className="page-header-content" data-aos="fade-up">
            <h1 className="page-title">{post.title}</h1>
            <div className="blog-meta">
              <span className="blog-date">
                <i className="fas fa-calendar"></i>
                {new Date(post.createdAt).toLocaleDateString('pl-PL')}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="blog-post-section page-section">
        <div className="container">
          <article className="blog-post-content" data-aos="fade-up">
            <div
              className="blog-post-body"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
            {/* {post.content} */}
            <div className="blog-post-footer">
              <small>
                <i className="fas fa-clock"></i> {new Date(post.createdAt).toLocaleString()}
              </small>
            </div>
          </article>
        </div>
      </section>
    </Layout>
  );
};

export default BlogPost;