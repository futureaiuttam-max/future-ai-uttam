import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Briefcase, ChevronRight, X, Sparkles, Check } from 'lucide-react';
import { PROJECTS } from '../data';
import { Project } from '../types';

export default function DemoWorks() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section
      id="work"
      className="py-12 relative"
    >
      <div className="w-full relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <span className="font-mono text-[10px] bg-neutral-100 text-neutral-600 px-2.5 py-1 rounded-full uppercase font-bold inline-block">
            Featured Projects
          </span>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-[#1a1a1a] tracking-tight">
            Portfolio Showcase
          </h2>
          <p className="font-sans text-neutral-500 text-sm sm:text-base">
            Explore a curated collection of live prototypes and designs built for maximum conversion potential.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="group rounded-[2rem] border border-neutral-200/60 bg-white hover:border-neutral-300 transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-2xs hover:shadow-xs"
            >
              {/* Image Banner */}
              <div className="relative overflow-hidden aspect-[4/3] w-full bg-neutral-100">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  referrerPolicy="no-referrer"
                />
                
                {/* Category Pill Overlays */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-black/90 backdrop-blur-xs text-white text-[9px] font-mono tracking-widest uppercase font-bold">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Text Area */}
              <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between">
                <div className="space-y-4">
                  <h3 className="font-sans font-extrabold text-xl sm:text-2xl text-neutral-900 tracking-tight leading-snug group-hover:text-neutral-950 transition-colors">
                    {project.title}
                  </h3>
                  <p className="font-sans text-neutral-500 text-xs sm:text-sm leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[9px] font-mono text-neutral-600 font-bold px-2.5 py-1 rounded-full bg-neutral-100 border border-neutral-200/60"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Trigger */}
                <div className="mt-8 pt-4 border-t border-neutral-100 flex justify-between items-center">
                  <span className="font-sans font-bold text-xs text-neutral-400">
                    Duration: {project.duration || 'Flexible'}
                  </span>
                  
                  <button
                    id={`view-study-${project.id}`}
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center space-x-1 text-xs font-bold tracking-widest uppercase text-neutral-900 hover:text-neutral-700 transition-colors cursor-pointer"
                  >
                    <span>View Details</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Coming Soon Block */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 p-8 rounded-[2rem] border border-dashed border-neutral-300 bg-white/60 text-center max-w-xl mx-auto space-y-3"
        >
          <div className="inline-flex h-8 w-8 rounded-full bg-neutral-100 items-center justify-center text-neutral-500">
            <Sparkles className="h-4 w-4 text-neutral-600" />
          </div>
          <h4 className="font-sans font-extrabold text-neutral-800 text-sm">
            More Projects Coming Soon
          </h4>
          <p className="font-sans text-neutral-500 text-xs leading-normal max-w-xs mx-auto">
            I am currently building exceptional digital experiences for other leading global businesses. Stay tuned!
          </p>
        </motion.div>
      </div>

      {/* Case Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            {/* Dark overlay backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-neutral-900/60 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
              className="relative w-full max-w-2xl bg-white border border-neutral-200 rounded-[2rem] shadow-2xl overflow-hidden z-10 flex flex-col"
            >
              {/* Close Button */}
              <button
                id="close-modal-btn"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/95 hover:bg-neutral-100 border border-neutral-200 text-neutral-600 hover:text-black transition-colors z-20 cursor-pointer shadow-3xs"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Cover Photo */}
              <div className="relative aspect-[16/9] w-full bg-neutral-100">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                <div className="absolute bottom-6 left-6">
                  <span className="px-3 py-1 rounded-full bg-black text-white text-[10px] font-mono font-bold tracking-widest uppercase">
                    {selectedProject.category}
                  </span>
                </div>
              </div>

              {/* Description Body */}
              <div className="p-6 sm:p-8 space-y-6">
                <div className="space-y-2">
                  <h3 className="font-sans font-extrabold text-2xl sm:text-3xl text-neutral-900 tracking-tight">
                    {selectedProject.title}
                  </h3>
                  <p className="font-sans text-neutral-600 text-xs sm:text-sm leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                {/* Metadata details row */}
                <div className="grid grid-cols-2 gap-4 py-4 border-y border-neutral-100">
                  <div className="flex items-center space-x-3 p-2.5 rounded-2xl bg-neutral-50 border border-neutral-200/40">
                    <div className="h-8 w-8 rounded-full bg-white border border-neutral-200 flex items-center justify-center text-neutral-600 shadow-3xs">
                      <Briefcase className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-mono text-[9px] text-neutral-400 uppercase tracking-wider font-semibold">
                        Client
                      </p>
                      <p className="font-sans text-xs font-bold text-neutral-800">
                        {selectedProject.clientName || 'Confidential'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 p-2.5 rounded-2xl bg-neutral-50 border border-neutral-200/40">
                    <div className="h-8 w-8 rounded-full bg-white border border-neutral-200 flex items-center justify-center text-neutral-600 shadow-3xs">
                      <Calendar className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-mono text-[9px] text-neutral-400 uppercase tracking-wider font-semibold">
                        Project Duration
                      </p>
                      <p className="font-sans text-xs font-bold text-neutral-800">
                        {selectedProject.duration || 'Flexible'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Value delivered list */}
                <div className="space-y-3.5">
                  <h4 className="font-sans font-bold text-neutral-900 text-sm tracking-tight">
                    Key Performance Indicators Achieved
                  </h4>
                  <ul className="grid grid-cols-1 gap-2.5">
                    {selectedProject.results.map((res, index) => (
                      <li
                        key={index}
                        className="flex items-start space-x-3 p-3 rounded-2xl bg-neutral-50/50 border border-neutral-200/40"
                      >
                        <div className="h-5 w-5 rounded-full bg-[#dff378] flex items-center justify-center text-neutral-900 flex-shrink-0">
                          <Check className="h-3 w-3" />
                        </div>
                        <span className="font-sans text-neutral-700 text-xs font-semibold leading-normal">
                          {res}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
