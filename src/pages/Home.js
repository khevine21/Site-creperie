import React from 'react';
import { Link } from 'react-router-dom';


const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>La crepe comme vous la voulez</h1>
        <p>Déguster nos crepes dans un cadre chaleureux et accueillant<br/> ici vous vous ressentir comme si vous etiez chez vous</p>
        <div className="hero-buttons">
          <Link to="/menu" className="cta-button">
            Voir le menu
          </Link>
          <Link to="/reservation" className="secondary-button">
            Réserver une table
          </Link>
        </div>
      </div>
     
    </section>
  );
};

export default Hero;
