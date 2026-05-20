import React from 'react';
import '../assets/AppNewsLettre.css';



function AppNewsLettre() {
  return (
    <div>
      <div className="newsletter-section">
        <h2>Inscrivez-vous à notre Newsletter</h2>
        <p>
          Restez informé de nos dernières actualités, offres et nouveautés. Entrez votre email ci-dessous :
        </p>
        <form className="newsletter-form">
          <input
            type="email"
            placeholder="Entrez votre email"
            className="newsletter-input"
          />
          <button type="submit" className="newsletter-button">
            S'inscrire
          </button>
        </form>
      </div>
      <div>
      {/* <hr className="full-width-line" /> */}
      </div>
    </div>
  );
}


export default AppNewsLettre;
