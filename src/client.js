import { hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

// Hydratacja aplikacji po stronie klienta z BrowserRouter
const container = document.getElementById('root');
hydrateRoot(container, 
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
