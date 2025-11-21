import { useState, useEffect, useRef } from "react";

const Allies = [
  { name: "MUGBoOficial", logo: "../sponsors/MUGBoHorizontalOficial1.png" },
  { name: "meru", logo: "../sponsors/meru.png" },
];

const AlliesSection = () => {
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const animationRef = useRef<number>(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const scrollPositionRef = useRef(0);
  const lastTimestampRef = useRef(0);
  const speedRef = useRef(1); // Velocidad de desplazamiento

  useEffect(() => {
    if (isPaused && !isDragging) {
      timeoutRef.current = setTimeout(() => setIsPaused(false), 5000);
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPaused, isDragging]);

  const animate = (timestamp: number) => {
    if (!scrollContainerRef.current || isPaused) {
      animationRef.current = requestAnimationFrame(animate);
      return;
    }

    if (!lastTimestampRef.current) {
      lastTimestampRef.current = timestamp;
    }

    const deltaTime = timestamp - lastTimestampRef.current;
    lastTimestampRef.current = timestamp;

    // Calcular desplazamiento basado en el tiempo
    const scrollAmount = (deltaTime * speedRef.current) / 16; // Normalizar a 60fps

    scrollPositionRef.current -= scrollAmount;

    const container = scrollContainerRef.current;
    const totalWidth = container.scrollWidth / 3; // Porque tenemos 3 copias

    // Reiniciar posición cuando haya desplazado una sección completa
    if (Math.abs(scrollPositionRef.current) >= totalWidth) {
      scrollPositionRef.current = 0;
    }

    container.style.transform = `translateX(${scrollPositionRef.current}px)`;

    animationRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    animationRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPaused]);

  const handleMouseDown = () => {
    setIsDragging(true);
    setIsPaused(true);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = () => {
    setIsDragging(true);
    setIsPaused(true);
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  return (
    <section className="w-full bg-gradient-to-br from-[#111122] via-[#1a1a33] to-[#222244] py-4 sm:py-6 px-2 text-white overflow-hidden relative">
      {/* Título mínimo */}
      {/* <div className="max-w-6xl mx-auto text-center mb-4 sm:mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-4 sm:mb-6 text-[#FFFFFF] drop-shadow-lg">
          Nuestros Sponsors
        </h2>
      </div> */}

      {/* Carrusel con cuadros 5% más grandes y espaciado compacto */}
      <div
        className="relative w-full overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => {
          if (!isDragging) {
            setIsPaused(false);
          }
        }}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          ref={scrollContainerRef}
          className="flex gap-2 sm:gap-3 md:gap-4 px-1 select-none"
          style={{
            willChange: "transform",
            transition: isPaused ? "none" : "transform 0.1s linear",
          }}
        >
          {[...Allies, ...Allies, ...Allies].map((partner, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-36 sm:w-44 md:w-48 bg-[#1a1a33]/80 border border-[#0769E2]/20 p-5 sm:p-7 rounded-2xl hover:bg-[#1a1a33]/60 hover:border-[#0776FE] hover:shadow-[0_0_25px_rgba(7,105,226,0.5)] transition-all duration-500 backdrop-blur-sm shadow-lg flex items-center justify-center group cursor-grab active:cursor-grabbing"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="h-18 sm:h-22 mx-auto object-contain grayscale-0 transition-all duration-300 group-hover:scale-110 filter brightness-125 contrast-125 group-hover:brightness-150 group-hover:contrast-150 pointer-events-none"
                draggable="false"
              />
            </div>
          ))}
        </div>

        {/* Gradientes laterales del original */}
        <div className="absolute left-0 top-0 w-8 sm:w-12 md:w-20 h-full bg-gradient-to-r from-[#111122] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 w-8 sm:w-12 md:w-20 h-full bg-gradient-to-l from-[#111122] to-transparent z-10 pointer-events-none"></div>
      </div>
    </section>
  );
};

export default AlliesSection;
