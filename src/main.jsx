import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { initScrollBar, initCodeSpace } from './effects/background';

initScrollBar();
initCodeSpace();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
