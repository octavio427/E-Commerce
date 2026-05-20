import React, { useState, useEffect } from 'react';
import '../assets/AppSlideshow.css';

const slideshowDuration = 7000;  // temps de transition de l'image du diaporama

const slidesData = [
  {
    title: "Slide title 1",
    description: "Slide description 1",
    imgSrc: "https://www.alixbdanthenay.fr/wp-content/uploads/2015/07/Indispensable-1.jpg"
  },
  {
    title: "Slide title 2",
    description: "Slide description 2",
    imgSrc: "https://www.alixbdanthenay.fr/wp-content/uploads/2015/07/Indispensable-4-1.jpg"
  },
  {
    title: "Slide title 3",
    description: "Slide description 3",
    imgSrc: "https://www.alixbdanthenay.fr/wp-content/uploads/2016/11/11.jpg"
  },
  {
    title: "Slide title 4",
    description: "Slide description 4",
    imgSrc: "https://www.alixbdanthenay.fr/wp-content/uploads/2016/11/20mars17-sans-typo.jpg"
  }
];

function AppSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [wait, setWait] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      goToNextSlide();
    }, slideshowDuration);

    return () => clearTimeout(timeout);
  }, [activeIndex]);

  const goToNextSlide = (auto = false, previous = false) => {
    if (wait) return;

    setWait(true);
    let newIndex;
    if (previous) {
      newIndex = activeIndex === 0 ? slidesData.length - 1 : activeIndex - 1;
    } else {
      newIndex = activeIndex === slidesData.length - 1 ? 0 : activeIndex + 1;
    }

    setActiveIndex(newIndex);
    setWait(false);
  };

  return (
    <main className="main-content">
      <section className="slideshow">
        <div className="slideshow-inner">
          <div className="slides">
            {slidesData.map((slide, index) => (
              <div key={index} className={`slide ${index === activeIndex ? 'is-active is-loaded' : ''}`}>
                <div className="slide-content">
                  <div className="caption">
                    <div className="title">{slide.title}</div>
                    <div className="text">
                      <p>{slide.description}</p>
                    </div>
                    <a href="#" className="btn">
                      <span className="btn-inner">Learn More</span>
                    </a>
                  </div>
                </div>
                <div className="image-container">
                  <img src={slide.imgSrc} alt={slide.title} className="image" />
                </div>
              </div>
            ))}
          </div>
          <div className="pagination">
            {slidesData.map((_, index) => (
              <div key={index} className={`item ${index === activeIndex ? 'is-active' : ''}`} onClick={() => setActiveIndex(index)}>
                <span className="icon">{index + 1}</span>
              </div>
            ))}
          </div>
          <div className="arrows">
            <div className="arrow prev" onClick={() => goToNextSlide(false, true)}>
              <span className="svg svg-arrow-left">
                <svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="14px" height="26px" viewBox="0 0 14 26" enableBackground="new 0 0 14 26" xmlSpace="preserve">
                  <path d="M13,26c-0.256,0-0.512-0.098-0.707-0.293l-12-12c-0.391-0.391-0.391-1.023,0-1.414l12-12c0.391-0.391,1.023-0.391,1.414,0s0.391,1.023,0,1.414L2.414,13l11.293,11.293c0.391,0.391,0.391,1.023,0,1.414C13.512,25.902,13.256,26,13,26z"/>
                </svg>
              </span>
            </div>
            <div className="arrow next" onClick={() => goToNextSlide(false)}>
              <span className="svg svg-arrow-right">
                <svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="14px" height="26px" viewBox="0 0 14 26" enableBackground="new 0 0 14 26" xmlSpace="preserve">
                  <path d="M1,0c0.256,0,0.512,0.098,0.707,0.293l12,12c0.391,0.391,0.391,1.023,0,1.414l-12,12c-0.391,0.391-1.023,0.391-1.414,0s-0.391-1.023,0-1.414L11.586,13L0.293,1.707c-0.391-0.391-0.391-1.023,0-1.414C0.488,0.098,0.744,0,1,0z"/>
                </svg>
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default AppSlideshow;
