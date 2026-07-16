import { motion } from 'motion/react';
import { Check, Target, TrendingUp, ShieldCheck } from 'lucide-react';
import { RESULTS_DELIVERED } from '../data';

export default function Results() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section
      id="results"
      className="py-12 relative"
    >
      <div className="w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Side Bento Block: Business Philosophy */}
          <div className="lg:col-span-6 bg-white border border-neutral-200/60 rounded-[2rem] p-8 md:p-10 shadow-xs flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <span className="font-mono text-[10px] bg-neutral-100 text-neutral-600 px-2.5 py-1 rounded-full uppercase font-bold inline-block">
                Business Value
              </span>
              <h2 className="font-sans font-extrabold text-2xl sm:text-3xl text-[#1a1a1a] tracking-tight leading-tight">
                I Focus on Creating Designs That Help Businesses Grow
              </h2>
              <p className="font-sans text-neutral-500 text-sm sm:text-base leading-relaxed">
                Design is more than just making pages look beautiful. It is about understanding user psychology, structuring information clearly, and engineering frictionless journeys that turn cold traffic into warm leads.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-neutral-100">
              <div className="flex items-start space-x-3">
                <div className="p-2 rounded-xl bg-[#dff378]/30 border border-[#dff378]/60 flex items-center justify-center text-[#1a1a1a]">
                  <TrendingUp className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-[#1a1a1a] text-sm">
                    Conversion-Optimized Layouts
                  </h4>
                  <p className="font-sans text-neutral-500 text-xs mt-0.5">
                    Structure that guides the eye naturally to CTAs.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="p-2 rounded-xl bg-neutral-100 border border-neutral-200 flex items-center justify-center text-[#1a1a1a]">
                  <Target className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-[#1a1a1a] text-sm">
                    Strategic Branding Alignment
                  </h4>
                  <p className="font-sans text-neutral-500 text-xs mt-0.5">
                    Aligning visual design directly to your audience demographics.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side Bento Block: Staggered Checklist Grid */}
          <div className="lg:col-span-6 bg-white border border-neutral-200/60 rounded-[2rem] p-8 md:p-10 shadow-xs flex flex-col justify-between">
            <div>
              <h3 className="font-sans font-extrabold text-[#1a1a1a] text-lg mb-6 tracking-tight flex items-center space-x-2">
                <ShieldCheck className="h-5 w-5 text-neutral-950" />
                <span>What You Can Expect From Me</span>
              </h3>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-3"
              >
                {RESULTS_DELIVERED.map((result) => (
                  <motion.div
                    key={result}
                    variants={itemVariants}
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center space-x-3 p-3.5 rounded-2xl bg-neutral-50/50 border border-neutral-200/40 hover:border-neutral-300 transition-all duration-200 cursor-default"
                  >
                    <div className="h-5 w-5 rounded-full bg-black flex items-center justify-center text-white flex-shrink-0">
                      <Check className="h-3 w-3" />
                    </div>
                    <span className="font-sans font-bold text-xs sm:text-sm text-neutral-800 leading-tight">
                      {result}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
