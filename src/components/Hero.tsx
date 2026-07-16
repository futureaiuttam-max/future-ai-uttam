import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Figma, Terminal, Layers } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.05,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const handleScrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative pt-24 pb-8"
    >
      <div className="relative w-full z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
          {/* Bento Main Core - Text block */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-8 bg-white border border-neutral-200/60 rounded-[2rem] p-8 md:p-12 flex flex-col justify-between shadow-xs space-y-8"
          >
            <div className="space-y-6">
              {/* Status Pill */}
              <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-neutral-50 border border-neutral-200 text-xs text-neutral-600 font-mono tracking-wide">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                <span>Ready for New Client Projects</span>
              </div>

              {/* Headline */}
              <h1 className="font-sans font-extrabold text-3xl sm:text-5xl lg:text-6xl text-[#1a1a1a] tracking-tight leading-[1.1] max-w-2xl">
                I Design Landing Pages That{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-900 via-neutral-700 to-black underline decoration-[#dff378] decoration-4 underline-offset-8">
                  Turn Visitors Into Customers.
                </span>
              </h1>

              {/* Subheadline */}
              <p className="font-sans text-neutral-500 text-base sm:text-lg leading-relaxed max-w-2xl">
                {PERSONAL_INFO.subheadline}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto pt-4">
              <button
                id="hero-cta-consultation"
                onClick={() => handleScrollTo('#contact')}
                className="px-6 py-3.5 rounded-full bg-[#1a1a1a] hover:bg-neutral-850 text-white font-bold text-sm tracking-wide shadow-xs transition-all duration-200 flex items-center justify-center space-x-2 group cursor-pointer"
              >
                <span>Book a Free Consultation</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                id="hero-cta-work"
                onClick={() => handleScrollTo('#work')}
                className="px-6 py-3.5 rounded-full bg-white hover:bg-neutral-50 text-neutral-800 hover:text-black font-bold text-sm tracking-wide border border-neutral-200 transition-all duration-200 text-center cursor-pointer shadow-2xs"
              >
                View My Work
              </button>
            </div>
          </motion.div>

          {/* Highlights Bento Cards (Right side) */}
          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {PERSONAL_INFO.quickHighlights.map((hl, index) => {
              // Custom colors for different Highlights to build visual rhythm
              let bgStyle = "bg-white border border-neutral-200/60 text-neutral-900";
              let iconBg = "bg-neutral-100 text-neutral-700";
              let pillColor = "bg-[#1a1a1a]/5 text-neutral-600";
              
              if (index === 0) {
                // Experience Highlight gets a vibrant color block
                bgStyle = "bg-[#dff378] border border-neutral-300/40 text-neutral-900";
                iconBg = "bg-white/60 text-neutral-900 shadow-3xs";
                pillColor = "bg-black/10 text-neutral-800";
              } else if (index === 3) {
                // Stack highlight gets a sleek dark block
                bgStyle = "bg-[#1a1a1a] border border-neutral-800 text-white";
                iconBg = "bg-neutral-800 text-white";
                pillColor = "bg-white/10 text-neutral-300";
              }

              return (
                <motion.div
                  key={hl.label}
                  variants={itemVariants}
                  whileHover={{ y: -3 }}
                  className={`p-6 rounded-[2rem] flex flex-col justify-between h-40 shadow-2xs transition-all duration-300 ${bgStyle}`}
                >
                  <div className="flex items-start justify-between">
                    <span className={`font-mono text-[9px] px-2 py-0.5 rounded-full font-bold tracking-widest uppercase ${pillColor}`}>
                      {hl.label}
                    </span>
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center ${iconBg}`}>
                      {index === 0 && <Layers className="h-4 w-4" />}
                      {index === 1 && <Sparkles className="h-4 w-4" />}
                      {index === 2 && <Terminal className="h-4 w-4" />}
                      {index === 3 && <Figma className="h-4 w-4" />}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-sans font-extrabold text-lg sm:text-xl tracking-tight leading-snug">
                      {hl.value}
                    </h3>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
