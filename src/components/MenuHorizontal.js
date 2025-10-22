// src/components/MenuHorizontal.js
import React from 'react';
import { Link } from 'react-router-dom';

const specials = [
  {
    name: 'Crêpe Nutella',
    emoji: '🍫',
    description: 'Nutella, bananes, chantilly'
  },
  {
    name: 'Galette Végétarienne',
    emoji: '🥬',
    description: 'Légumes frais, fromage, crème'
  },
  {
    name: 'Crêpe Fruits Rouges',
    emoji: '🍓',
    description: 'Fraises, framboises, chantilly'
  }
];

const MenuHorizontal = () => {
  return (
    <div className="menu-horizontal">
      <h3>✨ Nos coups de cœur</h3>
      <div className="menu-horizontal-items">
        {specials.map((item, index) => (
          <div key={index} className="menu-horizontal-item">
            <span className="emoji">{item.emoji}</span>
            <h4>{item.name}</h4>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
      <Link to="/menu" className="view-menu-link">Voir tout le menu</Link>
    </div>
  );
};

export default MenuHorizontal;
