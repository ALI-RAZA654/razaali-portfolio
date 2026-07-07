import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Code2, Smartphone, Brain, ShoppingBag, type LucideIcon } from 'lucide-react';

interface Service {
  icon: LucideIcon;
  label: string;
  title: string;
  description: string;
  tags: string[];
}

const services: Service[] = [
  {
    icon: Code2,
    label: '01',
    title: 'Web Development',
    description:
      'High-performance marketing sites, SaaS dashboards, and complex web apps built with React and Next.js. Every pixel measured against Lighthouse 95+.',
    tags: ['React', 'Next.js', 'TypeScript', 'Node.js'],
  },
  {
    icon: Smartphone,
    label: '02',
    title: 'Mobile Apps',
    description:
      'Cross-platform iOS & Android apps that feel genuinely native. Built with React Native and Expo — shipped on both stores in weeks, not months.',
    tags: ['React Native', 'Expo', 'Firebase'],
  },
  {
    icon: Brain,
    label: '03',
    title: 'AI Integration',
    description:
      'LLM-powered workflows, custom AI agents, and smart automation. I build AI features that actually work in production and don\'t just live in demos.',
    tags: ['OpenAI', 'LangChain', 'Python', 'RAG'],
  },
  {
    icon: ShoppingBag,
    label: '04',
    title: 'E-Commerce',
    description:
      'Custom Shopify themes and headless storefronts designed to convert. From product page to checkout, every detail engineered for revenue.',
    tags: ['Shopify', 'Hydrogen', 'Stripe'],
  },
];

const TiltCard = ({ service }: { service: Service }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const xS = useSpring(x, { stiffness: 300, damping: 30 });
  const yS = useSpring(y, { stiffness: 300, damping: 30 });
  const rotateX = useTransform(yS, [-0.5, 0.5], ['8deg', '-8deg']);
  const rotateY = useTransform(xS, [-0.5, 0.5], ['-8deg', '8deg']);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const onLeave = () => { x.set(0); y.set(0); };

  const Icon = service.icon;

  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      className="relative p-8 rounded-2xl border border-white/6 bg-white/[0.02] hover:bg-white/[0.05] hover:border-[#10b981]/20 transition-colors duration-500 cursor-none group"
    >
      <div style={{ transform: 'translateZ(40px)' }} className="flex flex-col h-full">
        <div className="flex justify-between items-start mb-8">
          <div className="w-12 h-12 rounded-xl bg-[#10b981]/10 border border-[#10b981]/20 flex items-center justify-center text-[#10b981] group-hover:bg-[#10b981] group-hover:text-black transition-all duration-500">
            <Icon size={22} />
          </div>
          <span className="text-5xl font-black text-white/6 group-hover:text-white/10 transition-colors">
            {service.label}
          </span>
        </div>
        <h3 className="text-xl font-black mb-4 tracking-[-0.02em]">{service.title}</h3>
        <p className="text-white/40 text-sm leading-relaxed mb-8">{service.description}</p>
        <div className="flex flex-wrap gap-2 mt-auto">
          {service.tags.map((tag) => (
            <span key={tag} className="text-[10px] uppercase tracking-[0.15em] font-bold px-3 py-1 rounded-full bg-white/5 text-white/40">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Services = () => {
  return (
    <section id="services" className="section-padding bg-[#070707]">
      <div className="container-max">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-20 gap-8">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#10b981] mb-4">Expertise</p>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-6xl font-black tracking-[-0.04em]"
            >
              Solutions for <br />
              <span className="text-white/20">the Modern Era.</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-white/30 text-sm max-w-xs leading-relaxed hidden md:block text-right"
          >
            Every engagement is scoped precisely. No retainers masking bloat — you pay for work that ships.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.7 }}
            >
              <TiltCard service={s} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
