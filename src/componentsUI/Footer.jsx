import React from 'react';
import './Footer.css';
const Footer = () => {
  return (
     <footer className="footer text-white text-center py-4">
      <p className="mb-3">Seguinos en nuestras redes</p>
      <div className="d-flex justify-content-center gap-4 fs-4">
        <a href="https://facebook.com" className="text-white" target="_blank" rel="noopener noreferrer">
          <i className="bi bi-facebook"></i>
        </a>
        <a href="https://twitter.com" className="text-white" target="_blank" rel="noopener noreferrer">
          <i className="bi bi-twitter-x"></i>
        </a>
        <a href="https://instagram.com" className="text-white" target="_blank" rel="noopener noreferrer">
          <i className="bi bi-instagram"></i>
        </a>
        <a href="https://tiktok.com" className="text-white" target="_blank" rel="noopener noreferrer">
          <i className="bi bi-tiktok"></i>
        </a>
        <a href="https://linkedin.com" className="text-white" target="_blank" rel="noopener noreferrer">
          <i className="bi bi-linkedin"></i>
        </a>
      </div>
    </footer>
  );
};

export default Footer;