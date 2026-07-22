import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

export default function CtaSection() {
  const sectionRef = useRef(null);

  useGSAP(() => {

    gsap.to(".bg-image", {
      scale: 1.15,
      duration: 9, 
      repeat: -1, 
      yoyo: true, 
      ease: "sine.inOut"
    });

   
    gsap.fromTo(".cta-item",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 2,
        stagger: 0.15, 
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 50%",
        }
      }
    );

    
    gsap.to(".bounce-arrow", {
      y: 12,
      repeat: -1, 
      yoyo: true, 
      ease: "power1.inOut",
      duration: 1
    });

  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="relative min-h-screen w-full max-w-7xl mx-auto bg-black/40 text-[#111111] font-sans flex flex-col items-center justify-center overflow-hidden mt-20 md:mt-30">

     
      <div className="absolute top-0 left-0 w-full h-[50vh] bg-linear-to-b from-white to-transparent z-20 pointer-events-none"></div>

      
      <div className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden pointer-events-none">
        <img
          src="images/cta.webp"
          alt="Mountains"
          className="bg-image w-full h-full object-cover opacity-50" 
        />
        <div className="absolute inset-0 bg-black/5"></div>
      </div>

      
      <div className="relative z-30 flex flex-col items-center text-center max-w-4xl mx-auto px-6">
        
        <div className="cta-item text-4xl md:text-5xl mb-6">
          ✈️
        </div>
        
        <h2 className="cta-item text-5xl md:text-7xl font-black uppercase tracking-tighter leading-tight">
          Ready for your <br /> next journey?
        </h2>
        
        <p className="cta-item text-lg md:text-xl font-medium mt-6 mb-10 opacity-80 leading-relaxed max-w-2xl mx-auto">
          AI creates personalized itineraries, <br className="hidden md:block"/>
          finds the best flights, <br className="hidden md:block"/>
          suggests hidden gems, <br className="hidden md:block"/>
          and keeps everything in one place.
        </p>

        <Link
          to="/planner"
          className="cta-item bg-[#111111] text-[#FFFFFF] px-10 py-5 rounded-full text-sm md:text-base font-bold uppercase tracking-widest hover:bg-[#ee904d] transition-colors duration-300 flex items-center gap-3 shadow-lg"
        >
          Start Planning <span>→</span>
        </Link>

       
        <div className="cta-item mt-5 text-2xl md:text-3xl opacity-50">
          <div className="bounce-arrow inline-block">
            ↓
          </div>
        </div>

      </div>

      <div className="absolute bottom-4 w-full text-center z-30 flex flex-col items-center justify-center">
        <p className="text-xs md:text-sm font-bold uppercase tracking-widest text-[#111111] opacity-80">
          &copy; {new Date().getFullYear()} Wanderlust. All rights reserved.
        </p>
        <p className="text-[10px] md:text-xs font-semibold tracking-widest mt-1.5 text-[#111111]">
          Designed & Developed by <span className='underline font-bold text-[15px] opacity-100'>Satyam katiyar</span>
        </p>
      </div>

    </section>
  );
}