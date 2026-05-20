import React from "react";
import "../assets/Footer.css";

// Import des logos de paiement
import VisaLogo from "../assets/images/logo_paiement/logo_visa.png";
import AmericanLogo from "../assets/images/logo_paiement/logo_american.png";
import MastercardLogo from "../assets/images/logo_paiement/master_card.png";
import PaypalLogo from "../assets/images/logo_paiement/logo_paypal.png";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-section">
                <h3>Vêtements</h3>
                <p>
                    Les produits présentés sont uniquement à des fins de démonstration.
                    Les produits réels peuvent être achetés ici :{" "}
                </p>
            </div>
            <div className="footer-section">
                <address>
                    885 Avenue of the Americas
                    <br />
                    New York NY 10001-3457
                    <br />
                    États-Unis
                </address>
                <a href="mailto:info@habillement.com">info@habillement.com</a>
                <div className="payment-icons">
                    <img src={VisaLogo} alt="Visa" />
                    <img src={AmericanLogo} alt="American" />
                    <img src={MastercardLogo} alt="MasterCard" />
                    <img src={PaypalLogo} alt="Paypal_Logo" />
                </div>
            </div>
            <div className="footer-section">
                <h3>Legging</h3>
                <ul>
                    <li>
                        <a href="https://example.com/leggings-swirl-crop" target="_blank" rel="noopener noreferrer">
                            Leggings Swirl Crop
                        </a>
                    </li>
                    <li>
                        <a href="https://example.com/gaia-crop-leggings" target="_blank" rel="noopener noreferrer">
                            Gaia Crop Leggings
                        </a>
                    </li>
                    <li>
                        <a href="https://example.com/chrissie-leggings" target="_blank" rel="noopener noreferrer">
                            Chrissie Leggings
                        </a>
                    </li>
                    <li>
                        <a href="https://example.com/jetsetter-leggings" target="_blank" rel="noopener noreferrer">
                            Jetsetter Leggings
                        </a>
                    </li>
                </ul>
            </div>
            <div className="footer-section">
                <h3>Bras</h3>
                <ul>
                    <li>
                        <a href="https://example.com/lexie-bra" target="_blank" rel="noopener noreferrer">
                            Lexie Bra
                        </a>
                    </li>
                    <li>
                        <a href="https://example.com/juno-square-cou" target="_blank" rel="noopener noreferrer">
                            Juno Square Cou
                        </a>
                    </li>
                    <li>
                        <a href="https://example.com/breeze-v-neck" target="_blank" rel="noopener noreferrer">
                            T-shirt BREEZE V-Neck
                        </a>
                    </li>
                    <li>
                        <a href="https://example.com/julie-bra" target="_blank" rel="noopener noreferrer">
                            Julie Bra
                        </a>
                    </li>
                </ul>
            </div>
            <div className="footer-section">
                <h3>Hauts</h3>
                <ul>
                    <li>
                        <a href="https://example.com/stella-tank" target="_blank" rel="noopener noreferrer">
                            Stella Tank
                        </a>
                    </li>
                    <li>
                        <a href="https://example.com/tokyo-top" target="_blank" rel="noopener noreferrer">
                            Tokyo Top
                        </a>
                    </li>
                    <li>
                        <a href="https://example.com/remy-ribbed-haut" target="_blank" rel="noopener noreferrer">
                            Remy Ribbed Haut à Une épaule
                        </a>
                    </li>
                    <li>
                        <a href="https://example.com/axel-ribbed-tank" target="_blank" rel="noopener noreferrer">
                            Axel Ribbed Tank
                        </a>
                    </li>
                </ul>
            </div>
            <div className="footer-section">
                <h3>Définit</h3>
                <ul>
                    <li>
                        <a href="https://example.com/infinity-bra" target="_blank" rel="noopener noreferrer">
                            Infinity Bra
                        </a>
                    </li>
                    <li>
                        <a href="https://example.com/breeze-tank" target="_blank" rel="noopener noreferrer">
                            Breeze Tank
                        </a>
                    </li>
                    <li>
                        <a href="https://example.com/malibu-tee" target="_blank" rel="noopener noreferrer">
                            Malibu Tee
                        </a>
                    </li>
                    <li>
                        <a href="https://example.com/grace-bra-top" target="_blank" rel="noopener noreferrer">
                            Grace Bra Top
                        </a>
                    </li>
                </ul>
            </div>
        </footer>
    );
}

export default Footer;
