import { useState, useEffect, useRef } from 'react';

export default function LandingPage() {
  const carouselImages = [
    'https://images.unsplash.com/photo-1568605114967-8130f3a36994',
    'https://images.unsplash.com/photo-1572120360610-d971b9d7767c',
    'https://images.unsplash.com/photo-1507089947368-19c1da9775ae',
  ];

  const [index, setIndex] = useState(0);

  // Auto-rotate carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % carouselImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Smooth scroll animations
  const animatedRefs = useRef([]);
  animatedRefs.current = [];

  const addToRefs = (el) => {
    if (el && !animatedRefs.current.includes(el)) {
      animatedRefs.current.push(el);
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
          }
        });
      },
      { threshold: 0.2 }
    );

    animatedRefs.current.forEach((ref) => observer.observe(ref));
  }, []);

  return (
    <div className="page">
      {/* HERO */}
      <section className="hero" ref={addToRefs}>
        <h1>Welcome to Central Alabama Living</h1>
        <p>
          Bright homes, friendly communities, and your next chapter waiting.
        </p>
      </section>

      {/* CAROUSEL */}
      <section className="carousel-section" ref={addToRefs}>
        <div className="carousel">
          <img src={carouselImages[index]} alt="Real Estate" />
        </div>
      </section>

      {/* HOMES GRID */}
      <section className="homes-section" ref={addToRefs}>
        <h2>Current Homes for Sale in Alabama</h2>

        <div className="homes-grid">
          {/* Huntsville */}
          <a
            className="home-card"
            href="https://www.zillow.com/huntsville-al/homes/for_sale/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
              alt="Huntsville Alabama Home"
            />
            <h3>Huntsville, Alabama</h3>
          </a>

          {/* Birmingham */}
          <a
            className="home-card"
            href="https://www.zillow.com/birmingham-al/homes/for_sale/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="https://images.unsplash.com/photo-1599423300746-b62533397364"
              alt="Birmingham Alabama Home"
            />
            <h3>Birmingham, Alabama</h3>
          </a>

          {/* Chelsea */}
          <a
            className="home-card"
            href="https://www.zillow.com/chelsea-al/homes/for_sale/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914"
              alt="Chelsea Alabama Home"
            />
            <h3>Chelsea, Alabama</h3>
          </a>
        </div>
      </section>
    </div>
  );
}
