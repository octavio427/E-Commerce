import React from 'react';
import logoCat from '../assets/images/logo_pub/logo_cat.png';
import logoAi from '../assets/images/logo_pub/logo_ai.svg';
// import logoEye from '../assets/images/logo_pub/logo_eye.svg';
import logoGirl from '../assets/images/logo_pub/logo_girl.svg';
// import image1_1 from '../assets/images/bandeauinfo/image1_1.webp';
import '../assets/AppPubSite.css';

function AppPubSite() {
    const logos = [
        { name: "Amiga", url: "https://www.amiga.com", img: logoCat },
        { name: "Stela", url: "https://www.stela.com", img: logoAi },
        // { name: "Johnson & Berg", url: "https://www.johnsonberg.com", img: logoEye },
        { name: "Helen Smith", url: "https://www.helensmith.com", img: logoGirl },
        // { name: "Bart", url: "https://www.bart.com", img: image1_1 },
    ];

    return (
        <div>
            <hr className="full-width-line" />
            <div className="logo-banner">
                {logos.map((logo, index) => (
                    <a
                        key={index}
                        href={logo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="logo-item"
                        >
                        <img src={logo.img} alt={logo.name} className="logo-image" />
                    </a>
                ))}
            </div>
            <hr className="full-width-line" />
        </div>
    );
}

export default AppPubSite;
