// FreshersPage.jsx (Updated)
import React, { useState, useEffect, useRef, useMemo } from 'react';
import posterImage1 from './assets/freshers/poster1.png'
import posterImage2 from './assets/freshers/poster2.png'
import posterImage3 from './assets/freshers/poster3.png'
import './css/FreshersPage.css';

const originalPosters = [
  { id: 1, src: posterImage1, title: 'Elegant Night Party' },
  { id: 2, src: posterImage2, title: 'Neon City Freshers' },
  { id: 3, src: posterImage3, title: 'Retro Future Bash' },
  { id: 4, src: posterImage1, title: 'Elegant Night Party II' },
  { id: 5, src: posterImage2, title: 'Neon City Freshers II' },
  { id: 6, src: posterImage3, title: 'Retro Future Bash II' },
  { id: 7, src: posterImage1, title: 'Elegant Night Party III' },
  { id: 8, src: posterImage2, title: 'Neon City Freshers III' },
];

// --- START: NEW CODE FOR INFINITE LOOP ---
const transitionDuration = 600; // Must match the CSS transition time in ms
const clonesCount = 5; // Number of items to clone on each side. Should be >= visibleSlides
// --- END: NEW CODE FOR INFINITE LOOP ---


function FreshersPage() {
  const [visibleSlides, setVisibleSlides] = useState(4.5);
  // --- START: MODIFIED CODE FOR INFINITE LOOP ---
  const [currentIndex, setCurrentIndex] = useState(clonesCount);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const sliderTrackRef = useRef(null);

  // Memoize the extended array of posters to prevent recalculation on every render
  const posters = useMemo(() => {
    const startClones = originalPosters.slice(-clonesCount);
    const endClones = originalPosters.slice(0, clonesCount);
    return [...startClones, ...originalPosters, ...endClones];
  }, []);
  // --- END: MODIFIED CODE FOR INFINITE LOOP ---

  const [modalSrc, setModalSrc] = useState(null);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 600) setVisibleSlides(1.2);
      else if (window.innerWidth < 900) setVisibleSlides(2.5);
      else setVisibleSlides(4.5);
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const slideWidthPercentage = 100 / visibleSlides;

  // --- START: NEW LOGIC FOR INFINITE LOOP JUMP ---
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

  // Re-enable transition after the jump
  useEffect(() => {
    if (!isTransitioning) {
      // A tiny delay is needed for the browser to FreshersPagely the no-transition style before re-enabling it
      setTimeout(() => {
        setIsTransitioning(true);
      }, 50);
    }
  }, [isTransitioning]);

  // --- END: NEW LOGIC FOR INFINITE LOOP JUMP ---

  // --- START: MODIFIED NAVIGATION LOGIC ---
  const nextSlide = () => {
    if (!isTransitioning && currentIndex === posters.length - clonesCount) return; // Prevent rapid clicking during jump
    setCurrentIndex(prev => prev + 1);
  };

  const prevSlide = () => {
    if (!isTransitioning && currentIndex === clonesCount) return; // Prevent rapid clicking during jump
    setCurrentIndex(prev => prev - 1);
  };
  // --- END: MODIFIED NAVIGATION LOGIC ---

  useEffect(() => {
    const slideInterval = setInterval(nextSlide, 4000);
    return () => clearInterval(slideInterval);
  }, [currentIndex, isTransitioning]); // Depend on currentIndex and isTransitioning

  // --- START: NEW CODE FOR 3D EFFECT ---
  // This calculates which slide is in the center of the viewport
  const centerIndex = Math.floor(currentIndex + visibleSlides / 2 - 1);
  // --- END: NEW CODE FOR 3D EFFECT ---

  return (
    <>
      <div className="container">
        <header><h1>Get ready to make memories that stay forever - Freshparty begins!</h1></header>
      </div>
      <main>
        <section className="slider-section">
          {/* --- START: MODIFIED SLIDER TRACK --- */}
          <div
            ref={sliderTrackRef}
            className="slider-track"
            style={{
              transform: `translateX(-${currentIndex * slideWidthPercentage}%)`,
              transition: isTransitioning ? `transform ${transitionDuration}ms cubic-bezier(0.22, 1, 0.36, 1)` : 'none'
            }}
          >
            {posters.map((poster, index) => {
              // Determine if the slide is the active (center) one
              const isActive = index === centerIndex + 1;
              return (
                <div
                  // --- START: MODIFIED SLIDE ELEMENT ---
                  key={`${poster.id}-${index}`}
                  className={`slide ${isActive ? 'slide-active' : ''}`} // Add 'slide-active' class to the center slide
                  style={{ width: `${slideWidthPercentage}%` }}
                  onClick={() => setModalSrc(poster.src)}
                // --- END: MODIFIED SLIDE ELEMENT ---
                >
                  <div className="slide-content">
                    <img src={poster.src} alt={`Poster for ${poster.title}`} />
                  </div>
                </div>
              );
            })}
          </div>
          {/* --- END: MODIFIED SLIDER TRACK --- */}

          <button onClick={prevSlide} className="slider-nav prev-btn">&lt;</button>
          <button onClick={nextSlide} className="slider-nav next-btn">&gt;</button>
        </section>

        {/* The rest of your component remains the same */}
        <section className="container poster-grid-container">
          <h2>All POSTERS</h2>
          <div className="grid">
            {originalPosters.map((poster, index) => (
              <div key={`${poster.id}-grid-${index}`} className="grid-item" onClick={() => setModalSrc(poster.src)}>
                <img src={poster.src} alt={`Poster for ${poster.title}`} />
              </div>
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
    </>
  );
}

export default FreshersPage;