import React, { useState } from 'react';
import { motion, type Variants } from 'framer-motion';

const steps = [
  {
    num: '01',
    title: 'Analyze Requirements',
    description:
      'I carefully understand business goals, user needs, and technical requirements before starting development.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
        <line x1="11" y1="8" x2="11" y2="14" />
        <line x1="8" y1="11" x2="14" y2="11" />
      </svg>
    ),
    tag: 'Phase 1 · Discovery',
  },
  {
    num: '02',
    title: 'Plan Architecture',
    description:
      'I design scalable application architecture, database structure, and API flow for long-term maintainability.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M9 21V9" />
      </svg>
    ),
    tag: 'Phase 2 · Blueprint',
  },
  {
    num: '03',
    title: 'Develop Features',
    description:
      'I build clean, reusable, and responsive applications using modern technologies and best coding practices.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    tag: 'Phase 3 · Build',
  },
  {
    num: '04',
    title: 'Test & Optimize',
    description:
      'I thoroughly test every feature, fix issues, and optimize performance before deployment.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
      </svg>
    ),
    tag: 'Phase 4 · QA',
  },
  {
    num: '05',
    title: 'Deploy & Maintain',
    description:
      'I deploy applications, monitor performance, and continuously improve the product when needed.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
    tag: 'Phase 5 · Launch',
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.7, 
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number] 
    } 
  },
};

const Process = () => {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="process" className="section-padding bg-[#050505] relative overflow-hidden">

      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#10b981]/[0.03] blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="container-max relative z-10">

        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-20 gap-8">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-[11px] font-bold uppercase tracking-[0.35em] text-[#10b981] mb-5 flex items-center gap-3"
            >
              <span className="inline-block w-8 h-px bg-[#10b981]" />
              My Workflow
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-5xl md:text-7xl font-black tracking-[-0.04em] leading-[0.92]"
            >
              How I{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #10b981 0%, #34d399 50%, #6ee7b7 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Work
              </span>
              <span className="text-white/15">.</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-white/35 text-base max-w-xs leading-relaxed md:text-right"
          >
            A structured, transparent, and results-driven process — from first call to final launch.
          </motion.p>
        </div>

        {/* Steps grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              variants={cardVariants}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              className={`relative rounded-2xl p-8 cursor-default overflow-hidden transition-all duration-500 group
                ${i === 4 ? 'md:col-span-2 lg:col-span-1' : ''}
              `}
              style={{
                background:
                  active === i
                    ? 'linear-gradient(135deg, rgba(16,185,129,0.08) 0%, rgba(255,255,255,0.03) 100%)'
                    : 'rgba(255,255,255,0.025)',
                border: active === i ? '1px solid rgba(16,185,129,0.3)' : '1px solid rgba(255,255,255,0.06)',
                boxShadow: active === i ? '0 0 40px rgba(16,185,129,0.08), inset 0 1px 0 rgba(255,255,255,0.06)' : 'none',
              }}
            >
              {/* Big background number */}
              <span
                className="absolute -top-4 -right-2 text-[8rem] font-black leading-none select-none pointer-events-none transition-all duration-500"
                style={{
                  color: active === i ? 'rgba(16,185,129,0.07)' : 'rgba(255,255,255,0.03)',
                }}
              >
                {step.num}
              </span>

              {/* Glow spot on hover */}
              <div
                className="absolute top-0 left-0 w-32 h-32 rounded-full pointer-events-none transition-opacity duration-500"
                style={{
                  background: 'radial-gradient(circle, rgba(16,185,129,0.12) 0%, transparent 70%)',
                  opacity: active === i ? 1 : 0,
                }}
              />

              {/* Icon */}
              <div
                className="relative z-10 inline-flex items-center justify-center w-14 h-14 rounded-xl mb-6 transition-all duration-500"
                style={{
                  background: active === i ? 'rgba(16,185,129,0.15)' : 'rgba(255,255,255,0.04)',
                  border: active === i ? '1px solid rgba(16,185,129,0.3)' : '1px solid rgba(255,255,255,0.06)',
                  color: active === i ? '#10b981' : 'rgba(255,255,255,0.4)',
                }}
              >
                {step.icon}
              </div>

              {/* Tag */}
              <span className="relative z-10 text-[10px] font-bold uppercase tracking-[0.22em] text-white/20 mb-3 block">
                {step.tag}
              </span>

              {/* Title */}
              <h3
                className="relative z-10 text-xl font-black tracking-[-0.03em] mb-3 transition-colors duration-300"
                style={{ color: active === i ? '#fff' : 'rgba(255,255,255,0.85)' }}
              >
                {step.title}
              </h3>

              {/* Description */}
              <p className="relative z-10 text-white/35 text-sm leading-relaxed transition-colors duration-300 group-hover:text-white/55">
                {step.description}
              </p>

              {/* Bottom accent line */}
              <div
                className="absolute bottom-0 left-0 h-px transition-all duration-500"
                style={{
                  width: active === i ? '100%' : '0%',
                  background: 'linear-gradient(90deg, transparent, #10b981, transparent)',
                }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6"
          style={{
            background: 'linear-gradient(135deg, rgba(16,185,129,0.06) 0%, rgba(255,255,255,0.02) 100%)',
            border: '1px solid rgba(16,185,129,0.15)',
          }}
        >
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#10b981] mb-2">
              Ready to start?
            </p>
            <h4 className="text-2xl md:text-3xl font-black tracking-[-0.03em]">
              Let's build something great together.
            </h4>
          </div>
          <a
            href="#contact"
            className="shrink-0 inline-flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-sm tracking-wide text-black transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(16,185,129,0.4)]"
            style={{
              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            }}
          >
            Start a Project
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default Process;
