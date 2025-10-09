import { StaticRouter } from 'react-router-dom';
import App from './App';

const ServerApp = ({ url, context }) => (
  <StaticRouter location={url} context={context}>
    <App />
  </StaticRouter>
);

export default ServerApp;
