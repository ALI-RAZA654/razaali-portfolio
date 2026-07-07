import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface StatProps {
  end: number;
  suffix?: React.ReactNode;
  label: string;
}

const AnimatedStat = ({ end, suffix = '+', label }: StatProps) => {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.6 });
  const hasRun = useRef(false);

  useEffect(() => {
    if (!inView || hasRun.current) return;
    hasRun.current = true;
    let start = 0;
    const duration = 1800;
    const step = Math.ceil(end / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, end]);

  return (
    <div ref={ref}>
      <div className="text-5xl md:text-6xl font-black tracking-[-0.04em] text-white mb-2">
        {count}
        <span className="text-[#10b981]">{suffix}</span>
      </div>
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/40">{label}</p>
    </div>
  );
};

const About = () => {
  return (
    <section id="about" className="section-padding">
      <div className="container-max">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-20 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-[#111] transition-all duration-1000 shadow-2xl">
              {/* User Photo */}
              <img
                src="/profile.jpg"
                alt="Raza Ali — Web Developer & Designer"
                className="w-full h-full object-cover object-top"
              />
            </div>
            {/* Accent blob */}
            <div className="absolute -bottom-10 -right-10 w-56 h-56 bg-[#10b981]/10 rounded-full blur-3xl pointer-events-none" />
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#10b981] mb-5">Who I Am</p>
            <h2 className="text-4xl md:text-6xl font-black tracking-[-0.04em] leading-[0.92] mb-8 text-[#059669]">
              Engineering Web Solutions <br />
              <span className="text-white/25">That Power</span>
              <br />Business Growth
            </h2>
            <p className="text-white/50 text-lg leading-relaxed mb-6">
              I'm a Full Stack Web Developer with 5+ years of experience delivering modern web solutions for startups, agencies, and growing businesses worldwide. I build fast, scalable, SEO-friendly, and user-focused applications that combine clean design with powerful functionality.
            </p>
            <p className="text-white/50 text-lg leading-relaxed mb-14">
              Every project is developed with performance, security, scalability, and long-term maintainability in mind. My goal isn't simply to write code it's to create digital products that users enjoy and businesses can rely on.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
              <AnimatedStat end={5}  label="Years Experience" />
              <AnimatedStat end={30} label="Projects Delivered" />
              <AnimatedStat end={20} label="Happy Clients" />
              <AnimatedStat end={5}  suffix={<span className="text-[#059669]">★</span>} label="Rating" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
