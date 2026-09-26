import { motion, useReducedMotion } from 'framer-motion';
import { BarChart3, Lightbulb, Target } from 'lucide-react';

// Illustrated "team strategy board" used in the About section.
// Replace with <img src={yourImage} alt="..."/> if you have a real photo.
export default function AboutIllustration() {
  const reduce = useReducedMotion();
  const bob = (delay) =>
    reduce ? {} : { animate: { y: [0, -8, 0] }, transition: { duration: 4.5, delay, repeat: Infinity, ease: 'easeInOut' } };

  return (
    <div className="about-art" role="img" aria-label="Illustration of a digital marketing strategy board with growth charts">
      <div className="about-art__board">
        <div className="about-art__head">
          <span className="about-art__pill">Growth plan</span>
          <span className="about-art__dots"><i /><i /><i /></span>
        </div>
        <svg viewBox="0 0 320 160" className="about-art__chart" aria-hidden="true">
          <defs>
            <linearGradient id="ab-bar" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#42A5F5" />
              <stop offset="1" stopColor="#1565C0" />
            </linearGradient>
          </defs>
          {[40, 62, 54, 86, 78, 112, 130].map((h, i) => (
            <rect key={i} x={18 + i * 42} y={150 - h} width="24" height={h} rx="6" fill="url(#ab-bar)" opacity={0.35 + i * 0.09} />
          ))}
          <path d="M30 120 L72 96 L114 104 L156 70 L198 78 L240 44 L282 22" fill="none" stroke="#0B3D91" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="282" cy="22" r="6" fill="#fff" stroke="#0B3D91" strokeWidth="3" />
        </svg>
        <div className="about-art__rows">
          <div><span style={{ width: '82%' }} /></div>
          <div><span style={{ width: '64%' }} /></div>
          <div><span style={{ width: '91%' }} /></div>
        </div>
      </div>

      <motion.div className="about-art__chip about-art__chip--a" {...bob(0)}>
        <Target size={18} aria-hidden="true" /> Strategy
      </motion.div>
      <motion.div className="about-art__chip about-art__chip--b" {...bob(1.4)}>
        <Lightbulb size={18} aria-hidden="true" /> Creativity
      </motion.div>
      <motion.div className="about-art__chip about-art__chip--c" {...bob(2.4)}>
        <BarChart3 size={18} aria-hidden="true" /> Data
      </motion.div>
      <div className="about-art__years">
        <strong>5+</strong>
        <span>years building digital growth</span>
      </div>
    </div>
  );
}
