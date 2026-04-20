import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { User, Code, Palette, Zap } from 'lucide-react';

const stats = [
  { label: 'Status', value: 'Fresher' },
  { label: 'Academic Projects', value: '8+' },
  { label: 'Certifications', value: '3+' },
  { label: 'Cups of Coffee', value: '∞' },
];

function ScrollFocusPhrase({ phrase, progress, range }: { phrase: string; progress: any; range: [number, number]; key?: any }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  const color = useTransform(progress, range, ["#475569", "#ff4e00"]);
  const fontWeight = useTransform(progress, range, [400, 800]);
  const scale = useTransform(progress, range, [0.98, 1]);

  return (
    <motion.span 
      style={{ opacity, color, fontWeight, scale }}
      className="inline-block mr-3 origin-left"
    >
      {phrase}
    </motion.span>
  );
}

export default function About() {
  const targetRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: textRef,
    offset: ["start 85%", "end 15%"]
  });

  const cardsY = useTransform(scrollYProgress, [0, 1], ["0%", "-5%"]);
  const decoY = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  const quote = [
    { text: "If I have the belief", range: [0, 0.12] },
    { text: "that I can do it,", range: [0.12, 0.24] },
    { text: "I shall surely acquire", range: [0.24, 0.36] },
    { text: "the capacity to do it", range: [0.36, 0.48] },
    { text: "even if I may not have it", range: [0.48, 0.60] },
    { text: "at the beginning.", range: [0.60, 0.75] }
  ];

  return (
    <section id="about" ref={targetRef} className="py-32 md:py-48 relative overflow-hidden">
      {/* Parallax Background Decorations */}
      <motion.div 
        style={{ y: decoY }}
        className="absolute top-0 right-0 w-96 h-96 bg-[#ff4e00]/5 blur-[120px] rounded-full pointer-events-none" 
      />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 md:gap-32 items-start">
          <div ref={textRef} className="md:sticky md:top-40 h-fit">
            <div className="relative inline-block mb-16">
              <h3 className="text-sm font-bold text-[#ff4e00] uppercase tracking-widest mb-6">Core Philosophy</h3>
              <div className="flex flex-wrap text-4xl sm:text-5xl lg:text-6xl font-display leading-[1.1] tracking-tight">
                {quote.map((item, i) => (
                  <ScrollFocusPhrase 
                    key={i} 
                    phrase={item.text} 
                    progress={scrollYProgress} 
                    range={item.range as [number, number]} 
                  />
                ))}
              </div>
            </div>
            
            <motion.p 
              style={{ 
                opacity: useTransform(scrollYProgress, [0.7, 0.9], [0, 1]),
                y: useTransform(scrollYProgress, [0.7, 0.9], [10, 0])
              }}
              className="text-gray-500 text-sm italic border-l-2 border-[#ff4e00]/30 pl-6 mt-12 max-w-md"
            >
              Transforming ambitious beliefs into technical reality through dedicated software craftsmanship.
            </motion.p>
          </div>
          
          <motion.div
            style={{ y: cardsY }}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-2 gap-6 md:gap-8"
          >
            <div className="space-y-4">
              <motion.div 
                whileHover={{ y: -10, scale: 1.02 }}
                className="p-8 rounded-3xl glass aspect-square flex flex-col justify-end transition-all hover:bg-white/5 cursor-default hover:shadow-2xl hover:shadow-[#ff4e00]/10"
              >
                <Code className="text-[#ff4e00] w-10 h-10 mb-4" />
                <h3 className="text-xl font-bold">Backend Systems</h3>
                <p className="text-xs text-gray-500 mt-2">Java, Spring Boot, MySQL</p>
              </motion.div>
              <motion.div 
                whileHover={{ y: -10, scale: 1.02 }}
                className="p-8 rounded-3xl bg-[#ff4e00] aspect-[4/5] flex flex-col justify-end transition-all hover:bg-[#ff8a00] cursor-default hover:shadow-2xl hover:shadow-[#ff4e00]/30"
              >
                <Zap className="text-white w-10 h-10 mb-4" />
                <h3 className="text-xl font-bold text-white">Full Stack Dev</h3>
                <p className="text-xs text-orange-200 mt-2">End-to-end Web Solutions</p>
              </motion.div>
            </div>
            <div className="space-y-4 pt-8">
              <motion.div 
                whileHover={{ y: -10, scale: 1.02 }}
                className="p-8 rounded-3xl glass aspect-[4/5] flex flex-col justify-end transition-all hover:bg-white/5 cursor-default hover:shadow-2xl hover:shadow-amber-500/10"
              >
                <Palette className="text-amber-500 w-10 h-10 mb-4" />
                <h3 className="text-xl font-bold">Software Dev</h3>
                <p className="text-xs text-gray-500 mt-2">Java & Web Technologies</p>
              </motion.div>
              <motion.div 
                whileHover={{ y: -10, scale: 1.02 }}
                className="p-8 rounded-3xl glass aspect-square flex flex-col justify-end transition-all hover:bg-white/5 cursor-default hover:shadow-2xl hover:shadow-[#ff4e00]/10"
              >
                <User className="text-[#ff4e00] w-10 h-10 mb-4" />
                <h3 className="text-xl font-bold">Adaptable</h3>
                <p className="text-xs text-gray-500 mt-2">Team Player & Fast Learner</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
