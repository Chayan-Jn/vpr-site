import React, { useState, useEffect, useRef } from 'react'
import { FaPause, FaPlay, FaSlidersH, FaTh, FaChevronLeft, FaChevronRight, FaCode } from 'react-icons/fa'

import './css/PortfolioPage.css'



import image12 from './assets/portfolio/image_12.png'
import image13 from './assets/portfolio/image_13.png'
import image14 from './assets/portfolio/image_14.jpg'
import image15 from './assets/portfolio/image_15.jpg'
import image16 from './assets/portfolio/image_16.jpg'
import image17 from './assets/portfolio/image_17.png'
import image18 from './assets/portfolio/image_18.png'
import image19 from './assets/portfolio/image_19.png'
import image20 from './assets/portfolio/image_20.png'
import image21 from './assets/portfolio/image_21.png'
import image22 from './assets/portfolio/image_22.png'
import image23 from './assets/portfolio/image_23.png'
import image24 from './assets/portfolio/image_24.png'
import image25 from './assets/portfolio/image_25.png'

const Portfolio = () => {

    useEffect(() => {
        const link = document.createElement('link')
        link.rel = 'stylesheet'
        link.href = new URL('./css/PortfolioTailwind.css', import.meta.url).href
        link.id = 'portfolio-style'
        document.head.appendChild(link)
      
        return () => {
          const existing = document.getElementById('portfolio-style')
          if (existing) existing.remove()
        }
      }, [])
      
  return (
    <div className="min-h-screen bg-gray-50 ">
      <ClientWorksSection />
      <BinaryRecruitmentSection />
      <MenuDesignSection />
    </div>
  )
}

// ✅ Client Works Section
const ClientWorksSection = () => {
  const [previewImage, setPreviewImage] = useState(null)

  useEffect(() => {
    document.body.style.overflow = previewImage ? 'hidden' : 'auto'
  }, [previewImage])

  return (
    <section className="relative bg-linear-to-b from-purple-900 via-purple-700 to-white py-20 overflow-hidden">
      <div className="absolute inset-0 opacity-10 animate-pulse"
        style={{
          backgroundImage: `url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><path d='M30,30 Q50,10 70,30 T90,50 T70,70 T50,90 T30,70 T10,50 T30,30 Z' fill='none' stroke='%23c4a1ff' stroke-width='2'/></svg>")`,
          backgroundSize: '120px 120px'
        }}
      />

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-center mb-12 text-center lg:text-left">
          <h1 className="text-4xl md:text-5xl font-extrabold text-purple font-serif mb-6 lg:mb-0 tracking-wide drop-shadow-lg">
            Client Works
          </h1>
          <img
            src={image13}
            alt="Vet N Pet Logo"
            className="w-32 md:w-44 transition-transform duration-500 hover:scale-110 hover:rotate-3 drop-shadow-xl"
          />
        </div>

        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-purple relative inline-block pb-3">
            Vet N Pet
            <span className="absolute bottom-0 left-0 w-full h-1 bg-linear-to-r from-purple-400 to-purple-600 rounded-full"></span>
          </h2>
          <p className="text-purple text-lg mt-4 max-w-2xl mx-auto">
            A modern, intuitive, and responsive web solution designed for pet lovers and veterinary professionals.
          </p>
        </div>

        <div className="relative flex justify-center items-center group">
          <div
            className="relative w-full max-w-6xl overflow-hidden rounded-2xl shadow-2xl transform transition-all duration-700 hover:scale-[1.02] hover:shadow-purple-500/40 cursor-pointer"
            onClick={() => setPreviewImage(image12)}
          >
            <img
              src={image12}
              alt="Vet N Pet Combined Works"
              className="w-full h-auto object-contain rounded-2xl transition-all duration-700 ease-in-out group-hover:brightness-110 group-hover:contrast-110"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
          </div>
          <div className="absolute -bottom-8 right-10 w-28 h-28 bg-purple-400/30 blur-3xl rounded-full animate-pulse hidden md:block"></div>
        </div>
      </div>

      {previewImage && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex justify-center items-center p-4">
          <button
            className="absolute top-5 right-8 text-white text-4xl font-bold bg-black/60 px-3 py-1 rounded-full"
            onClick={() => setPreviewImage(null)}
          >
            &times;
          </button>
          <img
            src={previewImage}
            alt="Preview"
            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
          />
        </div>
      )}
    </section>
  )
}

// ✅ Binary Recruitment Section
const BinaryRecruitmentSection = () => {
  const [currentView, setCurrentView] = useState('slider')
  const [isPlaying, setIsPlaying] = useState(true)
  const [previewImage, setPreviewImage] = useState(null)
  const scrollRef = useRef(null)
  const animationRef = useRef(null)
  const scrollSpeed = 1

  const slides = [
    { id: 1, src: image14 },
    { id: 2, src: image15 },
    { id: 3, src: image16 },
    { id: 4, src: image17 },
    { id: 5, src: image18 },
    { id: 6, src: image19 },
    { id: 7, src: image20 },
    { id: 8, src: image21 },
    { id: 9, src: image22 }
  ]

  const loopSlides = [...slides, ...slides]

  useEffect(() => {
    const scrollContainer = scrollRef.current
    const smoothScroll = () => {
      if (scrollContainer && isPlaying) {
        scrollContainer.scrollLeft += scrollSpeed
        if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth / 2) {
          scrollContainer.scrollLeft = 0
        }
      }
      animationRef.current = requestAnimationFrame(smoothScroll)
    }
    animationRef.current = requestAnimationFrame(smoothScroll)
    return () => cancelAnimationFrame(animationRef.current)
  }, [isPlaying])

  return (
    <section className="relative min-h-screen bg-linear-to-b from-purple-900 via-purple-700 to-white py-10 overflow-hidden">
      <div className="absolute inset-0 opacity-10 animate-pulse"
        style={{
          backgroundImage: `url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><path d='M30,30 Q50,10 70,30 T90,50 T70,70 T50,90 T30,70 T10,50 T30,30 Z' fill='none' stroke='%23c4a1ff' stroke-width='2'/></svg>")`,
          backgroundSize: '120px 120px'
        }}
      />
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <h1 className="text-5xl font-bold text-purple text-center mb-10 ">
          Binary Recruitment Posters
        </h1>

        <div className="flex justify-center gap-4 mb-8">
          <button onClick={() => setCurrentView('slider')}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${currentView === 'slider' ? 'bg-purple-600 text-purple' : 'bg-white text-purple-600 border-2 border-purple-600'} hover:translate-y-[-3px] hover:shadow-lg`}>
            <FaSlidersH /> Slider View
          </button>
          <button onClick={() => setCurrentView('grid')}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${currentView === 'grid' ? 'bg-purple-600 text-purple' : 'bg-white text-purple-600 border-2 border-purple-600'} hover:translate-y-[-3px] hover:shadow-lg`}>
            <FaTh /> Grid View
          </button>
        </div>

        {currentView === 'slider' ? (
          <div ref={scrollRef}
            className="flex gap-8 overflow-x-hidden px-2 py-6 relative scroll-smooth"
            onMouseEnter={() => setIsPlaying(false)}
            onMouseLeave={() => setIsPlaying(true)}>
            {loopSlides.map((slide, index) => (
              <div key={`${slide.id}-${index}`} onClick={() => setPreviewImage(slide.src)}
                className="shrink-0 w-[500px] h-[600px] bg-linear-to-b from-purple-800 to-purple-900 rounded-3xl overflow-hidden shadow-2xl relative transition-transform duration-500 hover:scale-105">
                <img src={slide.src} alt="Poster" className="w-full h-full object-cover rounded-3xl" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {slides.map(slide => (
              <div key={slide.id} onClick={() => setPreviewImage(slide.src)}
                className="bg-linear-to-b from-purple-800 to-purple-900 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-500">
                <img src={slide.src} alt="Poster" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        )}
      </div>

      {previewImage && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex justify-center items-center z-50"
          style={{ backdropFilter: 'blur(2px)' }}>
          {document.body.style.overflow = 'hidden'}
          <div className="relative max-w-5xl w-full max-h-[90vh] p-4 flex items-center justify-center">
            <button className="absolute top-4 right-6 text-white text-4xl font-bold bg-black/50 rounded-full px-3 py-1"
              onClick={() => {
                setPreviewImage(null)
                document.body.style.overflow = 'auto'
              }}>
              &times;
            </button>
            <img src={previewImage} alt="Preview" className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-xl" />
          </div>
        </div>
      )}
    </section>
  )
}

// ✅ Menu Design Section
const MenuDesignSection = () => {
  const [selectedImage, setSelectedImage] = useState(null)
  const menuItems = [
    { id: 1, src: image23 },
    { id: 2, src: image24 },
    { id: 3, src: image25 }
  ]

  return (
    <section className="relative min-h-screen bg-linear-to-b from-purple-900 via-purple-700 to-white py-16 overflow-hidden">
      <div className="absolute inset-0 opacity-10 animate-pulse"
        style={{
          backgroundImage: `url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><path d='M30,30 Q50,10 70,30 T90,50 T70,70 T50,90 T30,70 T10,50 T30,30 Z' fill='none' stroke='%23c4a1ff' stroke-width='2'/></svg>")`,
          backgroundSize: '120px 120px'
        }}
      />

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <h1 className="text-5xl font-bold text-purple mb-12 text-shadow-lg animate-fade-in-down">
          Restaurants Menu Design
        </h1>

        <div className="flex flex-col lg:flex-row justify-between gap-8 mb-8">
          {menuItems.slice(0, 2).map(item => (
            <div key={item.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:translate-y-[-8px] hover:shadow-2xl flex-1 relative group cursor-pointer"
              onClick={() => setSelectedImage(item.src)}>
              <img src={item.src} alt="Menu" className="w-full h-auto object-cover rounded-2xl transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-purple-700/30 opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <div className="bg-white rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:translate-y-[-8px] hover:shadow-2xl w-full lg:w-1/2 relative group cursor-pointer"
            onClick={() => setSelectedImage(menuItems[2].src)}>
            <img src={menuItems[2].src} alt="Menu" className="w-full h-auto object-cover rounded-2xl transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-purple-700/30 opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
          </div>
        </div>
      </div>

      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex justify-center items-center z-50"
          style={{ backdropFilter: 'blur(2px)' }}>
          {document.body.style.overflow = 'hidden'}
          <div className="relative max-w-5xl w-full max-h-[90vh] p-4 flex items-center justify-center">
            <button className="absolute top-4 right-6 text-white text-4xl font-bold bg-black/50 rounded-full px-3 py-1"
              onClick={() => {
                setSelectedImage(null)
                document.body.style.overflow = 'auto'
              }}>
              &times;
            </button>
            <img src={selectedImage} alt="Preview" className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-xl" />
          </div>
        </div>
      )}
    </section>
  )
}

export default Portfolio
