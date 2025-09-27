import { useState, useEffect } from 'react';
import Head from '../components/Head';
import Layout from '../components/Layout';

const GalleryFilter = ({ categories, activeFilter, onFilterChange }) => (
  <div className="gallery-filters" data-aos="fade-up">
    {categories.map(category => (
      <button
        key={category}
        className={`filter-btn ${category === activeFilter ? 'active' : ''}`}
        onClick={() => onFilterChange(category)}
      >
        {category}
      </button>
    ))}
  </div>
);

const GalleryItem = ({ title, category, description, delay = 0 }) => (
  <div 
    className={`gallery-item ${category.toLowerCase().replace(' ', '-')}`}
    data-category={category}
    data-aos="fade-up"
    data-aos-delay={delay}
  >
    <div className="gallery-image">
      <div className="image-placeholder">
        <i className="fas fa-motorcycle"></i>
      </div>
      <div className="gallery-overlay">
        <h3 className="gallery-item-title">{title}</h3>
        <p className="gallery-item-description">{description}</p>
        <div className="gallery-actions">
          <button className="gallery-btn">
            <i className="fas fa-search-plus"></i>
          </button>
          <button className="gallery-btn">
            <i className="fas fa-info-circle"></i>
          </button>
        </div>
      </div>
    </div>
    <div className="gallery-info">
      <h4>{title}</h4>
      <span className="gallery-category">{category}</span>
    </div>
  </div>
);

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState('All');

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

  const categories = ['All', 'Custom Build', 'Restauracja', 'Części', 'Vintage'];
  
  const galleryItems = [
    {
      title: "Harley Sportster '53",
      category: "Restauracja",
      description: "Kompletna restauracja klasycznego Sportster'a. Oryginalny lakier Candy Apple Red."
    },
    {
      title: "Indian Chief Bobber",
      category: "Custom Build",
      description: "Minimalistyczna przebudowa na bobber'a z zachowaniem vintage klimatu."
    },
    {
      title: "Knucklehead Engine",
      category: "Części",
      description: "Pełna restauracja legendarnego silnika Knucklehead z lat 40."
    },
    {
      title: "Chopper Route 66",
      category: "Custom Build",
      description: "Długi chopper inspirowany legendą Route 66 i kulturą bikerów."
    },
    {
      title: "Panhead '48",
      category: "Vintage",
      description: "Oryginalny Panhead z 1948 roku w niemal fabrycznym stanie."
    },
    {
      title: "Custom Tank Art",
      category: "Części",
      description: "Ręcznie malowane zbiorniki z motywami pin-up i flame'ami."
    },
    {
      title: "Shovelhead Cafe Racer",
      category: "Custom Build",
      description: "Nowoczesna interpretacja cafe racer'a z silnikiem Shovelhead."
    },
    {
      title: "Springer Fork",
      category: "Części",
      description: "Klasyczny przedni widelec springer w chromowanej wersji."
    },
    {
      title: "FLH Electra Glide",
      category: "Restauracja",
      description: "Kompletna odbudowa touring'owego klasyka z lat 60."
    },
    {
      title: "Evo Engine Build",
      category: "Części",
      description: "Budowa silnika Evolution z custom'owymi komponentami."
    },
    {
      title: "Rigid Frame Chopper",
      category: "Custom Build",
      description: "Old school chopper na sztywnej ramie z wysokimi kierownicami."
    },
    {
      title: "Heritage Softail",
      category: "Vintage",
      description: "Zachowana w idealnym stanie maszyna z lat 90. w vintage stylu."
    }
  ];

  const filteredItems = activeFilter === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <Layout>
      <Head
        title="Galeria - Garage Rider"
        description="Galeria projektów custom, restauracji i vintage motocykli. American Dream w każdym szczególe."
      />

      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <div className="page-header-content" data-aos="fade-up">
            <h1 className="page-title">Galeria Projektów</h1>
            <p className="page-subtitle">Custom builds, restauracje i amerykańskie klasyki</p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="gallery-section page-section">
        <div className="container">
          <GalleryFilter
            categories={categories}
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
          />
          
          <div className="gallery-grid">
            {filteredItems.map((item, index) => (
              <GalleryItem
                key={`${item.title}-${index}`}
                {...item}
                delay={index * 100}
              />
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="no-results" data-aos="fade-up">
              <i className="fas fa-search"></i>
              <h3>Brak wyników</h3>
              <p>Nie znaleziono projektów w wybranej kategorii.</p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Gallery;
