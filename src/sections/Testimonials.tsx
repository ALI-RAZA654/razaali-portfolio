import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    // [REPLACE: real testimonial]
    quote:
      "Raza didn't just build our app — he challenged every assumption we had about what it should be. The result is a product our users obsess over. Conversion rate up 44% in month one.",
    author: 'James Wilson',
    role: 'Managing Director @ Adarsh Park Heights',
    avatar: 'https://i.pravatar.cc/150?u=jwilson',
  },
  {
    // [REPLACE: real testimonial]
    quote:
      'The fastest team I\'ve ever worked with. From wireframe to launch in 8 weeks. No bugs. No excuses. Just shipped code that performs.',
    author: 'Sarah Chen',
    role: 'Product Lead @ THE AMAZE Fashion',
    avatar: 'https://i.pravatar.cc/150?u=schen',
  },
  {
    // [REPLACE: real testimonial]
    quote:
      'We\'ve hired expensive agencies and in-house devs. Nothing matched the quality-to-speed ratio here. Our engineering team now uses Raza\'s codebase as the internal standard.',
    author: 'Marcus Thorne',
    role: 'Tech Lead @ Freez Dry',
    avatar: 'https://i.pravatar.cc/150?u=mthorne',
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const len = testimonials.length;

  const prev = () => setCurrent((c) => (c - 1 + len) % len);
  const next = () => setCurrent((c) => (c + 1) % len);

  return (
    <section className="section-padding relative overflow-hidden">
      {/* Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="text-[25vw] font-black text-white/[0.015] uppercase whitespace-nowrap">
          Reviews
        </span>
      </div>

      <div className="container-max relative z-10">
        <div className="text-center mb-20">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#10b981] mb-4">
            Social Proof
          </p>
          <h2 className="text-4xl md:text-6xl font-black tracking-[-0.04em]">
            Kind <span className="text-white/20">Words.</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="glass rounded-3xl p-8 md:p-16 relative min-h-[360px] flex flex-col justify-between">
            {/* Quotation mark */}
            <svg
              className="absolute top-8 left-8 opacity-10 text-[#10b981]"
              width="60"
              height="48"
              viewBox="0 0 60 48"
              fill="currentColor"
            >
              <path d="M0 48V29.333C0 12.267 10.667 2.4 32 0l2.667 5.333C24.267 7.2 18.667 12.8 17.333 22.133h9.334V48H0zm30.667 0V29.333C30.667 12.267 41.333 2.4 62.667 0l2.666 5.333c-10.4 1.867-16 7.467-17.333 16.8h9.333V48H30.667z" />
            </svg>

            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="text-center"
              >
                <p className="text-xl md:text-2xl leading-relaxed font-medium text-white/80 mb-12">
                  "{testimonials[current].quote}"
                </p>
                <div className="flex flex-col items-center gap-3">
                  <img
                    src={testimonials[current].avatar}
                    alt={testimonials[current].author}
                    className="w-14 h-14 rounded-full border-2 border-[#10b981]/40 object-cover"
                  />
                  <div>
                    <p className="font-black text-sm">{testimonials[current].author}</p>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-white/40 font-bold">
                      {testimonials[current].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div className="flex items-center justify-center gap-4 mt-10">
              <button
                onClick={prev}
                className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
              >
                <ChevronLeft size={18} />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === current ? 'w-8 bg-[#10b981]' : 'w-2 bg-white/20'
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
