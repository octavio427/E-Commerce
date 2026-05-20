import React from "react";
import "../assets/AppArticles.css";

// Importation des images locales
import womanImage from "../assets/images/articles_home/women.jpg";
import manImage from "../assets/images/articles_home/man.jpg";
import kidImage from "../assets/images/articles_home/kid.jpg";

const AppArticles = () => {
    const collections = [
        {
        img: womanImage,
        title: "Women",
        link: "#sellers",  //lien vers >>
        },
        {
        img: manImage,
        title: "Men",
        link: "#sellers",
        },
        {
        img: kidImage,
        title: "Kids",
        link: "#sellers",
        },
    ];

    return (
        <section id="collection">
            <div className="collections-container">
                {collections.map((collection, index) => (
                <div key={index} className="collection-content">
                    <a href={collection.link} className="collection-link"></a>
                    <div className="image-wrapper">
                        <img src={collection.img} alt={collection.title} />

                        {/* Bouton */}
                        <div className="img-overlay">
                            <h2>{collection.title}</h2>
                            <button>
                                <a className="img-overlay-inner" href={collection.link}>
                                    SHOP NOW
                                </a>
                            </button>
                        </div>
                    </div>
                </div>
                ))}
            </div>
        </section>
    );
};

export default AppArticles;
