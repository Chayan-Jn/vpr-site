// FreshersPage.jsx (Updated)
import React, { useState, useEffect, useRef, useMemo } from 'react';
import posterImage1 from './assets/freshers/poster1.png'
import posterImage2 from './assets/freshers/poster2.png'
import posterImage3 from './assets/freshers/poster3.png'
import './css/FreshersPage.css';

const originalPosters = [
  { id: 1, src: posterImage1, title: 'Elegant Night Party' },
  { id: 2, src: posterImage2, title: 'Neon City Freshers' },
  { id: 4, src: posterImage1, title: 'Elegant Night Party II' },
  { id: 3, src: posterImage3, title: 'Retro Future Bash' },
  { id: 5, src: posterImage2, title: 'Neon City Freshers II' },
  { id: 6, src: posterImage3, title: 'Retro Future Bash II' },
  { id: 8, src: posterImage2, title: 'Neon City Freshers III' },
  { id: 9, src: posterImage3, title: 'Retro Future Bash III' },
  { id: 7, src: posterImage1, title: 'Elegant Night Party III' }
];

const transitionDuration = 600;
const clonesCount = 6;


function FreshersPage(){
  const [visibleSlides, setVisibleSlides] = useState(4.5);
  const [currentIndex, setCurrentIndex] = useState(clonesCount);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const sliderTrackRef = useRef(null);
  const posters = useMemo(() => {
    const startClones = originalPosters.slice(-clonesCount);
    const endClones = originalPosters.slice(0, clonesCount);
    return [...startClones, ...originalPosters, ...endClones];
  }, []);
  const [modalSrc, setModalSrc] = useState(null);
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 600) setVisibleSlides(1.2);
      else if (window.innerWidth < 900) setVisibleSlides(2.5);
      else setVisibleSlides(5.5);
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  const slideWidthPercentage = 100 / visibleSlides;

  useEffect(() => {
    if (currentIndex === clonesCount - 1 || currentIndex === posters.length - clonesCount) {
      const timer = setTimeout(() => {
        setIsTransitioning(false);
        if (currentIndex === clonesCount - 1) {
          setCurrentIndex(posters.length - clonesCount - 1);
        } else if (currentIndex === posters.length - clonesCount) {
          setCurrentIndex(clonesCount);
        }
      }, transitionDuration);

      return () => clearTimeout(timer);
    }
  }, [currentIndex, posters.length]);
  
 
  useEffect(() => {
    if (!isTransitioning) {
        
        setTimeout(() => {
            setIsTransitioning(true);
        }, 50);
    }
  }, [isTransitioning]);


  const nextSlide = () => {
    if (!isTransitioning && currentIndex === posters.length - clonesCount) return;
    setCurrentIndex(prev => prev + 1);
  };

  const prevSlide = () => {
    if (!isTransitioning && currentIndex === clonesCount) return; 
    setCurrentIndex(prev => prev - 1);
  };
 

  useEffect(() => {
    const slideInterval = setInterval(nextSlide, 4000);
    return () => clearInterval(slideInterval);
  }, [currentIndex, isTransitioning]); 
  const columns = 3;

  const centerIndex = Math.floor(currentIndex + visibleSlides / 2 -1);
  return (
    <>
      <div className="container">
        <header><h1>OUR NEW POSTER'S</h1></header>
      </div>
      <main>
        <section className="slider-section">
          <div
            ref={sliderTrackRef}
            className="slider-track"
            style={{
              transform: `translateX(-${currentIndex * slideWidthPercentage}%)`,
              transition: isTransitioning ? `transform ${transitionDuration}ms cubic-bezier(0.22, 1, 0.36, 1)` : 'none'
            }}
          >
            {posters.map((poster, index) => {
              const isActive = index === centerIndex+1;
              return (
                <div
                  key={`${poster.id}-${index}`}
                  className={`slide ${isActive ? 'slide-active' : ''}`}
                  onClick={() => setModalSrc(poster.src)}
                >
                  <div className="slide-content">
                    <img src={poster.src} alt={`Poster for ${poster.title}`} />
                  </div>
                </div>
              );
            })}
          </div>
          
          <button onClick={prevSlide} className="slider-nav prev-btn">&lt;</button>
          <button onClick={nextSlide} className="slider-nav next-btn">&gt;</button>
        </section>

       <section className="container poster-grid-container">
      <h2>All POSTERS</h2>
      <div className="grid">
        {originalPosters.map((poster, index) => (
          // 1. Wrap everything in a React.Fragment
          // 2. Move the unique 'key' to the Fragment
          <React.Fragment key={`${poster.id}-grid-${index}`}>
            <div className="grid-item" onClick={() => setModalSrc(poster.src)}>
              <img src={poster.src} alt={`Poster for ${poster.title}`} />
            </div>

            {/* 3. Your conditional logic is correct! It just needed to be inside the Fragment. */}
            {/* This checks if the item is the last one in a row and adds the <hr> */}
            {(index + 1) % columns === 0 && <hr className="row-divider" />}
          </React.Fragment>
        ))}
      </div>
    </section>
      </main>
      {modalSrc && (
        <div className="modal" onClick={() => setModalSrc(null)}>
          <span className="close-button">&times;</span>
          <img className="modal-content" src={modalSrc} alt="Full size" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
      <div className="feedback-section">
      <h2 className="feedback-heading">Feedback</h2>
      
      <div className="testimonial-card">
        <p className="testimonial-author">
          Karan Mehta – Director, Mehta Jewels
        </p>
        <blockquote className="testimonial-text">
          We've worked with agencies before, but Vaid PR brought a different level of personal touch. They didn't just run campaigns, they created experiences that our customers still remember.
        </blockquote>
      </div>
    </div>
    </>
  );
}

export default FreshersPage;