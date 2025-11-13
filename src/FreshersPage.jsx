// FreshersPage.jsx (Updated)
import React, { useState, useEffect, useRef, useMemo } from 'react';
import posterImage1 from './assets/freshers/poster1.png'
import posterImage2 from './assets/freshers/poster2.png'
import posterImage3 from './assets/freshers/poster3.png'
import posterImage4 from './assets/freshers/poster4.jpeg'
import posterImage5 from './assets/freshers/poster5.jpeg'
import posterImage6 from './assets/freshers/poster6.jpeg'
import './css/FreshersPage.css';

// This is our original data. It remains unchanged.
const originalPosters = [
  { id: 1, src: posterImage1, title: 'Elegant Night Party' },
  { id: 2, src: posterImage2, title: 'Neon City Freshers' },
  { id: 3, src: posterImage3, title: 'Retro Future Bash' },
  { id: 4, src: posterImage4, title: 'Freshers at a college' },
  { id: 5, src: posterImage5, title: 'at night show' },
    { id: 6, src: posterImage6, title: 'enjoy the day' }
];

function FreshersPage(){
  // MODIFIED: All complex state for the slider is removed.
  // We only keep the state for the modal pop-up.
  const [modalSrc, setModalSrc] = useState(null);

  // MODIFIED: To create the seamless loop, we simply duplicate the array of posters.
  // The CSS animation will handle the rest.
  const posters = useMemo(() => {
    return [...originalPosters, ...originalPosters];
  }, []);

  // REMOVED: All useEffects and functions like nextSlide/prevSlide are gone.
  // The component is now much cleaner and more performant.

  const columns = 3;

  return (
    <>
      <div className="container">
        <header>
          <h1>OUR NEW POSTER'S</h1>
        </header>
      </div>
      <main>
        <section className="slider-section">
          {/* MODIFIED: The slider track no longer needs inline styles. 
              CSS handles all the animation. */}
          <div className="slider-track">
            {posters.map((poster, index) => (
              <div
                // Use a combination of id and index for a unique key
                key={`${poster.id}-${index}`}
                // MODIFIED: The active class is removed. All slides are styled the same.
                className="slide"
                onClick={() => setModalSrc(poster.src)}
              >
                <div className="slide-content">
                  <img src={poster.src} alt={`Poster for ${poster.title}`} />
                </div>
              </div>
            ))}
          </div>
          {/* The navigation buttons have been removed from the JSX */}
        </section>

        {/* --- THE REST OF YOUR COMPONENT IS UNCHANGED --- */}
        <section className="container poster-grid-container">
          <h2>All POSTERS</h2>
          <div className="grid">
            {originalPosters.map((poster, index) => (
              <React.Fragment key={`${poster.id}-grid-${index}`}>
                <div
                  className="grid-item"
                  onClick={() => setModalSrc(poster.src)}
                >
                  <img src={poster.src} alt={`Poster for ${poster.title}`} />
                </div>
                {(index + 1) % columns === 0 && <hr className="row-divider" />}
              </React.Fragment>
            ))}
          </div>
        </section>
      </main>

      {modalSrc && (
        <div className="modal" onClick={() => setModalSrc(null)}>
          <span className="close-button">&times;</span>
          <img
            className="modal-content"
            src={modalSrc}
            alt="Full size"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      <div className="feedback-section">
        <h2 className="feedback-heading">Feedback</h2>
        <div className="testimonial-card">
          <p className="testimonial-author">
            Karan Mehta – Director, Mehta Jewels
          </p>
          <blockquote className="testimonial-text">
            We've worked with agencies before, but Vaid PR brought a different
            level of personal touch. They didn't just run campaigns, they created
            experiences that our customers still remember.
          </blockquote>
        </div>
      </div>
    </>
  );
}

export default FreshersPage;