import React, { useState, useEffect } from 'react';

const steps = [
  "Understanding destination constraints",
  "Analyzing weather & seasonal trends",
  "Curating top attractions & hidden gems",
  "Optimizing daily routes & travel time",
  "Estimating budget & expenses",
  "Generating packing checklist",
  "Finalizing itinerary layout"
];

export default function LoadingPlanner() {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev < steps.length - 1) return prev + 1;
        clearInterval(interval);
        return prev;
      });
    }, 600);

    return () => clearInterval(interval);
  }, []);

  return (
    
    <div className="h-screen w-full flex flex-col items-center justify-center px-4 relative overflow-hidden">
      

      <div className="absolute inset-0 z-0">
        <img 
          src="images/loading.webp" 
          alt="Travel background" 
          className="w-full h-full object-cover"
        />
      </div>

      
      <div className="absolute inset-0 z-10 bg-black/60"></div>

      
      <div className="max-w-md w-full p-8 rounded-3xl relative z-20
                      bg-white/10 border border-white/20 
                      backdrop-blur-xl shadow-2xl overflow-hidden">
        
    
        <div className="absolute -top-10 -left-10 w-32 h-32 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>

    
        <h2 className="text-3xl font-black uppercase mb-8 flex items-center gap-3 text-white relative z-10">
          <span className="animate-pulse"></span> Planning...
        </h2>

        <div className="space-y-4 relative z-10">
          {steps.map((step, index) => {
            const isCompleted = index < currentStep;
            const isActive = index === currentStep;
            const isPending = index > currentStep;

            return (
              <div 
                key={index} 
                className={`flex items-center gap-4 transition-opacity duration-300 ${isPending ? 'opacity-30' : 'opacity-100'}`}
              >
                <div className="w-6 h-6 shrink-0 flex items-center justify-center">
                  {isCompleted ? (
                    <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                  ) : isActive ? (
                    // Made spinner lighter orange for visibility on dark glass
                    <svg className="w-5 h-5 text-orange-400 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25"></circle>
                      <path fill="currentColor" className="opacity-75" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  ) : (
                    <div className="w-4 h-4 rounded-full border-2 border-gray-100/50"></div>
                  )}
                </div>
               
                <p className={`font-bold ${isActive ? 'text-orange-300' : 'text-white'}`}>
                  {step}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}