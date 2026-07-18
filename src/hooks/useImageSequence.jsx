import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function useImageSequence({ canvasRef, containerRef, frameCount, getFramePath }) {
  const [loaded, setLoaded] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const imagesRef = useRef([]); 
  const playhead = useRef({ frame: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;


    const loadImage = (index) => {
      return new Promise((resolve) => {
        const img = new Image();
        img.src = getFramePath(index);
        img.onload = () => {
          imagesRef.current[index] = img;
          resolve(img);
        };
        img.onerror = () => resolve(null);
      });
    };

    const renderFrame = (index) => {
      const img = imagesRef.current[index];
      if (img) {

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      }
    };

    let loadedImagesCount = 0;

    const initSequence = async () => {
    
      const firstFrame = await loadImage(0);
      
      if (firstFrame) {
        canvas.width = firstFrame.width;
        canvas.height = firstFrame.height;
        renderFrame(0);
        
       
        setLoaded(true);
        loadedImagesCount++;
        setProgress(Math.round((loadedImagesCount / frameCount) * 100));
      }

      
      for (let i = 1; i < frameCount; i++) {
        loadImage(i).then(() => {
          loadedImagesCount++;
          setProgress(Math.round((loadedImagesCount / frameCount) * 100));
        });
      }
    };

    initSequence();

    
    const ctxGsap = gsap.context(() => {
      gsap.to(playhead.current, {
        frame: frameCount - 1,
        snap: "frame",
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
          onUpdate: () => {
        
            const currentFrame = Math.round(playhead.current.frame);
            if (imagesRef.current[currentFrame]) {
              renderFrame(currentFrame);
            }
          },
        },
      });
    }, containerRef);

    return () => ctxGsap.revert();
  }, [canvasRef, containerRef, frameCount, getFramePath]);

  return { loaded, progress };
}