import React, { forwardRef } from "react";

const HeroCanvas = forwardRef(({ loaded, progress }, ref) => {
  return (
    <>
      
      <canvas
        ref={ref}
        className="absolute inset-0 h-full w-full"
      />

      
      <div className="absolute inset-0 bg-black/10" />

     
      {!loaded && (
        <div className="absolute inset-0 z-100 flex items-center justify-center bg-black">
          <div className="text-center">
            <h2 className="text-white text-2xl font-semibold tracking-wide">
              Loading
            </h2>

            <div className="mt-8 h-0.5 w-72 bg-white/20 overflow-hidden rounded-full">
              <div
                className="h-full bg-white transition-all duration-200"
                style={{
                  width: `${progress}%`,
                }}
              />
            </div>

            <p className="mt-4 text-sm tracking-[6px] text-white/60">
              {progress}%
            </p>
          </div>
        </div>
      )}
    </>
  );
});

HeroCanvas.displayName = "HeroCanvas";

export default HeroCanvas;