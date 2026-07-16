import { motion } from 'motion/react';
import { Heart, Leaf, User, Rocket, MapPin, CheckCircle, Award } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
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

  const getIndustryIcon = (industry: string) => {
    switch (industry) {
      case 'Healthcare':
        return <Heart className="h-5 w-5 text-red-500" />;
      case 'Nature & Wellness':
        return <Leaf className="h-5 w-5 text-emerald-600" />;
      case 'Personal Brands':
        return <User className="h-5 w-5 text-blue-500" />;
      case 'Startups':
        return <Rocket className="h-5 w-5 text-purple-500" />;
      case 'Local Businesses':
        return <MapPin className="h-5 w-5 text-amber-600" />;
      default:
        return <CheckCircle className="h-5 w-5 text-emerald-600" />;
    }
  };

  const getIndustryBg = (industry: string) => {
    switch (industry) {
      case 'Healthcare':
        return 'bg-red-50 border-red-100';
      case 'Nature & Wellness':
        return 'bg-emerald-50 border-emerald-100';
      case 'Personal Brands':
        return 'bg-blue-50 border-blue-100';
      case 'Startups':
        return 'bg-purple-50 border-purple-100';
      case 'Local Businesses':
        return 'bg-amber-50 border-amber-100';
      default:
        return 'bg-emerald-50 border-emerald-100';
    }
  };

  return (
    <section
      id="about"
      className="py-12 relative"
    >
      <div className="w-full relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          {/* Left Column: Avatar & Quick Info Card (Bento block) */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            <motion.div
              variants={itemVariants}
              className="relative w-full rounded-[2rem] p-1 bg-white border border-neutral-200/60 shadow-xs group"
            >
              <div className="relative w-full aspect-square bg-neutral-100 rounded-[1.8rem] overflow-hidden">
                <img
                  src={PERSONAL_INFO.avatar}
                  alt={PERSONAL_INFO.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Years badge overlay (styled like premium dark bento item inside) */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-black/90 backdrop-blur-md border border-neutral-800 shadow-xl flex items-center space-x-3 text-white">
                  <div className="h-10 w-10 rounded-full bg-[#dff378] flex items-center justify-center text-zinc-950">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-sans font-bold text-white text-sm leading-none">
                      UI/UX Designer
                    </p>
                    <p className="font-mono text-neutral-400 text-[9px] mt-1 tracking-wider uppercase">
                      2+ Years of Experience
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Educational Foundation Bento Card */}
            <motion.div
              variants={itemVariants}
              className="p-6 rounded-[2rem] bg-[#1a1a1a] border border-neutral-800 text-white flex flex-col justify-between shadow-xs h-36"
            >
              <p className="font-mono text-[9px] text-[#dff378] tracking-wider uppercase font-bold">
                Educational Foundation
              </p>
              <div>
                <p className="font-sans font-extrabold text-lg sm:text-xl text-white">
                  Diploma in Computer Engineering
                </p>
                <p className="text-xs text-neutral-400 mt-1">Providing technical logic to pixel perfection.</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Bio, Tools, and Industries in nested bento layout */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            {/* Bio Bento Block */}
            <motion.div
              variants={itemVariants}
              className="bg-white border border-neutral-200/60 rounded-[2rem] p-8 md:p-10 shadow-xs space-y-6"
            >
              {/* Section Header */}
              <div className="space-y-2">
                <span className="font-mono text-[10px] bg-neutral-100 text-neutral-600 px-2.5 py-1 rounded-full uppercase font-bold">
                  Behind The Screen
                </span>
                <h2 className="font-sans font-extrabold text-2xl sm:text-3xl text-[#1a1a1a] tracking-tight">
                  About {PERSONAL_INFO.name}
                </h2>
              </div>

              {/* Paragraphs */}
              <div className="space-y-4 text-neutral-600 leading-relaxed text-sm sm:text-base">
                {PERSONAL_INFO.bioParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </motion.div>

            {/* Tools & Workflows Bento Block */}
            <motion.div
              variants={itemVariants}
              className="bg-white border border-neutral-200/60 rounded-[2rem] p-8 shadow-xs space-y-4"
            >
              <h3 className="font-sans font-extrabold text-neutral-900 text-lg tracking-tight">
                Tools & Workflows I Use
              </h3>
              <div className="flex flex-wrap gap-2">
                {PERSONAL_INFO.tools.map((tool) => (
                  <div
                    key={tool}
                    className="px-4 py-2 rounded-full bg-neutral-50 border border-neutral-200/60 hover:bg-[#dff378] hover:border-neutral-300 transition-all text-xs text-neutral-700 font-semibold hover:text-neutral-900 cursor-default shadow-3xs"
                  >
                    {tool}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Industries Bento Block */}
            <motion.div
              variants={itemVariants}
              className="bg-white border border-neutral-200/60 rounded-[2rem] p-8 shadow-xs space-y-4"
            >
              <h3 className="font-sans font-extrabold text-neutral-900 text-lg tracking-tight">
                Industries I Love Working With
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {PERSONAL_INFO.industries.map((ind) => (
                  <div
                    key={ind}
                    className="p-3.5 rounded-2xl bg-neutral-50/50 border border-neutral-200/40 hover:border-neutral-300 transition-colors flex items-center space-x-3 shadow-3xs"
                  >
                    <div className={`p-2 rounded-xl border flex items-center justify-center ${getIndustryBg(ind)}`}>
                      {getIndustryIcon(ind)}
                    </div>
                    <span className="font-sans font-bold text-xs sm:text-sm text-neutral-800">
                      {ind}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
