import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/base.css';
import './styles/cockpit.css';
import './styles/widgets.css';
import './styles/conceptMap.css';
import './styles/bonuses.css';
import './styles/mobile.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
