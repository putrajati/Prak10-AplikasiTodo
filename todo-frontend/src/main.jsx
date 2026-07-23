import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Bootstrap 5 (CSS + JS bundle) dan Bootstrap Icons
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// Custom styles (font Poppins, warna primary, dll)
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);