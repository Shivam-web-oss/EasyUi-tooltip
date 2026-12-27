import ComponentDemo from "../ComponentsDemo";
const CarouselPage = () => {
    const usageCode = `
     <div class="carousel">
        <div class="carousel-track">
            <div class="carousel-slide active">
                <h2>Slide 1</h2>
                <p>Welcome to EaseUi Carousel!</p>
            </div>
            <div class="carousel-slide">
                <h2>Slide Two</h2>
                <p>Build beautiful interfaces faster</p>
            </div>
            <div class="carousel-slide">
                <h2>Slide Three</h2>
                <p>Reusable and responsive components</p>
            </div>
        </div>
        <button class="carousel-button previous">‹</button>
  <button class="carousel-button next">›</button>

  <div class="carousel-dots">
    <button class="dot active"></button>
    <button class="dot"></button>
    <button class="dot"></button>
  </div>
</div>


/* CSS */

.carousel {
  position: relative;
  width: 100%;
  max-width: 700px;
  height: 320px;
  overflow: hidden;
  border-radius: 12px;
  background: #4f46e5;
  color: white;
}

.carousel-track {
  display: flex;
  width: 100%;
  height: 100%;
}

.carousel-slide {
  min-width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 32px;
}

.carousel-slide h2 {
  margin-bottom: 12px;
  font-size: 32px;
}

.carousel-slide p {
  font-size: 18px;
}

.carousel-button {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 42px;
  height: 42px;
  border: none;
  border-radius: 50%;
  background: white;
  color: #4f46e5;
  font-size: 28px;
  cursor: pointer;
}

.previous {
  left: 16px;
}

.next {
  right: 16px;
}

.carousel-dots {
  position: absolute;
  bottom: 16px;
  left: 50%;
  display: flex;
  gap: 8px;
  transform: translateX(-50%);
}

.dot {
  width: 10px;
  height: 10px;
  border: none;
  border-radius: 50%;
  background: #c7d2fe;
  cursor: pointer;
}

.dot.active {
  background: white;
}`;

  return (
    <ComponentDemo code={usageCode}>
      <div className="relative h-80 w-full max-w-2xl overflow-hidden rounded-xl bg-indigo-600 text-white">
        <div className="flex h-full w-full items-center justify-center text-center">
          <div>
            <h2 className="mb-3 text-3xl font-semibold">
              Slide One
            </h2>
            <p className="text-lg">
              Welcome to EaseUI Carousel
            </p>
          </div>
        </div>

        <button className="absolute left-4 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full bg-white text-2xl text-indigo-600">
          ‹
        </button>

        <button className="absolute right-4 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full bg-white text-2xl text-indigo-600">
          ›
        </button>

        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-white" />
          <span className="h-2.5 w-2.5 rounded-full bg-indigo-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-indigo-300" />
        </div>
      </div>
    </ComponentDemo>
  );
};

export default CarouselPage;