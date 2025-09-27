import { useEffect } from 'react';
import Head from '../components/Head';
import Layout from '../components/Layout';

const BlogCard = ({ title, excerpt, category, date, readTime, featured = false, delay = 0 }) => (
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
      </div>
      <a href="#" className="btn btn-outline">
        <i className="fas fa-arrow-right"></i>
        Czytaj więcej
      </a>
    </div>
  </article>
);

const Blog = () => {
  useEffect(() => {
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 100
      });
    }
  }, []);

  const blogPosts = [
    {
      title: "Harley Sportster '53 - Powrót do Korzeni",
      excerpt: "Restauracja klasycznego Sportster'a z 1953 roku. Oryginalny lakier, chromowane detale i dusza American Dream w każdym centymetrze. Ten projekt to prawdziwa podróż w czasie do złotej ery amerykańskiego motocyklizmu.",
      category: "Custom Build",
      date: "15 września 2024",
      readTime: "8 min czytania",
      featured: true
    },
    {
      title: "Jak Zacząć Przygodę z Custom'em",
      excerpt: "Pierwszy motocykl do customowania? Sprawdź moje porady dla początkujących. Od wyboru maszyny po podstawowe narzędzia.",
      category: "Poradnik",
      date: "10 września 2024",
      readTime: "12 min czytania"
    },
    {
      title: "Kolory Ameryki Lat 50. - Przewodnik",
      excerpt: "Candy Apple Red, Pearl White, Midnight Blue - odkryj palety kolorów które definiowały amerykański styl motoryzacyjny.",
      category: "Inspiracje",
      date: "5 września 2024",
      readTime: "6 min czytania"
    },
    {
      title: "Sekrety Tuningu Silnika V-Twin",
      excerpt: "Jak wycisnąć maksimum z klasycznego silnika V-Twin? Moje sprawdzone metody i modyfikacje dla lepszej wydajności.",
      category: "Warsztat",
      date: "28 sierpnia 2024",
      readTime: "15 min czytania"
    },
    {
      title: "Legendy Route 66 - Motocykle Marzeń",
      excerpt: "Historia legendarnych motocykli, które przemierzały Route 66 w latach 50. i 60. Indian Chief, Harley Panhead i inne klasyki.",
      category: "Historia",
      date: "20 sierpnia 2024",
      readTime: "10 min czytania"
    },
    {
      title: "Bobber z Indian Scout - Metamorfoza",
      excerpt: "Kompletna przebudowa Indian Scout na stylowego bobber'a. Minimalistyczne podejście i maksymalny efekt wizualny.",
      category: "Projekt",
      date: "12 sierpnia 2024",
      readTime: "14 min czytania"
    }
  ];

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
