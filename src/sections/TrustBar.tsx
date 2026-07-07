import React from 'react';
import { motion } from 'framer-motion';

const items = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'Python',
  'AWS', 'Google Cloud', 'Stripe', 'PostgreSQL', 'Tailwind CSS',
  'Framer Motion', 'GSAP', 'Three.js', 'Docker', 'Kubernetes',
  'GraphQL', 'Redis', 'Supabase', 'Vercel', 'Figma',
];

const MarqueeRow = ({ direction = 1 }: { direction?: number }) => {
  const doubled = [...items, ...items];
  return (
    <div className="flex overflow-hidden whitespace-nowrap">
      <motion.div
        animate={{ x: direction === 1 ? ['0%', '-50%'] : ['-50%', '0%'] }}
        transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
        className="flex gap-12 items-center pr-12 shrink-0"
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="text-2xl md:text-4xl font-black tracking-widest text-white/20 hover:text-[#059669] hover:scale-110 transition-all duration-300 select-none cursor-default"
          >
            {item.toUpperCase()}
          </span>
        ))}
      </motion.div>
    </div>
  );
};

const TrustBar = () => {
  return (
    <section className="py-14 border-y border-white/[0.04] bg-white/[0.01] overflow-hidden space-y-5">
      <MarqueeRow direction={1} />
      <MarqueeRow direction={-1} />
    </section>
  );
};

export default TrustBar;
