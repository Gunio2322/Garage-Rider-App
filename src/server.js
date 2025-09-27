import { StaticRouter } from 'react-router-dom/server';
import App from './App';

// Wrapper dla Server-Side Rendering
const ServerApp = ({ url, context }) => {
  return (
    <StaticRouter location={url} context={context}>
      <App />
    </StaticRouter>
  );
};

export default ServerApp;
