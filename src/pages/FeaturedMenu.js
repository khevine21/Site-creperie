import React from 'react';

const FeaturedMenu = () => {
  const featuredItems = [
    {
      name: 'Crêpe Nutella',
      description: 'Nutella, bananes et chantilly',
      price: '6,50€',
      image: 'https://i.pinimg.com/736x/f9/4f/9e/f94f9e782ce69f331e5e2ff3035755d3.jpg'
    },
    {
      name: 'Crêpe complète',
      description: 'Jambon, fromage et œufs',
      price: '9,00€',
      image: 'https://i.pinimg.com/736x/f9/4f/9e/f94f9e782ce69f331e5e2ff3035755d3.jpg'
    },
    {
      name: 'Crêpe fruits rouges',
      description: 'Fraises, framboises et chantilly',
      price: '7,00€',
      image: 'https://i.pinimg.com/736x/f9/4f/9e/f94f9e782ce69f331e5e2ff3035755d3.jpg'
    },
    {
      name: 'Crêpe forestière',
      description: 'Champignons et crème fraîche',
      price: '10,50€',
      image: 'https://i.pinimg.com/736x/f9/4f/9e/f94f9e782ce69f331e5e2ff3035755d3.jpg'
    }
  ];

  const menuSections = [
    {
      title: 'Crêpes Sucrées',
      items: featuredItems.filter(item => item.name.includes('Crêpe'))
    },
    {
      title: 'Crêpes viande',
      items: featuredItems.filter(item => item.name.includes('Crêpe'))
    }
  ];

  return (
    <div className="featured-menu">
      <h2>Nos spécialités</h2>
      <div className="menu-sections">
        {menuSections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="menu-section">
            <h3>{section.title}</h3>
            <div className="menu-grid">
              {section.items.map((item, index) => (
                <div key={index} className="menu-item">
                  <div className="menu-item-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="menu-item-content">
                    <h4>{item.name}</h4>
                    <p className="description">{item.description}</p>
                    <p className="price">{item.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedMenu;
