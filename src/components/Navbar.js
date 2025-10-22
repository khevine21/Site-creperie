import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">Crêpe House</Link>
      <ul className="nav-links">
        <li><Link to="/">Accueil</Link></li>
        <li><Link to="/menu">Menu</Link></li>
        <li><Link to="/reservation">Réservation</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
      <div className="mobile-menu" onClick={toggleMobileMenu}>
        <span className="menu-icon">
          <span></span>
          <span></span>
          <span></span>
        </span>
      </div>
      
      {/* Menu mobile */}
      <div className={`mobile-nav ${isMobileMenuOpen ? 'active' : ''}`}>
        <div className="mobile-nav-content">
          <div className="mobile-nav-header">
            <h3>Menu</h3>
            <button className="close-btn" onClick={closeMobileMenu}>&times;</button>
          </div>
          <ul className="mobile-nav-links">
            <li><Link to="/" onClick={closeMobileMenu}>Accueil</Link></li>
            <li><Link to="/menu" onClick={closeMobileMenu}>Menu</Link></li>
            <li><Link to="/reservation" onClick={closeMobileMenu}>Réservation</Link></li>
            <li><Link to="/contact" onClick={closeMobileMenu}>Contact</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
