import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const locations = [
  { id: "01", title: "Kyoto, Japan", image: "images/kyoto.webp" },
  { id: "02", title: "Swiss Alps", image: "images/swiss.webp" },
  { id: "03", title: "Santorini, GR", image: "images/santorini.webp" },
  { id: "04", title: "Bali, ID", image: "images/Bali.webp"},
  { id: "05", title: "Amalfi Coast", image: "images/coast.webp" },
  { id: "06", title: "Paris, FR", image: "images/paris.webp" }
];

export default function TopLocations() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useGSAP(() => {
  
    gsap.from(".top-picks-header", {
      x: -100,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%", 
        toggleActions: "play none none none"
      }
    });

    const track = trackRef.current;
    
    
    const getScrollAmount = () => {
      return track.scrollWidth - track.parentElement.offsetWidth;
    };

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        pin: true, 
        scrub: 1,  
        start: "top top",
        end: () => `+=${getScrollAmount()}`, 
        invalidateOnRefresh: true,
      }
    });

    
    tl.to(track, {
      x: () => -getScrollAmount(),
      ease: "none"
    }, 0);

    
    tl.fromTo(".parallax-img", 
      { scale: 1.5, xPercent: -25 }, 
      { scale: 1.5, xPercent: 25, ease: "none" }, 
      0
    );

  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="h-screen w-full bg-white text-black font-sans border-t border-gray-200">
      
      
      <div className="max-w-7xl mx-auto h-full flex flex-col justify-center relative overflow-hidden">
        
      
        <div className="top-picks-header w-full px-6 md:px-20 pt-12 pb-4 relative z-10">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight leading-none">
            Top Picks
          </h2>
          <p className="text-sm md:text-lg font-bold opacity-80 uppercase tracking-widest mt-2">
            Discover The World
          </p>
        </div>

        
        <div className="flex-1 flex items-center w-full relative z-0">
          <div 
            ref={trackRef} 
            className="flex items-center h-full w-max px-[5vw] md:px-[10vw] gap-1 md:gap-3"
          >
            {locations.map((loc) => (
              <div key={loc.id} className="relative flex flex-col items-center">
                
                
                <div className="w-[70vw] md:w-[25vw] h-[55vh] md:h-[60vh] overflow-hidden relative shadow-xl bg-gray-100">
                 
                  <img 
                    src={loc.image} 
                    alt={loc.title} 
                    loading="lazy"
                    className="parallax-img w-full h-full object-cover origin-center"
                  />
                </div>
                
               
                <div className="mt-4 flex flex-col items-center text-center">
                  <span className="text-xs font-bold opacity-50 mb-1">{loc.id}</span>
                  <h3 className="text-xl md:text-2xl font-black uppercase tracking-wide">
                    {loc.title}
                  </h3>
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}