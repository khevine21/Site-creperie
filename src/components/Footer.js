import React from 'react';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Crêpe House</h3>
          <p>La crêpe comme vous la voulez</p>
        </div>
        <div className="footer-section">
          <h3>Coordonnées</h3>
          <p style={{ margin: '0.9rem 0' }}>📍 123 Rue de Paris, 75000 Paris</p>
          <p style={{ margin: '0.9rem 0' }}>📞 +33 1 83 25 67 39</p>
          <p style={{ margin: '0.9rem 0' }}>✉️ contact@crepe-house.fr</p>
        </div>
        <div className="footer-section">
          <h3>Horaires</h3>
          <p>🕓 Tous les jours : 12h - 22h</p>
        </div>
        <div className="footer-section">
          <h3>Nos réseaux</h3>
          <div className="social-links">
            <a href="#" className="social-icon facebook-icon">Facebook</a>
            <a href="#" className="social-icon instagram-icon">Instagram</a>
            <a href="#" className="social-icon twitter-icon">Twitter</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2025 Crêpe House. Tous droits réservés.</p>
      </div>
    </footer>
  );
};

export default Footer;
