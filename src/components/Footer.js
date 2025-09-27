import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">
              <i className="fas fa-motorcycle"></i>
              <span>Garage Rider</span>
            </div>
            <p>Custom motorcycles z duszą amerykańskich lat 50.</p>
          </div>
          
          <div className="footer-links">
            <h4>Nawigacja</h4>
            <ul>
              <li><Link to="/">Główna</Link></li>
              <li><Link to="/about">O mnie</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/gallery">Galeria</Link></li>
              <li><Link to="/contact">Kontakt</Link></li>
            </ul>
          </div>
          
          <div className="footer-social">
            <h4>Social Media</h4>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="social-link" aria-label="YouTube">
                <i className="fab fa-youtube"></i>
              </a>
              <a href="#" className="social-link" aria-label="Facebook">
                <i className="fab fa-facebook"></i>
              </a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 Garage Rider. Wszystkie prawa zastrzeżone.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
