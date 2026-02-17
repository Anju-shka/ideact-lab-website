import { useRef } from "react";
import '../styles/Carousel.css';

interface CarouselProps {
  children: React.ReactNode;
  className?: string;
}

export default function Carousel({ children, className = "" }: CarouselProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  const scrollBy = (dx: number) => {
    if (ref.current) {
      ref.current.scrollBy({ left: dx, behavior: 'smooth' });
    }
  };

  return (
    <div className={`carousel ${className}`}>
      <button 
        aria-label="Previous" 
        onClick={() => scrollBy(-300)} 
        className="car-btn car-btn--prev"
      >
        ‹
      </button>
      <div className="car-track" ref={ref}>
        {children}
      </div>
      <button 
        aria-label="Next" 
        onClick={() => scrollBy(300)} 
        className="car-btn car-btn--next"
      >
        ›
      </button>
    </div>
  );
}
