import React from 'react';
import Footer from '../components/Footer';

const Menu = () => {
  const crepes = [
    {
      name: 'Crêpe Nutella',
      description: 'Nutella, chantilly',
      price: '4,50€'
    },
    {
      name: 'Crêpe Fruits Rouges',
      description: 'cerises, framboises et miel',
      price: '5,50€'
    },
    {
      name: 'Crêpe au thon',
      description: 'Thon, fromage et œufs',
      price: '5,50€'
    },
    {
      name: 'Crêpe au fromage',
      description: 'Fromage râpé et crème fraîche',
      price: '6,50€'
    }
  ];

  const crepesViande = [
    {
      name: 'Crêpe Complète',
      description: 'Jambon, fromage et œufs',
      price: '6,50€'
    },
    {
      name: 'Crêpe Forestière',
      description: 'Champignons et crème fraîche',
      price: '8,50€'
    },
    {
      name: 'Crêpe Fromage',
      description: 'Fromage râpé et crème fraîche',
      price: '8,50€'
    },
    {
      name: 'Crêpe Végétarienne',
      description: 'Légumes du marché',
      price: '6,50€'
    }
  ];

  return (
    <div className="menu-page">
      <section className="menu-section">
        <h2>Crêpes Sucrées</h2>
        <div className="menu-grid">
          {crepes.map((crepe, index) => (
            <div key={index} className="menu-item">
              <div className="menu-image">
                <img 
                  src="https://lavietrepidantedetwinsribbons.fr/wp-content/uploads/2013/02/1200x600-crepe-bleu-blanc-rouge-crepe-14-juillet.jpg" 
                  alt={crepe.name}
                />
              </div>
              <div className="menu-content">
                <h3>{crepe.name}</h3>
                <p>{crepe.description}</p>
                <span className="price">{crepe.price}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="menu-section">
        <h2>Crêpes Salées</h2>
        <div className="menu-grid">
          {crepesViande.map((crepe, index) => (
            <div key={index} className="menu-item">
              <div className="menu-image">
                <img 
                  src="https://i.pinimg.com/736x/f9/4f/9e/f94f9e782ce69f331e5e2ff3035755d3.jpg" 
                  alt={crepe.name}
                />
              </div>
              <div className="menu-content">
                <h3>{crepe.name}</h3>
                <p>{crepe.description}</p>
                <span className="price">{crepe.price}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Menu;
