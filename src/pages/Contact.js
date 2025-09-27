import { useState, useEffect } from 'react';
import Head from '../components/Head';
import Layout from '../components/Layout';

const ContactInfo = ({ icon, title, info, delay = 0 }) => (
  <div className="contact-info-item" data-aos="fade-up" data-aos-delay={delay}>
    <div className="contact-icon">
      <i className={icon}></i>
    </div>
    <div className="contact-details">
      <h3>{title}</h3>
      <p>{info}</p>
    </div>
  </div>
);

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState('');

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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('sending');

    // Symulacja wysyłania formularza
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setFormStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      setTimeout(() => {
        setFormStatus('');
      }, 3000);
    } catch (error) {
      setFormStatus('error');
      setTimeout(() => {
        setFormStatus('');
      }, 3000);
    }
  };

  const contactInfoData = [
    {
      icon: "fas fa-map-marker-alt",
      title: "Lokalizacja",
      info: "Warsztat Garage Rider\nul. Route 66 12\n00-001 Warszawa"
    },
    {
      icon: "fas fa-phone",
      title: "Telefon",
      info: "+48 123 456 789\nPon - Pt: 9:00 - 18:00\nSob: 10:00 - 15:00"
    },
    {
      icon: "fas fa-envelope",
      title: "Email",
      info: "contact@garage-rider.pl\nprojects@garage-rider.pl\ninfo@garage-rider.pl"
    },
    {
      icon: "fas fa-clock",
      title: "Godziny Pracy",
      info: "Poniedziałek - Piątek: 9:00 - 18:00\nSobota: 10:00 - 15:00\nNiedziela: Zamknięte"
    }
  ];

  return (
    <Layout>
      <Head
        title="Kontakt - Garage Rider"
        description="Skontaktuj się z Garage Rider. Projekty custom, restauracje i doradztwo w świecie amerykańskich motocykli."
      />

      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <div className="page-header-content" data-aos="fade-up">
            <h1 className="page-title">Kontakt</h1>
            <p className="page-subtitle">Porozmawiajmy o Twoim projekcie marzeń</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact page-section">
        <div className="container">
          <div className="contact-content">
            {/* Contact Info */}
            <div className="contact-info">
              <div className="section-header" data-aos="fade-up">
                <h2>Informacje Kontaktowe</h2>
                <p>Gotowy na realizację Twojego American Dream? Napisz do nas!</p>
              </div>
              
              <div className="contact-info-grid">
                {contactInfoData.map((item, index) => (
                  <ContactInfo
                    key={index}
                    {...item}
                    delay={index * 100}
                  />
                ))}
              </div>

              <div className="social-links" data-aos="fade-up" data-aos-delay="400">
                <h3>Śledź nas</h3>
                <div className="social-icons">
                  <a href="#" className="social-link">
                    <i className="fab fa-instagram"></i>
                  </a>
                  <a href="#" className="social-link">
                    <i className="fab fa-facebook"></i>
                  </a>
                  <a href="#" className="social-link">
                    <i className="fab fa-youtube"></i>
                  </a>
                  <a href="#" className="social-link">
                    <i className="fab fa-tiktok"></i>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-container">
              <div className="section-header" data-aos="fade-up">
                <h2>Napisz do Nas</h2>
                <p>Opowiedz nam o swoim projekcie. Odpowiemy w ciągu 24 godzin.</p>
              </div>

              <form className="contact-form" onSubmit={handleSubmit} data-aos="fade-up" data-aos-delay="200">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Imię i Nazwisko *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      disabled={formStatus === 'sending'}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      disabled={formStatus === 'sending'}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Temat</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    disabled={formStatus === 'sending'}
                  >
                    <option value="">Wybierz temat</option>
                    <option value="custom-build">Custom Build</option>
                    <option value="restauracja">Restauracja</option>
                    <option value="konsultacje">Konsultacje</option>
                    <option value="czesci">Części i Akcesoria</option>
                    <option value="inne">Inne</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Wiadomość *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="6"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Opowiedz nam o swoim projekcie, jakie masz plany i oczekiwania..."
                    required
                    disabled={formStatus === 'sending'}
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={formStatus === 'sending'}
                >
                  {formStatus === 'sending' ? (
                    <>
                      <i className="fas fa-spinner fa-spin"></i>
                      Wysyłanie...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-paper-plane"></i>
                      Wyślij Wiadomość
                    </>
                  )}
                </button>

                {formStatus === 'success' && (
                  <div className="form-status success">
                    <i className="fas fa-check"></i>
                    Wiadomość została wysłana! Odpowiemy w ciągu 24 godzin.
                  </div>
                )}

                {formStatus === 'error' && (
                  <div className="form-status error">
                    <i className="fas fa-exclamation-triangle"></i>
                    Wystąpił błąd. Spróbuj ponownie lub napisz bezpośrednio na email.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
