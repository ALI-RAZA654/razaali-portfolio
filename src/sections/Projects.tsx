import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';

/* ─── All projects ─────────────────────────────────────────────────── */
const allProjects = [
  /* ── Featured (always visible) ── */
  {
    id: 1,
    num: '01',
    category: 'Real Estate Website',
    title: 'Adarsh Park Heights',
    description:
      'A modern, responsive real estate website showcasing luxury apartments with elegant design and seamless user experience. High performance and automated lead generation system.',
    image: '/project1.png',
    tags: ['React', 'TypeScript', 'Framer Motion', 'Tailwind CSS'],
    live: 'https://adarshparkheights.info/',
  },
  {
    id: 2,
    num: '02',
    category: 'E-commerce Fashion',
    title: 'THE AMAZE Fashion',
    description:
      'A premium avant-garde streetwear and clothing brand website. Features a clean, minimal design with technical garment showcases and a high-converting shop experience.',
    image: '/project2.png',
    tags: ['React', 'Node.js', 'Stripe', 'Tailwind CSS'],
    live: 'https://theamazes.com/',
  },
  {
    id: 3,
    num: '03',
    category: 'Industrial Technology',
    title: 'Freez Dry',
    description:
      'A specialized platform for freeze-drying equipment and technology solutions. Designed for industrial-grade professional presentation and technical specification clarity.',
    image: '/project3.png',
    tags: ['Next.js', 'Prisma', 'PostgreSQL', 'Tailwind CSS'],
    live: 'https://freezdry.net/',
  },
  /* ── Extra (shown after "See All") ── */
  {
    id: 4,
    num: '04',
    category: 'Technology Solutions Website',
    title: 'Codezyra Codelabs',
    description:
      'A modern corporate website designed for Codezyra Codelabs to showcase their services, expertise, and enterprise solutions with a clean, professional, and high-converting UI.',
    image: '/project4.png',
    tags: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'PHP', 'MySQL'],
    live: 'https://codezyraa.vercel.app/',
  },
  {
    id: 5,
    num: '05',
    category: 'E-Commerce Website',
    title: 'Alharmain Foods',
    description:
      'A premium eCommerce website for Alharmain Foods, showcasing their heritage, products, and quality with a modern and elegant design. Fully responsive with fast performance.',
    image: '/project5.png',
    tags: ['HTML', 'CSS', 'JavaScript', 'jQuery', 'PHP', 'MySQL'],
    live: 'https://alharmain-dun.vercel.app/',
  },
  {
    id: 6,
    num: '06',
    category: 'Entrepreneurship Platform',
    title: 'Startup Portal',
    description:
      'A dynamic platform that connects aspiring entrepreneurs with mentors, resources, and business opportunities to help turn ideas into successful startups.',
    image: '/project6.png',
    tags: ['Laravel', 'JavaScript', 'Bootstrap', 'HTML', 'CSS', 'PHP'],
    live: '#',
  },
];

const featuredProjects = allProjects.slice(0, 3);
const extraProjects    = allProjects.slice(3);

/* ─── Single project row ──────────────────────────────────────────── */
const ProjectRow = ({
  project,
  index,
}: {
  project: (typeof allProjects)[0];
  index: number;
}) => {
  const isOdd = index % 2 !== 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col ${isOdd ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-20 items-center`}
    >
      {/* Image */}
      <div className="w-full lg:flex-1 group">
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#111] border border-white/5">
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-5">
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-black hover:bg-[#10b981] hover:text-white transition-all duration-300 hover:scale-110"
            >
              <ExternalLink size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Text */}
      <div className="lg:flex-1">
        <span className="text-7xl font-black text-white/[0.04] block mb-4 leading-none">
          {project.num}
        </span>
        <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#10b981] mb-4">
          {project.category}
        </p>
        <h3 className="text-4xl md:text-5xl font-black tracking-[-0.04em] mb-6">
          {project.title}
        </h3>
        <p className="text-white/50 text-base leading-relaxed mb-10 max-w-lg">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-10">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full border border-white/8 text-white/40 text-xs font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
        {project.live !== '#' && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-4 text-sm font-black uppercase tracking-[0.15em] hover:text-[#10b981] transition-colors group"
          >
            View Live Site
            <div className="w-8 h-[1px] bg-current group-hover:w-16 transition-all duration-300" />
          </a>
        )}
      </div>
    </motion.article>
  );
};

/* ─── Section ─────────────────────────────────────────────────────── */
const Projects = () => {
  const [showAll, setShowAll] = useState(false);

  return (
    <section id="projects" className="section-padding">
      <div className="container-max">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-24 gap-8">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#10b981] mb-4">
              Selected Work
            </p>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-7xl font-black tracking-[-0.04em] leading-[0.9]"
            >
              PROJECTS <br />
              <span className="text-white/20">THAT SHIPPED.</span>
            </motion.h2>
          </div>
        </div>

        {/* Featured projects (always visible) */}
        <div className="space-y-40">
          {featuredProjects.map((p, i) => (
            <ProjectRow key={p.id} project={p} index={i} />
          ))}
        </div>

        {/* Extra projects (animated expand) */}
        <AnimatePresence>
          {showAll && (
            <motion.div
              key="extra-projects"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="space-y-40 mt-40">
                {extraProjects.map((p, i) => (
                  <ProjectRow key={p.id} project={p} index={i + featuredProjects.length} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Toggle button */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 flex justify-center"
        >
          <button
            onClick={() => setShowAll((prev) => !prev)}
            className="group inline-flex items-center gap-4 text-white/40 hover:text-white text-sm font-black uppercase tracking-[0.2em] transition-colors duration-300"
          >
            {showAll ? (
              <>
                Show Less
                <div className="flex items-center gap-2">
                  <div className="h-[1px] w-10 bg-[#10b981] group-hover:w-5 transition-all duration-500" />
                  <ChevronUp size={14} className="text-[#10b981]" />
                </div>
              </>
            ) : (
              <>
                See All Projects
                <div className="flex items-center gap-2">
                  <div className="h-[1px] w-10 bg-[#10b981] group-hover:w-20 transition-all duration-500" />
                  <ChevronDown size={14} className="text-[#10b981] animate-bounce" />
                </div>
              </>
            )}
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
