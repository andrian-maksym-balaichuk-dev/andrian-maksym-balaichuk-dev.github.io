import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { initScrollBar, initCodeBackground } from './effects/background';

initScrollBar();
initCodeBackground();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
