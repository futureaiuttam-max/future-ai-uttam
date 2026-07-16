import { motion } from 'motion/react';
import { Layout, TrendingUp, Monitor, PenTool, Zap, Sparkles } from 'lucide-react';
import { SERVICES } from '../data';

export default function Services() {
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

  const getServiceIcon = (iconName: string) => {
    const iconClass = "h-5 w-5 text-[#1a1a1a]";
    switch (iconName) {
      case 'Layout':
        return <Layout className={iconClass} />;
      case 'TrendingUp':
        return <TrendingUp className={iconClass} />;
      case 'Monitor':
        return <Monitor className={iconClass} />;
      case 'PenTool':
        return <PenTool className={iconClass} />;
      case 'Zap':
        return <Zap className={iconClass} />;
      case 'Sparkles':
        return <Sparkles className={iconClass} />;
      default:
        return <Layout className={iconClass} />;
    }
  };

  return (
    <section
      id="services"
      className="py-12 relative"
    >
      <div className="w-full relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <span className="font-mono text-[10px] bg-neutral-100 text-neutral-600 px-2.5 py-1 rounded-full uppercase font-bold inline-block">
            My Services
          </span>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-[#1a1a1a] tracking-tight">
            Comprehensive Digital Craftsmanship
          </h2>
          <p className="font-sans text-neutral-500 text-sm sm:text-base">
            I offer tailored design solutions engineered to transform concepts into pixel-perfect, high-converting digital products.
          </p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SERVICES.map((service, i) => {
            // Give one of the core services a dynamic accent card bg for bento feel
            let cardBg = "bg-white border border-neutral-200/60 text-[#1a1a1a]";
            let iconWrapper = "bg-neutral-100 border border-neutral-200";
            let bulletColor = "bg-neutral-400";
            
            if (i === 1) {
              // High-converting landing pages gets the yellow lime theme highlight
              cardBg = "bg-[#dff378] border border-neutral-300/40 text-neutral-900";
              iconWrapper = "bg-white border border-neutral-300/40 shadow-3xs";
              bulletColor = "bg-neutral-800";
            }

            return (
              <motion.div
                key={service.id}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                className={`p-8 rounded-[2rem] shadow-2xs transition-all duration-300 flex flex-col justify-between ${cardBg}`}
              >
                <div className="space-y-6">
                  {/* Icon Wrapper */}
                  <div className={`h-10 w-10 rounded-full flex items-center justify-center ${iconWrapper}`}>
                    {getServiceIcon(service.iconName)}
                  </div>

                  {/* Content */}
                  <div className="space-y-2">
                    <h3 className="font-sans font-extrabold text-xl tracking-tight">
                      {service.title}
                    </h3>
                    <p className="font-sans opacity-80 text-xs sm:text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Sub-details list */}
                  <ul className="space-y-2.5 pt-4 border-t border-black/5">
                    {service.detailsList.map((detail, index) => (
                      <li key={index} className="flex items-start space-x-2.5">
                        <span className={`h-1.5 w-1.5 rounded-full mt-1.5 flex-shrink-0 ${bulletColor}`} />
                        <span className="font-sans opacity-95 text-xs font-medium leading-normal">
                          {detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tools Used indicator */}
                <div className="mt-8 pt-4 border-t border-black/5 flex flex-wrap gap-1.5 items-center">
                  <span className="font-mono text-[8px] opacity-60 uppercase tracking-widest mr-1">
                    STACK:
                  </span>
                  {service.toolsUsed.map((tool) => (
                    <span
                      key={tool}
                      className="font-mono text-[9px] font-bold px-2.5 py-0.5 rounded-full bg-black/5 border border-black/5"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
