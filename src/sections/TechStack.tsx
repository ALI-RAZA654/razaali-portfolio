import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SiReact, SiNextdotjs, SiTypescript, SiAngular, SiVuedotjs,
  SiJavascript, SiTailwindcss,
  SiNodedotjs, SiExpress, SiPhp, SiLaravel, SiPython,
  SiMongodb, SiFirebase, SiPostgresql,
  SiGithub, SiDocker, SiStripe,
} from 'react-icons/si';
import { FaRobot, FaAws, FaHtml5, FaCss3Alt, FaBrain } from 'react-icons/fa';
import { BsCursorFill } from 'react-icons/bs';

interface Tech {
  name: string;
  icon: React.ReactNode;
  color: string;
  level: string;
}

const categories: { label: string; items: Tech[] }[] = [
  {
    label: 'Frontend',
    items: [
      { name: 'React',       icon: <SiReact />,       color: '#61DAFB', level: 'Expert' },
      { name: 'Next.js',     icon: <SiNextdotjs />,   color: '#ffffff', level: 'Expert' },
      { name: 'TypeScript',  icon: <SiTypescript />,  color: '#3178C6', level: 'Expert' },
      { name: 'Angular',     icon: <SiAngular />,     color: '#DD0031', level: 'Proficient' },
      { name: 'Vue',         icon: <SiVuedotjs />,    color: '#4FC08D', level: 'Proficient' },
      { name: 'JavaScript',  icon: <SiJavascript />,  color: '#F7DF1E', level: 'Expert' },
      { name: 'TailwindCSS', icon: <SiTailwindcss />, color: '#06B6D4', level: 'Expert' },
      { name: 'HTML5',       icon: <FaHtml5 />,       color: '#E34F26', level: 'Expert' },
      { name: 'CSS3',        icon: <FaCss3Alt />,     color: '#1572B6', level: 'Expert' },
    ],
  },
  {
    label: 'Backend',
    items: [
      { name: 'Node.js',    icon: <SiNodedotjs />, color: '#339933', level: 'Expert' },
      { name: 'Express.js', icon: <SiExpress />,   color: '#ffffff', level: 'Expert' },
      { name: 'PHP',        icon: <SiPhp />,       color: '#777BB4', level: 'Proficient' },
      { name: 'Laravel',    icon: <SiLaravel />,   color: '#FF2D20', level: 'Proficient' },
      { name: 'Python',     icon: <SiPython />,    color: '#3776AB', level: 'Intermediate' },
    ],
  },
  {
    label: 'Database & Cloud',
    items: [
      { name: 'MongoDB',    icon: <SiMongodb />,    color: '#47A248', level: 'Expert' },
      { name: 'Firebase',   icon: <SiFirebase />,   color: '#FFCA28', level: 'Expert' },
      { name: 'PostgreSQL', icon: <SiPostgresql />, color: '#4169E1', level: 'Proficient' },
      { name: 'AWS',        icon: <FaAws />,        color: '#FF9900', level: 'Intermediate' },
    ],
  },
  {
    label: 'Tools',
    items: [
      { name: 'GitHub',      icon: <SiGithub />,     color: '#ffffff', level: 'Expert' },
      { name: 'Docker',      icon: <SiDocker />,     color: '#2496ED', level: 'Proficient' },
      { name: 'Stripe',      icon: <SiStripe />,     color: '#6772E5', level: 'Proficient' },
      { name: 'Cursor',      icon: <BsCursorFill />, color: '#10b981', level: 'Expert' },
      { name: 'OpenAI',      icon: <FaBrain />,      color: '#412991', level: 'Expert' },
    ],
  },
];

const levelColors: Record<string, string> = {
  Expert:       '#10b981',
  Proficient:   '#34d399',
  Intermediate: '#6b7280',
};

/* ─── Single card ─────────────────────────────────────────────────────── */
const TechCard = ({ tech }: { tech: Tech }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -10, scale: 1.06 }}
      transition={{ type: 'spring', stiffness: 280, damping: 18 }}
      className="flex flex-col items-center gap-3 cursor-default select-none"
    >
      {/* Icon card */}
      <div
        className="relative w-[88px] h-[88px] rounded-2xl flex items-center justify-center transition-all duration-300"
        style={{
          background: hovered
            ? `linear-gradient(145deg, ${tech.color}18, ${tech.color}06)`
            : 'rgba(255,255,255,0.03)',
          border: hovered
            ? `1px solid ${tech.color}55`
            : '1px solid rgba(255,255,255,0.07)',
          boxShadow: hovered
            ? `0 0 32px ${tech.color}33, 0 8px 24px rgba(0,0,0,0.5), inset 0 1px 0 ${tech.color}22`
            : '0 4px 16px rgba(0,0,0,0.3)',
        }}
      >
        {/* Glow blob */}
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at 50% 10%, ${tech.color}25, transparent 65%)`,
            opacity: hovered ? 1 : 0,
          }}
        />
        {/* Top shimmer */}
        <div
          className="absolute top-0 left-4 right-4 h-px rounded-full transition-opacity duration-300"
          style={{
            background: `linear-gradient(90deg, transparent, ${tech.color}99, transparent)`,
            opacity: hovered ? 1 : 0,
          }}
        />

        {/* Icon */}
        <div
          className="relative z-10 text-4xl transition-all duration-300"
          style={{
            color: tech.color,
            filter: hovered
              ? `drop-shadow(0 0 12px ${tech.color}aa) brightness(1.2)`
              : `brightness(0.85)`,
            transform: hovered ? 'scale(1.12)' : 'scale(1)',
          }}
        >
          {tech.icon}
        </div>
      </div>

      {/* Name */}
      <span
        className="text-[12px] font-semibold text-center leading-tight transition-colors duration-300"
        style={{ color: hovered ? '#fff' : 'rgba(255,255,255,0.65)' }}
      >
        {tech.name}
      </span>

      {/* Level */}
      <span
        className="text-[9px] font-bold uppercase tracking-[0.2em] transition-colors duration-300"
        style={{ color: hovered ? levelColors[tech.level] : 'rgba(255,255,255,0.2)' }}
      >
        {tech.level}
      </span>
    </motion.div>
  );
};

/* ─── Main Section ───────────────────────────────────────────────────── */
const TechStack = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="section-padding bg-[#080808] relative overflow-hidden">

      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] rounded-full bg-[#10b981]/[0.05] blur-[130px]" />
        <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-[#10b981]/[0.05] blur-[90px]" />
        <div className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-[#10b981]/[0.04] blur-[90px]" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(16,185,129,0.9) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="container-max relative z-10">

        {/* ── Header ── */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[11px] font-bold uppercase tracking-[0.35em] text-[#10b981] mb-5 flex items-center justify-center gap-3"
          >
            <span className="w-8 h-px bg-[#10b981]" />
            Capabilities
            <span className="w-8 h-px bg-[#10b981]" />
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl font-black tracking-[-0.04em] leading-[0.92] mb-5"
          >
            My Core{' '}
            <span className="accent-gradient">Stack</span>
            <span className="text-white/15">.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-white/35 text-base max-w-lg mx-auto leading-relaxed"
          >
            Technologies I use daily to craft performant, scalable, and beautiful digital products.
          </motion.p>
        </div>

        {/* ── Category tabs ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="flex flex-wrap justify-center gap-2 mb-16"
        >
          {categories.map((cat, i) => (
            <button
              key={cat.label}
              onClick={() => setActiveTab(i)}
              className="px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-[0.18em] transition-all duration-300"
              style={
                activeTab === i
                  ? {
                      background: 'linear-gradient(135deg, #10b981, #059669)',
                      color: '#000',
                      boxShadow: '0 0 24px rgba(16,185,129,0.4), 0 4px 12px rgba(0,0,0,0.3)',
                      border: 'none',
                    }
                  : {
                      background: 'rgba(255,255,255,0.04)',
                      color: 'rgba(255,255,255,0.45)',
                      border: '1px solid rgba(255,255,255,0.08)',
                    }
              }
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* ── Icons Grid ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="flex flex-wrap justify-center gap-8 md:gap-10 min-h-[200px]"
          >
            {categories[activeTab].items.map((tech, i) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.7, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: i * 0.06, duration: 0.4, type: 'spring', stiffness: 260, damping: 22 }}
              >
                <TechCard tech={tech} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* ── Stats bar ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 rounded-2xl overflow-hidden"
          style={{
            border: '1px solid rgba(16,185,129,0.12)',
            background: 'rgba(16,185,129,0.03)',
          }}
        >
          {[
            { value: '20+',  label: 'Technologies' },
            { value: '5+',   label: 'Years Experience' },
            { value: '30+',  label: 'Projects Built' },
            { value: '100%', label: 'Client Satisfaction' },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center py-8 px-4 text-center"
              style={{
                borderRight: i < 3 ? '1px solid rgba(16,185,129,0.1)' : 'none',
              }}
            >
              <span className="text-3xl md:text-4xl font-black tracking-[-0.04em] mb-1 accent-gradient">
                {stat.value}
              </span>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/30">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default TechStack;
