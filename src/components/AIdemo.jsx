import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

export default function AiDemo() {
  const sectionRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 60%", 
        toggleActions: "play none none none" 
      }
    });

    
    tl.fromTo(".user-prompt", 
      { opacity: 0, y: 50 }, 
      { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }
    );

  
    
    
    tl.fromTo(".step-1", { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.1 }, "+=0.1")
      .to(".spinner-1", { opacity: 0, scale: 0.5, duration: 0.2 }, "+=0.1") 
      .fromTo(".check-1", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.1, ease: "back.out(2)" }, "<");

  
    tl.fromTo(".step-2", { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.1 }, "+=0.1")
      .to(".spinner-2", { opacity: 0, scale: 0.5, duration: 0.2 }, "+=0.1")
      .fromTo(".check-2", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.1, ease: "back.out(2)" }, "<");

  
    tl.fromTo(".step-3", { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.1 }, "+=0.1")
      .to(".spinner-3", { opacity: 0, scale: 0.5, duration: 0.2 }, "+=0.1")
      .fromTo(".check-3", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.1, ease: "back.out(2)" }, "<");

    
    tl.fromTo(".step-4", { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.1}, "+=0.1")
      .to(".spinner-4", { opacity: 0, scale: 0.5, duration: 0.2 }, "+=0.1") 
      .fromTo(".check-4", { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.1, ease: "back.out(2)" }, "<");

    
    tl.fromTo(".success-msg", 
      { opacity: 0, scale: 0.8 }, 
      { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.5)" },
      "+=0.1"
    );

  }, { scope: sectionRef });

  return (
    <div ref={sectionRef} className="min-h-screen py-20 w-full bg-white text-black font-sans flex items-center justify-center overflow-hidden">
  
      <div className="w-full max-w-3xl px-6 relative">

      
        <div className="text-center mb-12">
          
          <div className="flex justify-center mb-6">
            <Link 
              to="/planner" 
              className="inline-block bg-black text-white px-6 py-2.5 rounded-full font-bold text-sm uppercase tracking-wide hover:bg-gray-800 transition-colors"
            >
              Start Planning
            </Link>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-black/70">
            Not Just A Search Bar.
          </h2>
          <p className="text-xl font-medium mt-2 opacity-80">Watch the AI brain build your trip in real-time.</p>
        </div>

       
        <div className="bg-[#ffffe3] p-6 md:p-10 shadow-2xl relative z-10 rounded-sm border border-gray-200">
          
          {/* User Input */}
          <div className="user-prompt flex justify-end mb-10">
            <div className="bg-black text-[#ffffe3] px-6 py-4 rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl text-lg font-bold shadow-md">
              "Plan a 7-day Japan trip under ₹1 lakh."
            </div>
          </div>

         
          <div className="space-y-4 max-w-lg ml-2">
            
            {/* Step 1 */}
            <div className="step-1 flex items-center gap-4 opacity-0">
              <div className="relative w-6 h-6 flex items-center justify-center shrink-0">
                <svg className="spinner-1 animate-spin absolute w-5 h-5 text-orange-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <svg className="check-1 absolute w-6 h-6 text-green-600 opacity-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <p className="font-bold text-sm md:text-base uppercase tracking-wide opacity-80">Analyzing flights...</p>
            </div>

           
            <div className="step-2 flex items-center gap-4 opacity-0">
              <div className="relative w-6 h-6 flex items-center justify-center shrink-0">
                <svg className="spinner-2 animate-spin absolute w-5 h-5 text-orange-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <svg className="check-2 absolute w-6 h-6 text-green-600 opacity-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <p className="font-bold text-sm md:text-base uppercase tracking-wide opacity-80">Finding hotels...</p>
            </div>

            
            <div className="step-3 flex items-center gap-4 opacity-0">
              <div className="relative w-6 h-6 flex items-center justify-center shrink-0">
                <svg className="spinner-3 animate-spin absolute w-5 h-5 text-orange-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <svg className="check-3 absolute w-6 h-6 text-green-600 opacity-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <p className="font-bold text-sm md:text-base uppercase tracking-wide opacity-80">Checking weather...</p>
            </div>

            
            <div className="step-4 flex items-center gap-4 opacity-0">
              <div className="relative w-6 h-6 flex items-center justify-center shrink-0">
                <svg className="spinner-4 animate-spin absolute w-5 h-5 text-orange-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <svg className="check-4 absolute w-6 h-6 text-green-600 opacity-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <p className="font-bold text-sm md:text-base uppercase tracking-wide opacity-80">Optimizing itinerary...</p>
            </div>

            
            <div className="success-msg opacity-0 pt-6">
              <div className="inline-block bg-black text-[#ffffe3] px-6 py-3 rounded-tr-2xl rounded-bl-2xl rounded-br-2xl shadow-md">
                <p className="font-bold text-lg flex items-center gap-2">
                  <span className="text-xl"></span> Your trip is ready.
                </p>
              </div>
            </div>
            
          </div>
        </div>

      </div>
    </div>
  );
}