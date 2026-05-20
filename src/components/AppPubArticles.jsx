import React from "react";
import "../assets/AppPubArticles.css";

// Import des images
import grandImage from "../assets/images/pubarticles/grand.jpg";
import image1_1 from "../assets/images/pubarticles/image1_1.webp";
import image1_2 from "../assets/images/pubarticles/image1_2.webp";
import image2_1 from "../assets/images/pubarticles/image2_1.webp";
import image2_2 from "../assets/images/pubarticles/image2_2.webp";

function AppPubArticles() {
    const products = [
        {
            id: 1,
            image: image1_1,
            title: "Phoenix Swim Bottom",
            salePrice: "$6.00",
            oldPrice: "$69.00",
            link: "https://example.com/product1",
        },
        {
            id: 2,
            image: image1_2,
            title: "T-shirt BREEZE V-Neck",
            salePrice: "$48.00",
            oldPrice: "",
            link: "https://example.com/product2",
        },
        {
            id: 3,
            image: image2_1,
            title: "Activewear Set",
            salePrice: "$25.00",
            oldPrice: "$50.00",
            link: "https://example.com/product3",
        },
        {
            id: 4,
            image: image2_2,
            title: "Yoga Pants",
            salePrice: "$30.00",
            oldPrice: "$60.00",
            link: "https://example.com/product4",
        },
    ];

    return (
        <div className="main-container">
            <div className="left-panel">
                <img
                    src={grandImage}
                    alt="Fashion Inspiration"
                    className="left-image"
                />
                <div className="left-text">
                    <h1>Fit Fashion Inspiration</h1>
                    <p>Get Today's Look with Our Activewear Collection!</p>
                    <button className="cta-button">Discover All Looks</button>
                </div>
            </div>

            <div className="right-panel">
                {products.map((product) => (
                    <div key={product.id} className="product-box">
                        <a
                            href={product.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="product-link"
                        >
                            <img
                                src={product.image}
                                alt={product.title}
                                className="product-image"
                            />
                        </a>
                        <div className="product-details">
                            <h3>{product.title}</h3>
                            <div className="price">
                                <span className="sale-price">{product.salePrice}</span>
                                {product.oldPrice && (
                                    <span className="old-price">{product.oldPrice}</span>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default AppPubArticles;
