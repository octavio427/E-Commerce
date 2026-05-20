import React from 'react';
import '../assets/AppBandeauInfo.css';

// Import des images
import stellaTank from '../assets/images/bandeauinfo/image1_1.webp';
import leggingsSwirlCrop from '../assets/images/bandeauinfo/image1_2.webp';
import tokyoTop from '../assets/images/bandeauinfo/image2_1.webp';
import gaiaCropLeggings from '../assets/images/bandeauinfo/image2_2.webp';

const products = [
    {
        id: 1,
        name: 'Stella Tank',
        price: '65,00 $',
        image: stellaTank,
        url: '/product/stella-tank', // URL spécifique
    },
    {
        id: 2,
        name: 'Leggings Swirl Crop',
        price: '84,00 $',
        oldPrice: '166,00 $',
        image: leggingsSwirlCrop,
        onSale: true,
        url: '/product/leggings-swirl-crop', // URL spécifique
    },
    {
        id: 3,
        name: 'Tokyo Top',
        price: '127,00 $',
        image: tokyoTop,
        url: '/product/tokyo-top', // URL spécifique
    },
    {
        id: 4,
        name: 'Gaia Crop Leggings',
        price: '134,00 $',
        image: gaiaCropLeggings,
        url: '/product/gaia-crop-leggings', // URL spécifique
    },
];

const AppBandeauInfo = () => {
    return (
        <div className="container">
            <div className="header">
                <p className="subtitle">EN VEDETTE</p>
                <h1>Hot Picks de la semaine</h1>
                <p className="description">
                    Découvrez nos clients' les meilleurs favoris de la semaine et élevez votre garde-robe de fitness avec nos vêtements de sport les plus vendus.
                </p>
                <a href="#" className="discover-link">Découvrir Plus</a>
            </div>
            <div className="product-grid">
                {products.map((product) => (
                    <div key={product.id} className="product-card">
                        {product.onSale && <span className="badge">Vente</span>}
                        {/* Lien cliquable pour chaque produit */}
                        <a href={product.url} className="product-link">
                            <img src={product.image} alt={product.name} />   
                        </a>
                        <div className="product-info">
                            <h3>{product.name}</h3>
                            <div className="price">
                                {product.onSale ? (
                                    <>
                                        <span className="sale-price">{product.price}</span>
                                        <span className="old-price">{product.oldPrice}</span>
                                    </>
                                ) : (
                                    <span>{product.price}</span>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AppBandeauInfo;