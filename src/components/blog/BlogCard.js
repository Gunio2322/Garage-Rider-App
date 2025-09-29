import { Link } from 'react-router-dom';

const BlogCard = ({ post, featured = false, delay = 0 }) => {
  const {
    title,
    excerpt,
    category,
    date,
    readTime,
    image,
    slug,
    author
  } = post;

  return (
    <article 
      className={`blog-card ${featured ? 'featured' : ''}`} 
      data-aos="fade-up" 
      data-aos-delay={delay}
    >
      <div className="blog-image">
        {image ? (
          <img 
            src={image} 
            alt={title}
            loading="lazy"
            className="blog-card-image"
          />
        ) : (
          <div className="image-placeholder">
            <i className="fas fa-motorcycle"></i>
          </div>
        )}
        <div className="blog-category">{category}</div>
        {featured && <div className="featured-badge">Wyróżniony</div>}
      </div>
      
      <div className="blog-content">
        <h3 className="blog-title">{title}</h3>
        <p className="blog-excerpt">{excerpt}</p>
        
        <div className="blog-meta">
          <span className="blog-date">
            <i className="fas fa-calendar"></i>
            {date}
          </span>
          <span className="blog-read-time">
            <i className="fas fa-clock"></i>
            {readTime}
          </span>
          {author && (
            <span className="blog-author">
              <i className="fas fa-user"></i>
              {author}
            </span>
          )}
        </div>
        
        <Link to={`/blog/${slug}`} className="btn btn-outline">
          <i className="fas fa-arrow-right"></i>
          Czytaj więcej
        </Link>
      </div>
    </article>
  );
};

export default BlogCard;