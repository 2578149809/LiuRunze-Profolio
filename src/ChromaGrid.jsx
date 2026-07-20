import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './ChromaGrid.css';

export default function ChromaGrid({
  items,
  className = '',
  radius = 260,
  columns = 2,
  rows = 2,
  damping = 0.45,
  fadeOut = 0.55,
  ease = 'power3.out'
}) {
  const rootRef = useRef(null);
  const fadeRef = useRef(null);
  const setX = useRef(null);
  const setY = useRef(null);
  const pos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    setX.current = gsap.quickSetter(el, '--x', 'px');
    setY.current = gsap.quickSetter(el, '--y', 'px');
    const { width, height } = el.getBoundingClientRect();
    pos.current = { x: width / 2, y: height / 2 };
    setX.current(pos.current.x);
    setY.current(pos.current.y);
  }, []);

  const moveTo = (x, y) => {
    gsap.to(pos.current, {
      x,
      y,
      duration: damping,
      ease,
      onUpdate: () => {
        setX.current?.(pos.current.x);
        setY.current?.(pos.current.y);
      },
      overwrite: true
    });
  };

  const handleMove = (event) => {
    const rect = rootRef.current.getBoundingClientRect();
    moveTo(event.clientX - rect.left, event.clientY - rect.top);
    gsap.to(fadeRef.current, { opacity: 0, duration: 0.25, overwrite: true });
  };

  const handleLeave = () => {
    gsap.to(fadeRef.current, { opacity: 1, duration: fadeOut, overwrite: true });
  };

  const handleCardMove = (event) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
    card.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
  };

  const handleCardClick = (url) => {
    if (!url) return;
    if (url.startsWith('#')) {
      window.location.hash = url;
      return;
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      ref={rootRef}
      className={`chroma-grid ${className}`}
      style={{ '--r': `${radius}px`, '--cols': columns, '--rows': rows }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {items.map((item) => (
        <article
          key={item.title}
          className={`chroma-card ${item.layout === 'wide' ? 'chroma-card-wide' : ''}`}
          onMouseMove={handleCardMove}
          onClick={() => handleCardClick(item.url)}
          style={{
            '--card-border': item.borderColor || 'rgba(238, 244, 248, 0.32)',
            '--card-gradient': item.gradient,
            gridColumn: item.layout === 'wide' ? '1 / -1' : undefined,
            cursor: item.url ? 'pointer' : 'default'
          }}
        >
          <div className="chroma-img-wrapper">
            <img src={item.image} alt={item.title} loading="lazy" />
          </div>
          <footer className="chroma-info">
            <div>
              <h3 className="name">{item.title}</h3>
              <p className="role">{item.subtitle}</p>
            </div>
            <span className="handle">{item.handle}</span>
          </footer>
        </article>
      ))}
      <div className="chroma-overlay" />
      <div ref={fadeRef} className="chroma-fade" />
    </div>
  );
}
