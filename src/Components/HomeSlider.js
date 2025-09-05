import React, { useRef, useState } from 'react';
import {  useEffect } from "react";
const HomeSlider = ({ sliders = [] }) => {  // Ensure sliders has a default empty array
    const containerRef = useRef(null);
    const [scrollPosition, setScrollPosition] = useState(0);
    const [currentSlide, setCurrentSlide] = useState(0);  // Fix: Define currentSlide state
  
    useEffect(() => {
      if (!sliders || sliders.length === 0) return;  // Fix: Prevent running effect on undefined
  
      // Auto-slide logic
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % sliders.length);
      }, 3000);
  
      return () => clearInterval(timer);
    }, [sliders]);  // Fix: Add dependency on sliders
  
    const goToSlide = (index) => {
      setCurrentSlide(index);
    };
  
    const goToPrevious = () => {
      setCurrentSlide((prev) => (prev - 1 + sliders.length) % sliders.length);
    };
  
    const goToNext = () => {
      setCurrentSlide((prev) => (prev + 1) % sliders.length);
    };
  
    return (
      <section className="mt-8">
        <div className="container relative overflow-hidden rounded-lg">
          {sliders.length > 0 ? (
            <div
              className="relative w-full transition-transform duration-500 ease-in-out"
              style={{
                height: '500px',
                backgroundImage: `url(${sliders[currentSlide]?.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className="lg:py-32 p-12 lg:pl-12 xl:w-2/5 md:w-3/5">
                <span className="inline-block p-2 text-sm align-baseline leading-none rounded-lg bg-yellow-500 text-gray-900 font-semibold">
                  {sliders[currentSlide]?.badge}
                </span>
                <div className="my-7 flex flex-col gap-2">
                  <h2 className="text-gray-900 text-xl lg:text-5xl font-bold leading-tight"></h2>
                  <p className="text-md font-light">
                    {sliders[currentSlide]?.description}
                  </p>
                </div>
                <button className="btn inline-flex items-center gap-x-2 bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300">
                  Shop Now
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M5 12l14 0" />
                    <path d="M13 18l6 -6" />
                    <path d="M13 6l6 6" />
                  </svg>
                </button>
              </div>
            </div>
          ) : (
            <p>Loading slides...</p>
          )}
  
          {/* Navigation Buttons */}
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
  
          {/* Pagination Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {sliders.length > 0 &&
              sliders.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    currentSlide === index ? 'bg-white scale-110' : 'bg-white/50'
                  }`}
                />
              ))}
          </div>
        </div>
      </section>
    );
  };
  
  export default HomeSlider;
  