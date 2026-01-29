import { useEffect, useRef, useState } from "react";
import { allBrandsForCarousel, Brand } from "@/constants/brandData";

interface BrandCarouselProps {
  speed?: number; // pixels per second
  pauseOnHover?: boolean;
}

const BrandCarousel = ({ speed = 30, pauseOnHover = true }: BrandCarouselProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Duplicate brands for seamless infinite scroll
  const brands = [...allBrandsForCarousel, ...allBrandsForCarousel];

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let animationFrameId: number;
    let lastTimestamp: number;

    const animate = (timestamp: number) => {
      if (!lastTimestamp) lastTimestamp = timestamp;
      const delta = timestamp - lastTimestamp;
      lastTimestamp = timestamp;

      if (!isPaused && scrollContainer) {
        scrollContainer.scrollLeft += (speed * delta) / 1000;

        // Reset scroll position for infinite loop
        const halfWidth = scrollContainer.scrollWidth / 2;
        if (scrollContainer.scrollLeft >= halfWidth) {
          scrollContainer.scrollLeft = 0;
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isPaused, speed]);

  return (
    <div className="relative w-full overflow-hidden">
      {/* Gradient overlays for fade effect */}
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

      {/* Scrolling container */}
      <div
        ref={scrollRef}
        className="flex gap-8 overflow-x-hidden py-4"
        onMouseEnter={() => pauseOnHover && setIsPaused(true)}
        onMouseLeave={() => pauseOnHover && setIsPaused(false)}
        style={{ scrollBehavior: "auto" }}
      >
        {brands.map((brand, index) => (
          <BrandCard key={`${brand.id}-${index}`} brand={brand} />
        ))}
      </div>
    </div>
  );
};

const BrandCard = ({ brand }: { brand: Brand }) => {
  return (
    <div className="flex-shrink-0 group">
      <div
        className="w-24 h-24 md:w-28 md:h-28 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 flex items-center justify-center p-4 cursor-pointer"
        title={brand.name}
      >
        <img
          src={brand.logo}
          alt={brand.name}
          className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
        />
      </div>
      <p className="text-center text-xs text-gray-500 mt-2 opacity-0 group-hover:opacity-100 transition-opacity truncate max-w-24 md:max-w-28">
        {brand.name}
      </p>
    </div>
  );
};

export default BrandCarousel;
