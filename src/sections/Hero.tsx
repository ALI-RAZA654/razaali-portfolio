import React, { useState, useEffect } from 'react';
import { motion, type Transition } from 'framer-motion';
import { Monitor, Cloud, Users, GraduationCap, Rocket, Code, ArrowRight, Phone, BookOpen } from 'lucide-react';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { type: 'tween', duration: 0.85, delay: delay } as Transition,
});

const floatAnimation = (delay = 0) => ({
  animate: { y: [0, -10, 0] },
  transition: { 
    duration: 3, 
    repeat: Infinity, 
    ease: "easeInOut",
    delay: delay
  } as Transition
});

// Adding custom font via style injected to avoid external css dependency issues
const CustomStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap');
    
    .font-cursive {
      font-family: 'Great Vibes', cursive;
    }
    
    .typing-cursor {
      display: inline-block;
      width: 2px;
      height: 1em;
      background-color: white;
      margin-left: 4px;
      animation: blink 1s step-end infinite;
      vertical-align: middle;
    }
    
    @keyframes blink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0; }
    }
    
    .orbiting-circle {
      position: absolute;
      border-radius: 50%;
      border: 1px solid rgba(255, 255, 255, 0.05);
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
    }

    .gradient-border-box {
      background: linear-gradient(#0a0a0a, #0a0a0a) padding-box,
                  linear-gradient(to right, #10b981, #059669) border-box;
      border: 2px solid transparent;
      border-radius: 1rem;
    }
  `}</style>
);

const Hero = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const roles = ["Web Developer", "UI/UX Designer", "Full-Stack Engineer", "Full-Stack Developer", "QA Tester"];

  useEffect(() => {
    const i = loopNum % roles.length;
    const fullText = roles[i];

    const timer = setTimeout(() => {
      if (isDeleting) {
        setText(fullText.substring(0, text.length - 1));
        setTypingSpeed(50);
      } else {
        setText(fullText.substring(0, text.length + 1));
        setTypingSpeed(100);
      }

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0a0a0a]">
      <CustomStyles />
      
      {/* Background gradients and particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#10b981]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#10b981]/10 rounded-full blur-[120px]" />
      </div>

      <div className="container-max section-padding relative z-10 pt-32">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-8 items-center">
          
          {/* Left Column - Content */}
          <div className="flex flex-col items-start text-left z-20">
            <motion.div {...fadeUp(0)} className="text-[#10b981] font-bold mb-4 tracking-wide">
              Hello, I'm
            </motion.div>
            
            <motion.h1 
              {...fadeUp(0.1)}
              className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight leading-none"
            >
              Raza Ali
            </motion.h1>
            
            <motion.div 
              {...fadeUp(0.2)}
              className="text-2xl md:text-3xl text-gray-400 font-medium mb-8 flex items-center"
            >
              I'm a <span className="ml-2 text-transparent bg-clip-text bg-gradient-to-r from-[#10b981] to-[#34d399] font-bold">{text}</span><span className="typing-cursor"></span>
            </motion.div>
            
            <motion.p 
              {...fadeUp(0.3)}
              className="text-gray-400 max-w-lg mb-10 text-lg leading-relaxed"
            >
              Passionate developer and designer focused on building practical applications, exploring modern technologies, and continuously improving through dedicated learning.
            </motion.p>
            
            <motion.div {...fadeUp(0.4)} className="flex flex-wrap items-center gap-5">
              <a 
                href="#projects"
                className="flex items-center gap-2 bg-gradient-to-r from-[#10b981] to-[#059669] text-white px-7 py-3.5 rounded-full font-bold shadow-[0_4px_20px_rgba(16,185,129,0.3)] hover:scale-105 hover:shadow-[0_4px_25px_rgba(16,185,129,0.5)] transition-all duration-300"
              >
                View Projects
                <ArrowRight size={20} />
              </a>
              
              <a 
                href="#contact"
                className="flex items-center gap-2 border border-white/20 text-white px-7 py-3.5 rounded-full font-bold hover:bg-white/5 transition-all duration-300"
              >
                <Phone size={20} />
                Book a Call
              </a>
            </motion.div>
          </div>

          {/* Right Column - Interactive / Animated Visuals */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
            className="relative w-full max-w-[500px] md:max-w-[600px] aspect-square mx-auto flex items-center justify-center mt-12 lg:mt-0"
          >
            {/* Concentric Circles Background */}
            <div className="orbiting-circle w-full h-full border-white/5" />
            <div className="orbiting-circle w-[75%] h-[75%] border-white/10" />
            <div className="orbiting-circle w-[50%] h-[50%] border-white/5" />
            
            {/* Central Main Avatar */}
            <motion.div 
              className="relative z-20 w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-full p-1 bg-gradient-to-tr from-[#34d399] via-[#10b981] to-[#059669] shadow-[0_0_30px_rgba(16,185,129,0.3)]"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="w-full h-full rounded-full overflow-hidden bg-gray-900 border-2 sm:border-4 border-[#0a0a0a]">
                <img 
                  src="/profile.jpg" 
                  alt="Raza Ali" 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Name Plate */}
              <div className="absolute -bottom-6 sm:-bottom-8 left-1/2 -translate-x-1/2 w-[220px] sm:w-[280px] gradient-border-box px-4 py-2 sm:px-6 sm:py-3 text-center shadow-xl z-30">
                <h3 className="font-cursive text-2xl sm:text-4xl bg-clip-text text-transparent bg-gradient-to-r from-[#34d399] to-[#10b981] mb-0 sm:mb-1 tracking-wider filter drop-shadow-md">
                  Raza Ali
                </h3>
                <p className="text-[8px] sm:text-[10px] font-bold text-gray-400 tracking-[0.2em] uppercase">
                  Web Developer & Designer
                </p>
              </div>
            </motion.div>

            {/* Orbiting Elements */}
            <motion.div 
              {...floatAnimation(0)}
              className="absolute top-[5%] left-[10%] sm:top-[8%] sm:left-[18%] flex flex-col items-center gap-1 sm:gap-2 z-30"
            >
              <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-[#0a0a0a] border-2 border-[#10b981]/50 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                <Monitor className="text-[#10b981] w-[18px] h-[18px] sm:w-6 sm:h-6" />
              </div>
              <span className="text-[10px] sm:text-xs font-bold text-white shadow-black drop-shadow-lg">Developer</span>
            </motion.div>

            <motion.div 
              {...floatAnimation(1)}
              className="absolute top-[10%] right-[15%] sm:top-[12%] sm:right-[22%] flex flex-col items-center gap-1 sm:gap-2 z-30"
            >
              <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-[#0a0a0a] border-2 border-[#10b981]/50 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                <Cloud className="text-[#10b981] w-[18px] h-[18px] sm:w-6 sm:h-6" />
              </div>
              <span className="text-[10px] sm:text-xs font-bold text-white shadow-black drop-shadow-lg">Bug Fix</span>
            </motion.div>

            <motion.div 
              {...floatAnimation(2)}
              className="absolute top-[35%] -right-[5%] sm:right-[2%] flex flex-col items-center gap-1 sm:gap-2 z-30"
            >
              <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-[#0a0a0a] border-2 border-[#10b981]/50 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                <Users className="text-[#10b981] w-[18px] h-[18px] sm:w-6 sm:h-6" />
              </div>
              <span className="text-[10px] sm:text-xs font-bold text-white shadow-black drop-shadow-lg">Team Player</span>
            </motion.div>

            <motion.div 
              {...floatAnimation(0.5)}
              className="absolute bottom-[15%] right-[0%] sm:bottom-[20%] sm:right-[5%] flex flex-col items-center gap-1 sm:gap-2 z-30"
            >
              <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-[#0a0a0a] border-2 border-[#10b981]/50 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                <GraduationCap className="text-[#10b981] w-[18px] h-[18px] sm:w-6 sm:h-6" />
              </div>
              <span className="text-[10px] sm:text-xs font-bold text-white shadow-black drop-shadow-lg">Student</span>
            </motion.div>


            <motion.div 
              {...floatAnimation(2.5)}
              className="absolute bottom-[18%] left-[0%] sm:bottom-[22%] sm:left-[5%] flex flex-col items-center gap-1 sm:gap-2 z-30"
            >
              <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-[#0a0a0a] border-2 border-[#10b981]/50 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                <Rocket className="text-[#10b981] w-[18px] h-[18px] sm:w-6 sm:h-6" />
              </div>
              <span className="text-[10px] sm:text-xs font-bold text-white shadow-black drop-shadow-lg">Problem Solver</span>
            </motion.div>

            <motion.div 
              {...floatAnimation(0.8)}
              className="absolute top-[38%] -left-[5%] sm:left-[0%] flex flex-col items-center gap-1 sm:gap-2 z-30"
            >
              <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-[#0a0a0a] border-2 border-[#10b981]/50 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                <Code className="text-[#10b981] w-[18px] h-[18px] sm:w-6 sm:h-6" />
              </div>
              <span className="text-[10px] sm:text-xs font-bold text-white shadow-black drop-shadow-lg">Code Enthusiast</span>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

