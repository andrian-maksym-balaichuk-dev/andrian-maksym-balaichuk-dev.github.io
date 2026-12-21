import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { initScrollBar, initSpotlight } from './effects/background';
import { initEasterEgg } from './effects/easterEgg';

initScrollBar();
initSpotlight();
initEasterEgg();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
