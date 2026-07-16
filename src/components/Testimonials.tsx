import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  const renderStars = (count: number) => {
    return Array.from({ length: count }).map((_, i) => (
      <Star key={i} className="h-3.5 w-3.5 fill-[#1a1a1a] text-[#1a1a1a]" />
    ));
  };

  const getClientInitials = (name: string) => {
    return name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .toUpperCase();
  };

  return (
    <section
      id="testimonials"
      className="py-12 relative"
    >
      <div className="w-full relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <span className="font-mono text-[10px] bg-neutral-100 text-neutral-600 px-2.5 py-1 rounded-full uppercase font-bold inline-block">
            Testimonials
          </span>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-[#1a1a1a] tracking-tight">
            What Clients Say
          </h2>
          <p className="font-sans text-neutral-500 text-sm sm:text-base">
            Read direct feedback from businesses and startups who partnered with me to elevate their products.
          </p>
        </div>

        {/* Deck Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {TESTIMONIALS.map((test) => (
            <motion.div
              key={test.id}
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="p-8 rounded-[2rem] border border-neutral-200/60 bg-white transition-all duration-300 flex flex-col justify-between shadow-2xs hover:shadow-xs"
            >
              <div className="space-y-4">
                {/* Header: Stars & Quote Icon */}
                <div className="flex justify-between items-center">
                  <div className="flex space-x-1">
                    {renderStars(test.stars)}
                  </div>
                  <Quote className="h-5 w-5 text-neutral-200" />
                </div>

                {/* Comment quote text */}
                <p className="font-sans text-neutral-700 text-sm italic leading-relaxed">
                  "{test.comment}"
                </p>
              </div>

              {/* Author footer info */}
              <div className="mt-8 pt-4 border-t border-neutral-100 flex items-center space-x-3.5">
                {/* Initials badge avatar */}
                <div className="h-9 w-9 rounded-full bg-neutral-100 border border-neutral-200 flex items-center justify-center font-mono font-extrabold text-neutral-800 text-xs">
                  {getClientInitials(test.clientName)}
                </div>
                <div>
                  <h4 className="font-sans font-extrabold text-neutral-900 text-xs sm:text-sm">
                    {test.clientName}
                  </h4>
                  <p className="font-mono text-neutral-400 text-[9px] uppercase tracking-wider font-bold mt-0.5">
                    {test.clientRole}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
