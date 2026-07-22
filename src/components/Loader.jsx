import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React, { useRef } from 'react'

const Loader = ({ onComplete }) => {
  const loaderRef = useRef(null);

  useGSAP(() => {
   
    const tl = gsap.timeline({
      onComplete: () => {
        if (onComplete) onComplete(); 
      }
    });

   
    tl.to(".fill-overlay", {
      height: "100%",
      duration: 2.5,
      ease: "power3.inOut"
    });

   
    tl.to(".logo-wrapper", {
      opacity: 0,
      duration: 0.5,
      ease: "power2.out"
    });


    tl.to(".grid1", {
      xPercent: -100,
      duration: 0.8,
      stagger: {
        each: 0.1,
        from: "random"
      }
    }, "curtain");

    tl.to(".grid2", {
      xPercent: 100,
      duration: 0.8,
      stagger: {
        each: 0.1,
        from: "random"
      }
    }, "curtain");

  }, { scope: loaderRef });

  return (

    <div ref={loaderRef} className='fixed inset-0 z-9999 h-screen w-full flex bg-transparent overflow-hidden pointer-events-none'>
      
     
      <div className='logo-wrapper absolute inset-0 flex flex-col items-center justify-center z-50'>
        <div className="relative text-5xl md:text-7xl font-black uppercase tracking-widest">
          
          <div className="text-transparent" style={{ WebkitTextStroke: "2px rgba(0, 0, 0, 0.15)" }}>
           Tripler.Ai
          </div>
          
         
          <div className="fill-overlay absolute bottom-0 left-0 w-full h-0 overflow-hidden flex items-end">
            <div className="text-black whitespace-nowrap">
            Tripler.Ai
            </div>
          </div>
        </div>
      </div>

      
      <div className='h-full w-1/2 pointer-events-auto'>
        <div className='grid1 bg-white h-1/5 w-full'></div>
        <div className='grid1 bg-white h-1/5 w-full'></div>
        <div className='grid1 bg-white h-1/5 w-full'></div>
        <div className='grid1 bg-white h-1/5 w-full'></div>
        <div className='grid1 bg-white h-1/5 w-full'></div>
      </div>

      
      <div className='h-full w-1/2 pointer-events-auto'>
        <div className='grid2 bg-white h-1/5 w-full'></div>
        <div className='grid2 bg-white h-1/5 w-full'></div>
        <div className='grid2 bg-white h-1/5 w-full'></div>
        <div className='grid2 bg-white h-1/5 w-full'></div>
        <div className='grid2 bg-white h-1/5 w-full'></div>
      </div>
      
    </div>
  )
}

export default Loader;