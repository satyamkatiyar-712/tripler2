import React, { useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Link } from 'react-router-dom';

export default function SearchPanel({ onGenerate }) {
  const [formData, setFormData] = useState({
    destination: '',
    days: '',
    budget: '',
    companions: '',
    preferences: ''
  });

  useGSAP(() => {
    gsap.fromTo(".search-anim", 
      { opacity: 0, y: 20 }, 
      { opacity: 1, y: 0, duration: 1, stagger: 0.1, ease: "power3.out" }
    );
  });

 
  const DropdownArrow = () => (
    <svg className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
    </svg>
  );

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 py-20">

      <div className="absolute right-0 top-0 z-50 p-8">
          <Link
            to="/"
            className="bg-white text-black  px-3 md:px-6 py-1 md:py-2.5 rounded-full font-bold text-sm uppercase tracking-wide hover:bg-orange-300 transition-colors"
          >
            Home
          </Link>
        </div>
      
      
      <div className="w-full max-w-4xl search-anim text-center mb-10">
        <h1 className="text-5xl md:text-6xl font-black tracking-tight text-white/80">
          Where to next?
        </h1>
        <p className="font-medium text-white mt-3 text-lg">
          Let AI craft your perfect itinerary in seconds.
        </p>
      </div>

      <div className="w-full max-w-4xl flex flex-col items-center search-anim">
        
        
        <div className="w-full bg-white/50 backdrop-blur-md border border-white/60 shadow-sm rounded-3xl md:rounded-full p-2 flex flex-col md:flex-row items-center gap-2 transition-all duration-300 focus-within:bg-white/60 focus-within:shadow-md">
          
        
          <input 
            type="text"
            placeholder="Destination (e.g., Japan during cherry blossom)"
            className="flex-1 w-full bg-transparent px-6 py-3 text-lg font-bold text-black outline-none placeholder-gray-800"
            value={formData.destination}
            onChange={e => setFormData({...formData, destination: e.target.value})}
          />

         
          <div className="flex flex-wrap items-center justify-center gap-2 px-2 pb-2 md:pb-0 md:pr-2 w-full md:w-auto">
            
           
            <div className="relative bg-white/60 hover:bg-white/90 rounded-full border border-white/50 transition-colors">
              <select 
                className="appearance-none bg-transparent outline-none pl-4 pr-10 py-2.5 text-sm font-bold text-gray-700 cursor-pointer w-full"
                value={formData.days}
                onChange={e => setFormData({...formData, days: e.target.value})}
              >
                <option value="">Duration</option>
                <option value="3 Days">3 Days</option>
                <option value="5 Days">5 Days</option>
                <option value="7 Days">7 Days</option>
                <option value="10+ Days">10+ Days</option>
              </select>
              <DropdownArrow />
            </div>

            
            <div className="relative bg-white/60 hover:bg-white/90 rounded-full border border-white/50 transition-colors">
              <select 
                className="appearance-none bg-transparent outline-none pl-4 pr-10 py-2.5 text-sm font-bold text-gray-700 cursor-pointer w-full"
                value={formData.budget}
                onChange={e => setFormData({...formData, budget: e.target.value})}
              >
                <option value="">Budget</option>
                <option value="Budget">Backpacker</option>
                <option value="Moderate">Standard</option>
                <option value="Luxury">Luxury</option>
              </select>
              <DropdownArrow />
            </div>

            
            <div className="relative bg-white/60 hover:bg-white/90 rounded-full border border-white/50 transition-colors">
              <select 
                className="appearance-none bg-transparent outline-none pl-4 pr-10 py-2.5 text-sm font-bold text-gray-700 cursor-pointer w-full"
                value={formData.companions}
                onChange={e => setFormData({...formData, companions: e.target.value})}
              >
                <option value="">Who</option>
                <option value="Solo">Solo</option>
                <option value="Couple">Couple</option>
                <option value="Family">Family</option>
                <option value="Friends">Friends</option>
              </select>
              <DropdownArrow />
            </div>

          </div>
        </div>

       
        <div className="w-full max-w-3xl mt-6 search-anim">
          <textarea 
            placeholder="Any specific preferences? (e.g., strictly vegetarian, anime spots, less walking...)"
            className="w-full p-4 bg-white/20 backdrop-blur-sm border border-white/60 rounded-2xl outline-none resize-none h-20 text-gray-800 font-medium placeholder-gray-800 shadow-sm focus:bg-white/70 transition-all"
            value={formData.preferences}
            onChange={e => setFormData({...formData, preferences: e.target.value})}
          />
        </div>


        <div className="mt-8 search-anim">
          <button 
            onClick={() => onGenerate(formData)}
            className="px-10 py-3.5 bg-black/80 text-white rounded-full font-bold text-base tracking-wide hover:bg-[#f7ae79] transition-colors duration-300 shadow-lg flex items-center gap-2"
          >
            Start Planning <span></span>
          </button>
        </div>

      </div>
    </div>
  );
}