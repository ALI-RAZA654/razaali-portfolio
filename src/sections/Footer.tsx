import React from 'react';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="py-10 border-t border-white/5 bg-[#050505]">
      <div className="container-max px-6 md:px-12 lg:px-20">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2.5 font-black tracking-[-0.04em]">
            <div className="w-6 h-6 bg-[#10b981] rounded-full flex items-center justify-center">
              <span className="text-black text-[9px] font-black">RA</span>
            </div>
            <span className="text-sm">RAZA ALI</span>
          </div>

          {/* Availability badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[#10b981]/20 bg-[#10b981]/5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute h-full w-full rounded-full bg-[#10b981] opacity-60" />
              <span className="relative h-2 w-2 rounded-full bg-[#10b981]" />
            </span>
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#10b981]">
              Available for new projects
            </span>
          </div>

          {/* Copyright & links */}
          <div className="flex items-center gap-6 text-[10px] font-bold uppercase tracking-[0.15em] text-white/30">
            <span>© {year} Raza Ali</span>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
