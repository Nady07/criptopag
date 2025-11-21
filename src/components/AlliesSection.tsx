import { useState, useEffect, useRef } from "react";

const Allies = [
  { name: "bullish", logo: "../sponsors/bullish.jpeg" },
  { name: "cablock_bo", logo: "../sponsors/cablock_bo.png" },
  { name: "logiPy", logo: "../sponsors/logiPy.png" },
  {
    name: "comunidadCripto_bo",
    logo: "../sponsors/WhatsApp Image 2025-11-21 at 12.58.54.jpeg",
  },
];

const AlliesSection = () => {
  const [isPaused, setIsPaused] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Refs to keep state across animation frames without re-creating the animation
  const isPausedRef = useRef(isPaused);
  const positionRef = useRef(0);
  const animationIdRef = useRef<number | null>(null);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const speed = 0.5;

    const animate = () => {
      if (!isPausedRef.current) {
        positionRef.current -= speed;
        const containerWidth = container.scrollWidth / 3;
        if (Math.abs(positionRef.current) >= containerWidth) {
          // wrap smoothly by adding containerWidth (keeps continuity because items are repeated)
          positionRef.current += containerWidth;
        }
        container.style.transform = `translateX(${positionRef.current}px)`;
      }
      animationIdRef.current = requestAnimationFrame(animate);
    };

    animationIdRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationIdRef.current) cancelAnimationFrame(animationIdRef.current);
    };
  }, []);

  return (
    <section className="w-full bg-gradient-to-br from-[#111122] to-[#222244] py-3 px-2 text-white overflow-hidden">
      <div className="max-w-6xl mx-auto text-center mb-3">
        <div className="max-w-6xl mx-auto text-center mb-4 sm:mb-6 relative overflow-visible">
          <div
            aria-hidden="true"
            className="absolute left-1/2 -top-3 transform -translate-x-1/2 z-20 flex items-center gap-2 pointer-events-none"
          >
            <div className="w-2 h-2 bg-[#1753e2] rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-[#6769ac] rounded-full animate-pulse"></div>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-center mt-4 mb-4 sm:mb-6 text-[#FFFFFF] drop-shadow-lg">
            Nuestros Aliados
          </h2>
        </div>
      </div>

      <div
        className="relative w-full overflow-hidden mt-1"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        <div ref={scrollContainerRef} className="flex gap-2 px-1 select-none">
          {[...Allies, ...Allies, ...Allies].map((partner, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-28 sm:w-32 bg-[#1a1a33]/80 border border-[#0769E2]/20 p-4 sm:p-5 rounded-xl hover:border-[#0776FE] transition-all duration-300 flex items-center justify-center group cursor-grab"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="h-16 sm:h-20 mx-auto object-contain grayscale-0 transition-all duration-300 group-hover:scale-110 filter brightness-125 pointer-events-none"
                draggable="false"
              />
            </div>
          ))}
        </div>

        <div className="absolute left-0 top-0 w-6 h-full bg-gradient-to-r from-[#111122] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 w-6 h-full bg-gradient-to-l from-[#111122] to-transparent z-10 pointer-events-none"></div>
      </div>
    </section>
  );
};

export default AlliesSection;
