import React from 'react';
import ReactDOM from 'react-dom/client';
// Bootstrap 4's CSS is bundled for the base styles, modal and carousel.
// Its JavaScript (and jQuery) is not used; the modal is plain React.
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
