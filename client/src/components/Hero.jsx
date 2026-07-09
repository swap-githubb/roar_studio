import { useEffect, useRef, useState, useCallback } from 'react';
import { ArrowRight } from 'lucide-react';
import './Hero.css';

/* ── Animated Counter Hook ── */
function useCountUp(target, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = performance.now();

          const animate = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));

            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return { count, ref };
}

/* ── Shape data for background decorations ── */
const SHAPES = [
  { type: 'hex' },
  { type: 'circle' },
  { type: 'triangle' },
  { type: 'hex' },
  { type: 'circle' },
  { type: 'triangle' },
  { type: 'hex' },
  { type: 'circle' },
];

const PARTICLE_COUNT = 10;

/* ── Stats data ── */
const STATS = [
  { value: 8, suffix: '+', label: 'Years Experience' },
  { value: 500, suffix: '+', label: 'Projects Delivered' },
  { value: 100, suffix: '+', label: 'Happy Clients' },
];

/* ── Stat Item Component ── */
function StatItem({ value, suffix, label, duration }) {
  const { count, ref } = useCountUp(value, duration);

  return (
    <div className="hero-stat" ref={ref}>
      <div className="hero-stat-number">
        {count}{suffix}
      </div>
      <div className="hero-stat-label">{label}</div>
    </div>
  );
}

/* ── Hero Component ── */
export default function Hero() {
  const handleScrollToContact = useCallback((e) => {
    e.preventDefault();
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <section id="home" className="hero-section">
      {/* Animated Background Shapes */}
      <div className="hero-bg-shapes" aria-hidden="true">
        {SHAPES.map((shape, i) => (
          <div
            key={`shape-${i}`}
            className={`hero-shape hero-shape--${shape.type}`}
          />
        ))}
      </div>

      {/* Animated Particles */}
      <div className="hero-particles" aria-hidden="true">
        {Array.from({ length: PARTICLE_COUNT }, (_, i) => (
          <div key={`particle-${i}`} className="hero-particle" />
        ))}
      </div>

      {/* Main Content */}
      <div className="hero-content">
        <h1>
          We Don't Just Create Content.
          <br />
          We Make Your Brand
          <span className="gradient-text hero-roar">ROAR!</span>
        </h1>

        <p className="hero-subtitle">
          Roar Digital Co. is a full-service creative marketing agency that combines
          bold strategy, stunning design, and cutting-edge technology to help
          brands stand out, scale up, and make some serious noise in the digital world.
        </p>

        <div className="hero-ctas">
          <a href="#services" className="btn-primary">
            Let's Roar Together
            <ArrowRight className="btn-icon" aria-hidden="true" />
          </a>
          <button
            type="button"
            className="btn-outline"
            onClick={handleScrollToContact}
          >
            Get a Free Consultation
          </button>
        </div>

        {/* Stats */}
        <div className="hero-stats">
          {STATS.map((stat) => (
            <StatItem
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              duration={2000}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
