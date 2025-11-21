import { motion } from 'framer-motion';

interface SectionDividerProps {
  variant?: 'wave1' | 'wave2' | 'curve' | 'zigzag';
  fromColor?: string;
  toColor?: string;
  flip?: boolean;
}

const SectionDivider = ({ variant = 'wave1', fromColor = '#141E46', toColor = '#41B06E', flip = false }: SectionDividerProps) => {
  const waveVariants = {
    wave1: "M0,32L48,37.3C96,43,192,53,288,58.7C384,64,480,64,576,58.7C672,53,768,43,864,48C960,53,1056,75,1152,74.7C1248,75,1344,53,1392,42.7L1440,32L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
    wave2: "M0,64L48,80C96,96,192,128,288,133.3C384,139,480,117,576,112C672,107,768,117,864,133.3C960,149,1056,171,1152,165.3C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
    curve: "M0,96L60,112C120,128,240,160,360,165.3C480,171,600,149,720,144C840,139,960,149,1080,138.7C1200,128,1320,96,1380,80L1440,64L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z",
    zigzag: "M0,128L48,144C96,160,192,192,288,192C384,192,480,160,576,149.3C672,139,768,149,864,165.3C960,181,1056,203,1152,197.3C1248,192,1344,160,1392,144L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
  };

  return (
    <div className={`w-full overflow-hidden ${flip ? 'rotate-180' : ''}`} style={{ lineHeight: 0, margin: 0, padding: 0 }}>
      <svg
        className="w-full"
        style={{ display: 'block', height: '120px' }}
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={`gradient-${variant}-${flip ? 'flip' : 'normal'}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={fromColor}>
              <animate
                attributeName="stop-color"
                values={`${fromColor};${toColor};${fromColor}`}
                dur="10s"
                repeatCount="indefinite"
              />
            </stop>
            <stop offset="100%" stopColor={toColor}>
              <animate
                attributeName="stop-color"
                values={`${toColor};${fromColor};${toColor}`}
                dur="10s"
                repeatCount="indefinite"
              />
            </stop>
          </linearGradient>
        </defs>
        <motion.path
          d={waveVariants[variant]}
          fill={`url(#gradient-${variant}-${flip ? 'flip' : 'normal'})`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
        />
      </svg>
    </div>
  );
};

export default SectionDivider;
