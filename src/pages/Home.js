import React from 'react';
import { useEffect } from 'react';
import Head from '../components/Head';
import Layout from '../components/Layout';

const Home = () => {
  useEffect(() => {
    // Inicjalizacja AOS tylko po stronie klienta
    if (typeof window !== 'undefined' && typeof AOS !== 'undefined') {
      AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 100
      });
    }
  }, []);

  return (
    <Layout>
      <Head
        title="Garage Rider - American Dream Custom Motorcycles"
        description="Pasja do amerykańskich motocykli. Custom builds, restauracje i vintage classics w stylu lat 50."
      />

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title" data-aos="fade-up">
            American Dream<br />
            <span className="highlight">Garage Rider</span>
          </h1>
          <p className="hero-subtitle" data-aos="fade-up" data-aos-delay="200">
            Pasja do amerykańskich motocykli lat 50. Custom builds i vintage classics.
          </p>
          <div className="hero-buttons" data-aos="fade-up" data-aos-delay="400">
            <a href="/gallery" className="btn btn-primary">
              <i className="fas fa-images"></i>
              Zobacz Galerie
            </a>
            <a href="/about" className="btn btn-outline">
              <i className="fas fa-user"></i>
              O Mnie
            </a>
          </div>
        </div>
        <div className="hero-bike" data-aos="fade-left" data-aos-delay="600">
          <i className="fas fa-motorcycle"></i>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="featured-projects">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2>Najnowsze Projekty</h2>
            <p>Custom builds w stylu amerykańskim</p>
          </div>
          
          <div className="projects-grid">
            <div className="project-card featured" data-aos="fade-up" data-aos-delay="100">
              <div className="project-image">
                <div className="image-placeholder">
                  <i className="fas fa-motorcycle"></i>
                </div>
                <div className="project-badge">Wyróżniony</div>
              </div>
              <div className="project-content">
                <h3>Harley Sportster '53</h3>
                <p>Kompletna restauracja z zachowaniem oryginalnego charakteru</p>
                <a href="/gallery" className="project-link">
                  <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>

            <div className="project-card" data-aos="fade-up" data-aos-delay="200">
              <div className="project-image">
                <div className="image-placeholder">
                  <i className="fas fa-motorcycle"></i>
                </div>
              </div>
              <div className="project-content">
                <h3>Indian Chief Bobber</h3>
                <p>Minimalistyczna przebudowa z vintage klimatem</p>
                <a href="/gallery" className="project-link">
                  <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>

            <div className="project-card" data-aos="fade-up" data-aos-delay="300">
              <div className="project-image">
                <div className="image-placeholder">
                  <i className="fas fa-motorcycle"></i>
                </div>
              </div>
              <div className="project-content">
                <h3>Chopper Route 66</h3>
                <p>Długi chopper inspirowany legendą amerykańskich dróg</p>
                <a href="/gallery" className="project-link">
                  <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="services">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2>Usługi</h2>
            <p>Od koncepcji do realizacji</p>
          </div>
          
          <div className="services-grid">
            <div className="service-card" data-aos="fade-up" data-aos-delay="100">
              <div className="service-icon">
                <i className="fas fa-wrench"></i>
              </div>
              <h3>Custom Build</h3>
              <p>Budowa motocykla od podstaw według Twojej wizji</p>
            </div>

            <div className="service-card" data-aos="fade-up" data-aos-delay="200">
              <div className="service-icon">
                <i className="fas fa-tools"></i>
              </div>
              <h3>Restauracja</h3>
              <p>Przywracanie świetności klasycznym maszynom</p>
            </div>

            <div className="service-card" data-aos="fade-up" data-aos-delay="300">
              <div className="service-icon">
                <i className="fas fa-cog"></i>
              </div>
              <h3>Tuning</h3>
              <p>Optymalizacja wydajności i charakterystyki</p>
            </div>

            <div className="service-card" data-aos="fade-up" data-aos-delay="400">
              <div className="service-icon">
                <i className="fas fa-palette"></i>
              </div>
              <h3>Lakiernictwo</h3>
              <p>Custom malowanie w stylu vintage</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Home;
