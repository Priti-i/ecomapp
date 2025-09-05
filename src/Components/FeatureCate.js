import React from "react";
import { useState, useEffect, useRef } from "react";
import axios from "axios";
// import {apikey } from "../config/ConstData";
const FeatureCate=()=>{
    const [scrollPosition, setScrollPosition] = useState(0);
     const [categories,setCategories]=useState([]);
     const [isHovered, setIsHovered] = useState(false);
      const containerRef = useRef(null);
      const apikey = "UGFzaHV2YWlkeWFAMjAyMQ==";

    const scroll = (direction) => {
        const container = containerRef.current;
        if (!container) return;
    
        const itemWidth = container.firstChild?.offsetWidth || 0;
        const gap = 16; // gap-4 equals 16px
        const scrollAmount = itemWidth + gap;
        
        let newPosition;
        if (direction === 'next') {
          newPosition = scrollPosition + scrollAmount;
          // Reset to start if we reach the end
          if (newPosition >= container.scrollWidth - container.clientWidth) {
            newPosition = 0;
          }
        } else {
          newPosition = scrollPosition - scrollAmount;
          // Jump to end if we're at the start and going backwards
          if (newPosition < 0) {
            newPosition = container.scrollWidth - container.clientWidth;
          }
        }
        
        container.scrollTo({
          left: newPosition,
          behavior: 'smooth'
        }); 
        setScrollPosition(newPosition);
      };
  
      useEffect(() => {
    
        axios.post("api/Product/main_category_list",
          { },
        {
          headers:{
            "x-api-key":apikey,
          }
        })
        .then((response)=>{
          if(response.data.message==="success")
          {
            setCategories(response.data.result);
            console.log(response.data.result)
          }
          else{
            console.error(response.data.error_msg);
          }
        })
        .catch((error)=>
        {
        console.error(error);
      });
     },[]);

      useEffect(() => {
          let interval;
          
          if (!isHovered) {
            interval = setInterval(() => {
              scroll('next');
            }, 1000);
          }
      
          return () => {
            if (interval) {
              clearInterval(interval);
            }
          };
        }, [scrollPosition, isHovered]);
      
    return(
        <>
        <section className="mt-8">
        <div className="container relative px-4 mx-auto">
          <div className="flex flex-wrap mb-6">
            <div className="w-full">
              <h2 className="text-lg font-semibold">Featured Categories</h2>
            </div>
          </div>
          
          {/* Navigation Buttons */}
          <div className="absolute right-4 top-0 flex space-x-2">
            <button 
              onClick={() => scroll('prev')}
              className="p-2 text-gray-600 hover:text-gray-900 focus:outline-none"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button 
              onClick={() => scroll('next')}
              className="p-2 text-gray-600 hover:text-gray-900 focus:outline-none"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
      
          {/* Slider Container */}
          <div 
            ref={containerRef}
            className="flex overflow-x-auto scrollbar-hide scroll-smooth py-4 gap-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {categories.map((category,) => (
              <div 
                key={category.main_cat_id}
                className="flex-none w-40 sm:w-56 md:w-64 lg:w-48"
              >
                <a href={category.link} className="block">
                  <div className="relative rounded-lg border bg-white border-gray-300 transition duration-300 hover:border-green-600 hover:shadow-md">
                    <div className="py-8 text-center">
                      <img
                        src={category.image}
                        alt={category.title}
                        className="mb-3 mx-auto h-24 w-24 object-contain"
                      />
                      <div className="text-base">{category.title}</div>
                    </div>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
        </>
    );
};
export default FeatureCate;