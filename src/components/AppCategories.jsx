import React from "react";
// import React, { useState, useEffect } from 'react';
import SearchIcon from "@mui/icons-material/Search";
// import styles from "../asset/AppCategories.scss";
// import "../assets/AppCategories.module.scss";
import styles from "../assets/AppCategories.module.scss"; // Assurez-vous que le chemin d'importation est correct


// Importation des images locales 
import image1_1 from "../assets/images/categorie/image1_1.webp"; 
import image1_2 from "../assets/images/categorie/image1_2.webp"; 
import image2_1 from "../assets/images/categorie/image2_1.webp"; 
import image2_2 from "../assets/images/categorie/image2_2.webp"; 
import image3_1 from "../assets/images/categorie/image3_1.webp"; 
import image3_2 from "../assets/images/categorie/image3_2.webp"; 
import image4_1 from "../assets/images/categorie/image4_1.webp"; 
import image4_2 from "../assets/images/categorie/image4_2.webp";

const AppCategories = () => {
  const products = [
    {
      images: [image1_1, image1_2],
      alt: "face mask with turma da monica stickers",
      name: "Turma da Monica Stickers", 
      link: "https://example.com/turma-da-monica-stickers",
      description: "Haut"
    },
    {
      images: [image2_1, image2_2],
      alt: "face mask with the words 'sou uma cat person'",
      name: "Sou Uma Cat Person", 
      link: "https://example.com/sou-uma-cat-person",
      description: "Bas"
    },
    {
      images: [image3_1, image3_2],
      alt: "face mask with many small images of monica waering sunglasses",
      name: "Monica Sunglasses", 
      link: "https://example.com/monica-sunglasses",
      description: "Chaussures"
    },
    {
      images: [image4_1, image4_2],
      alt: "face mask showing Monica irritated with Cebolinha",
      name: "Monica Irritated with", 
      link: "https://example.com/monica-irritated",
      description: "Accessoires"
    },
  ];

  return (


    
    <div className={styles.container}>

      {/* <div className="TextCategorie">
        <p>Les tendances incontournables    <a href="#">Voir toute la collection</a></p>  
      </div> */}
      <div className={styles.TextCategorie}> 
        <p>Les tendances incontournables   </p> 
        <div>
          <a href="#"> Voir toute la collection</a>   
        </div>
        
      </div>

      {products.map((product, index) => (
        <div key={index} className={styles["product-container"]}>
          <div className={styles["product-images"]}>
            {product.images.map((src, idx) => (
              <img key={idx} src={src} alt={product.alt} />
            ))}
          </div>
          {/* <a href={product.link} className={styles["product-see-details"]}> 
            <SearchIcon /> 
            <span>{product.name}</span> 
          </a> */}

          <div className={styles["product-name"]}>{product.description}</div>
          {/* <div className={styles["product-see-details"]}>
            <SearchIcon />
            <span>MORE DETAILS</span>
          </div> */}

          {/* <span className={styles["product-new"]}>NEW</span> */}
        </div>
      ))}
    </div>
  );
};

export default AppCategories;