import React from "react";
import PropTypes from "prop-types";
import "../assets/NavBar.css";

const NavBar = () => {
    return (
        <header className="menu-bar">
            {/* Message barre haut */}
            <div className="menu-bar__top">
                Livraison Gratuite sur les Commandes Plus de $150
            </div>

            {/* Barre principale */}
            <div className="menu-bar__main">
                {/* Menu principal */}
                <nav className="menu-bar__nav">
                    <ul>
                        <li>
                            <a href="#shop">Shop All</a>
                        </li>
                        <li>
                            <a href="#collection">Basic Collection</a>
                        </li>
                        <li>
                            <a href="#blog">Blog</a>
                        </li>
                        <li>
                            <a href="#about">About</a>
                        </li>
                    </ul>
                </nav>

                {/* Titre central */}
                <div className="menu-bar__title">Apparel</div>

                {/* Actions à droite */}
                <div className="menu-bar__actions">
                    {/* Recherche */}
                    <div className="menu-bar__search">
                        <span role="img" aria-label="search">
                            🔍
                        </span>
                    </div>

                    {/* Compte */}
                    <div className="menu-bar__account">
                        <a href="#account">Account</a>
                    </div>

                    {/* Panier */}
                    <div className="menu-bar__cart">
                        Cart <span className="cart-count">0</span>
                    </div>
                </div>
            </div>
        </header>
    );
};

NavBar.propTypes = {
    darkMode: PropTypes.bool,
};

export default NavBar;
