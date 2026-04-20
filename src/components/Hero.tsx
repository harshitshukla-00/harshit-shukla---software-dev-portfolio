import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { ArrowRight, Github, Linkedin, Sparkles, Terminal, Mail, Loader2 } from 'lucide-react';

function ScrambledText({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) {
  const [displayedText, setDisplayedText] = useState('');
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+';
  const duration = 1000; // ms
  const frameRate = 30; // fps
  
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    let interval: NodeJS.Timeout;
    
    timeout = setTimeout(() => {
      let frame = 0;
      const totalFrames = (duration / 1000) * frameRate;
      
      interval = setInterval(() => {
        frame++;
        const progress = frame / totalFrames;
        
        const nextText = text.split('').map((char, index) => {
          if (char === ' ' || progress > (index / text.length)) {
            return char;
          }
          return characters.charAt(Math.floor(Math.random() * characters.length));
        }).join('');
        
        setDisplayedText(nextText);
        
        if (frame >= totalFrames) {
          setDisplayedText(text);
          clearInterval(interval);
        }
      }, 1000 / frameRate);
    }, delay * 1000);
    
    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [text, delay]);
  
  return <span className={className}>"{displayedText}"</span>;
}

function GreetingCycler() {
  const greetings = ['Hola!', 'Hello!', 'Namaste!', 'Bonjour!', 'Ciao!', 'Konnichiwa!'];
  const [index, setIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(greetings[0]);
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+';
  
  useEffect(() => {
    const mainInterval = setInterval(() => {
      const nextIndex = (index + 1) % greetings.length;
      const targetText = greetings[nextIndex];
      
      let frame = 0;
      const duration = 800;
      const frameRate = 30;
      const totalFrames = (duration / 1000) * frameRate;
      
      const unscrambleInterval = setInterval(() => {
        frame++;
        const progress = frame / totalFrames;
        
        const nextText = targetText.split('').map((char, i) => {
          if (char === ' ' || progress > (i / targetText.length)) {
            return char;
          }
          return characters.charAt(Math.floor(Math.random() * characters.length));
        }).join('');
        
        setDisplayedText(nextText);
        
        if (frame >= totalFrames) {
          setDisplayedText(targetText);
          setIndex(nextIndex);
          clearInterval(unscrambleInterval);
        }
      }, 1000 / frameRate);
      
    }, 4000);
    
    return () => clearInterval(mainInterval);
  }, [index]);

  return <>{displayedText}</>;
}

export default function Hero() {
  const [isDataLoaded, setIsDataLoaded] = useState(false);
  const containerRef = useRef<HTMLElement>(null);
  
  useEffect(() => {
    // Simulate dynamic data fetching
    const timer = setTimeout(() => {
      setIsDataLoaded(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section 
      id="home" 
      ref={containerRef}
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      {/* CSS Animated Background */}
      <motion.div 
        style={{ y: backgroundY }}
        className="absolute inset-0 overflow-hidden pointer-events-none"
      >
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[#ff4e00]/10 blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-[#ff8a00]/10 blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
      </motion.div>
      
      <motion.div 
        style={{ y: contentY, opacity }}
        className="max-w-7xl mx-auto px-6 relative z-10 w-full flex flex-col items-center justify-center text-center"
      >
        <motion.h1 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          animate={{ 
            scale: [1, 1.02, 1],
            textShadow: ["0 0 0px rgba(255,78,0,0)", "0 0 20px rgba(255,78,0,0.2)", "0 0 0px rgba(255,78,0,0)"]
          }}
          viewport={{ once: true }}
          transition={{ 
            scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
            textShadow: { duration: 4, repeat: Infinity, ease: "easeInOut" },
            opacity: { duration: 0.8 }
          }}
          className="text-7xl md:text-9xl font-display font-extrabold text-[#ff4e00] mb-12 tracking-tight min-h-[1.2em] flex items-center justify-center p-4"
        >
          <GreetingCycler />
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="w-full max-w-2xl bg-[#1e1e1e] rounded-xl overflow-hidden shadow-2xl border border-white/5"
        >
          {/* Mac-style window header */}
          <div className="bg-[#2d2d2d] px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
              <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
            </div>
            <div className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">system_profile.json</div>
            <div className="w-12" /> {/* spacer */}
          </div>
          
          {/* Code content */}
          <div className="p-8 text-left font-mono text-sm md:text-base leading-relaxed min-h-[220px] flex flex-col justify-start">
            <AnimatePresence mode="wait">
              {!isDataLoaded ? (
                <motion.div 
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-start gap-3 text-[#ff4e00]/80"
                >
                  <Loader2 className="w-4 h-4 animate-spin mt-1" />
                  <div>
                    <div className="mb-1">{`> systemctl fetch user_profile --remote`}</div>
                    <div className="animate-pulse">Connecting to internal_vault...</div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="loaded"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="relative"
                >
                  <div className="text-gray-400">{`{`}</div>
                  <div className="ml-4 md:ml-8">
                    <span className="text-[#ce9178]">"about_me"</span>: {`{`}
                    <div className="ml-4 md:ml-8">
                      <div>
                        <span className="text-[#ce9178]">"name"</span>: <ScrambledText text="Harshit Shukla" delay={0.1} className="text-[#ff4e00] font-bold" />,
                      </div>
                      <div>
                        <span className="text-[#ce9178]">"career-in-progress"</span>: <ScrambledText text="Software Development" delay={0.3} className="text-[#ff4e00] font-bold" />,
                      </div>
                      <div>
                        <span className="text-[#ce9178]">"current-career-focus"</span>: <ScrambledText text="Java Backend Developer" delay={0.5} className="text-[#ff4e00] font-bold" />
                      </div>
                    </div>
                    <div>{`}`}</div>
                  </div>
                  <div className="text-gray-400">{`}`}</div>
                  
                  {/* Cursor blink */}
                  <motion.div 
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                    className="absolute bottom-1 left-4 w-2 h-4 bg-[#ff4e00]/50"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-12 flex flex-col items-center"
        >
          <div className="flex flex-wrap gap-4 items-center justify-center mb-8">
            <a
              href="#projects"
              className="btn-gradient px-8 py-3 rounded-full text-white font-bold flex items-center gap-2 hover:scale-[1.05] transition-all shadow-lg shadow-[#ff4e00]/20 group"
            >
              Check My Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <div className="flex items-center space-x-6 ml-4">
              <a href="https://github.com/harshitshukla-00" target="_blank" rel="noreferrer" className="text-gray-500 hover:text-[#ff4e00] transition-all"><Github className="w-6 h-6" /></a>
              <a href="https://www.linkedin.com/in/harshit-shukla-0b7693227" target="_blank" rel="noreferrer" className="text-gray-500 hover:text-[#ff4e00] transition-all"><Linkedin className="w-6 h-6" /></a>
              <a href="mailto:harshitshukla2003@gmail.com" className="text-gray-500 hover:text-[#ff4e00] transition-all"><Mail className="w-6 h-6" /></a>
            </div>
          </div>
        </motion.div>
      </motion.div>
      
      {/* Decorative gradient blur */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-[#ff4e00]/20 blur-[120px] pointer-events-none rounded-full" />
    </section>
  );
}
