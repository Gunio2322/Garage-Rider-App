import { useEffect } from 'react';
import Head from '../components/Head';
import Layout from '../components/Layout';

const About = () => {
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
        title="O Mnie - Garage Rider"
        description="Poznaj Mike'a - mechanika z pasją do customowych motocykli i amerykańskich klasyk."
      />

      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <div className="page-header-content" data-aos="fade-up">
            <h1 className="page-title">O Mnie</h1>
            <p className="page-subtitle">Pasja do motocykli od pokolenia</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about page-section">
        <div className="container">
          <div className="about-content">
            <div className="about-text" data-aos="fade-right">
              <h2>Życie w Garażu</h2>
              <p>
                Jestem Mike, mechanikiem z dziada-pradziada. W moim garażu odżywają legendy 
                amerykańskiego motocyklizmu - Harley-Davidson, Indian, Triumph. Każdy projekt 
                to podróż w czasie do lat 50., kiedy Amerika śniła na dwóch kółkach.
              </p>
              <p>
                Specjalizuję się w customowych buildach inspirowanych amerykańską kulturą 
                lat 50. - od chopper'ów po bobber'y. Każdy motocykl ma swoją historię, 
                a ja pomagam jej się narodzić.
              </p>
              <p>
                Moją misją jest przywracanie do życia klasycznych amerykańskich motocykli 
                i tworzenie unikalnych custom buildów, które łączą nostalgię lat 50. 
                z nowoczesną funkcjonalnością. Każdy projekt to opowieść o marzeniach, 
                wolności i duchu Ameryki.
              </p>
              
              <div className="about-skills">
                <h3>Moje Specjalizacje</h3>
                <div className="skills-grid">
                  <div className="skill-item">
                    <i className="fas fa-wrench"></i>
                    <h4>Restauracja Klasyk</h4>
                    <p>Przywracam oryginalny blask motocyklom z lat 50. i 60.</p>
                  </div>
                  <div className="skill-item">
                    <i className="fas fa-paint-brush"></i>
                    <h4>Custom Paint</h4>
                    <p>Unikalne lakierowanie inspirowane amerykańską kulturą.</p>
                  </div>
                  <div className="skill-item">
                    <i className="fas fa-cog"></i>
                    <h4>Tuning Silników</h4>
                    <p>Modyfikacje silników V-Twin i tuning wydajności.</p>
                  </div>
                  <div className="skill-item">
                    <i className="fas fa-motorcycle"></i>
                    <h4>Custom Builds</h4>
                    <p>Tworzenie unikalnych chopper'ów i bobber'ów od podstaw.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="about-image" data-aos="fade-left">
              <img 
                src="/images/garaz.webp" 
                alt="Zdjęcie z garażu Mike'a - warsztat motocyklowy" 
                className="about-garage-image"
              />
            </div>
          </div>
          
          <div className="about-stats" data-aos="fade-up">
            <div className="stat">
              <span className="stat-number">15+</span>
              <span className="stat-label">Lat Doświadczenia</span>
            </div>
            <div className="stat">
              <span className="stat-number">50+</span>
              <span className="stat-label">Zakończonych Projektów</span>
            </div>
            <div className="stat">
              <span className="stat-number">100%</span>
              <span className="stat-label">Pasji</span>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
