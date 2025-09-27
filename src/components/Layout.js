import { useEffect } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import Navigation from './Navigation';
import Footer from './Footer';

const BackToTop = () => {
  useEffect(() => {
    const handleScroll = () => {
      const backToTop = document.querySelector('.back-to-top');
      if (backToTop) {
        if (window.pageYOffset > 300) {
          backToTop.classList.add('show');
        } else {
          backToTop.classList.remove('show');
        }
      }
    };

    const scrollToTop = () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', handleScroll);
      const backToTop = document.querySelector('.back-to-top');
      if (backToTop) {
        backToTop.addEventListener('click', scrollToTop);
      }

      return () => {
        window.removeEventListener('scroll', handleScroll);
        if (backToTop) {
          backToTop.removeEventListener('click', scrollToTop);
        }
      };
    }
  }, []);

  return (
    <button className="back-to-top" aria-label="Powrót na górę">
      <i className="fas fa-chevron-up"></i>
    </button>
  );
};

const Layout = ({ children }) => {
  return (
    <HelmetProvider>
      <div className="app">
        <Navigation />
        <main className="main-content">
          {children}
        </main>
        <Footer />
        <BackToTop />
      </div>
    </HelmetProvider>
  );
};

export default Layout;
