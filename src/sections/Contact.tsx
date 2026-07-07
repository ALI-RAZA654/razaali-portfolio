import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Twitter, Linkedin, Github, Copy, Check } from 'lucide-react';

const socials = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Github, href: '#', label: 'GitHub' },
];

const EMAIL = 'ra7504321@gmail.com';

const Contact = () => {
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 right-0 w-[60vw] h-[60vh] bg-[#10b981]/5 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute top-1/4 left-0 w-[40vw] h-[40vh] bg-[#10b981]/3 rounded-full blur-[120px] pointer-events-none" />

      <div className="container-max relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Left */}
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#10b981] mb-5">
              Let's Work Together
            </p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
              className="text-5xl md:text-7xl font-black tracking-[-0.04em] leading-[0.88] mb-12"
            >
              LET'S BUILD
              <br />
              <span className="text-white/20">SOMETHING</span>
              <br />
              <span className="text-[#10b981]">REAL.</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="space-y-6 mb-12"
            >
              <div className="flex items-center gap-5 group">
                <a
                  href={`mailto:${EMAIL}`}
                  className="w-14 h-14 rounded-2xl bg-white/5 border border-white/8 flex items-center justify-center text-[#10b981] hover:bg-[#10b981] hover:text-black hover:border-[#10b981] transition-all duration-400 shrink-0"
                >
                  <Mail size={22} />
                </a>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/30 mb-0.5">
                    Email
                  </p>
                  <div className="flex items-center gap-3">
                    <a
                      href={`mailto:${EMAIL}`}
                      className="font-bold text-base hover:text-[#10b981] transition-colors truncate"
                    >
                      {EMAIL}
                    </a>
                    <button
                      onClick={copyEmail}
                      title="Copy email"
                      className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300"
                      style={{
                        background: copied ? 'rgba(16,185,129,0.15)' : 'rgba(255,255,255,0.05)',
                        border: copied ? '1px solid rgba(16,185,129,0.4)' : '1px solid rgba(255,255,255,0.08)',
                        color: copied ? '#10b981' : 'rgba(255,255,255,0.35)',
                      }}
                    >
                      {copied ? <Check size={13} /> : <Copy size={13} />}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:border-[#10b981] hover:text-[#10b981] transition-all duration-300"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            {sent ? (
              <div className="glass rounded-3xl p-12 flex flex-col items-center justify-center text-center min-h-[500px]">
                <div className="w-16 h-16 rounded-full bg-[#10b981]/20 border border-[#10b981]/40 flex items-center justify-center text-[#10b981] mb-6">
                  <Send size={24} />
                </div>
                <h3 className="text-2xl font-black mb-3">Message Sent!</h3>
                <p className="text-white/40">
                  I'll get back to you within 24 hours. Looking forward to working together.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="glass rounded-3xl p-8 md:p-12 space-y-5"
              >
                <div className="grid md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
                      Name
                    </label>
                    {/* [REPLACE: connect to backend form handler] */}
                    <input
                      type="text"
                      placeholder="John Doe"
                      required
                      className="w-full bg-white/5 border border-white/8 rounded-xl px-4 py-3.5 text-sm placeholder:text-white/20 focus:outline-none focus:border-[#10b981]/50 transition-colors"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="john@company.com"
                      required
                      className="w-full bg-white/5 border border-white/8 rounded-xl px-4 py-3.5 text-sm placeholder:text-white/20 focus:outline-none focus:border-[#10b981]/50 transition-colors"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Web Development, Mobile App, Consultation…"
                    required
                    className="w-full bg-white/5 border border-white/8 rounded-xl px-4 py-3.5 text-sm placeholder:text-white/20 focus:outline-none focus:border-[#10b981]/50 transition-colors"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
                    Tell me about your project
                  </label>
                  <textarea
                    rows={5}
                    placeholder="What are you trying to build? What's the problem you're solving?"
                    required
                    className="w-full bg-white/5 border border-white/8 rounded-xl px-4 py-3.5 text-sm placeholder:text-white/20 focus:outline-none focus:border-[#10b981]/50 transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-white text-black font-black text-sm uppercase tracking-[0.15em] rounded-xl flex items-center justify-center gap-3 hover:bg-[#10b981] hover:text-white transition-all duration-400 group"
                >
                  Send Message
                  <Send
                    size={16}
                    className="group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform"
                  />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
