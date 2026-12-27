import React, { useState } from "react";

interface CarouselProps {
  slides: React.ReactNode[];
  autoPlay?: boolean;
}

const Carousel = ({ slides, autoPlay = false }: CarouselProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((current) => (current + 1) % slides.length);
  };

  const previousSlide = () => {
    setCurrentSlide(
      (current) => (current - 1 + slides.length) % slides.length
    );
  };

  return (
    <div className="relative h-80 w-full overflow-hidden rounded-xl bg-indigo-600 text-white">
      <div
        className="flex h-full transition-transform duration-500 ease-in-out"
        style={{
          transform: `translateX(-${currentSlide * 100}%)`,
        }}
      >
        {slides.map((slide, index) => (
          <div
            key={index}
            className="flex min-w-full items-center justify-center px-8 text-center"
          >
            {slide}
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={previousSlide}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full bg-white text-2xl text-indigo-600"
      >
        ‹
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full bg-white text-2xl text-indigo-600"
      >
        ›
      </button>

      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            onClick={() => setCurrentSlide(index)}
            className={`h-2.5 w-2.5 rounded-full ${
              currentSlide === index ? "bg-white" : "bg-indigo-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export { Carousel };