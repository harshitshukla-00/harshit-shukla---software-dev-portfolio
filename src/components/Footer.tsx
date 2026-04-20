import { Github, Linkedin, Twitter, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-white/5 bg-[#0a0a0c]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div>
            <a href="#home" className="text-3xl font-display font-bold tracking-tighter mb-4 block">
              HARSHIT<span className="text-[#ff4e00]">.</span>
            </a>
            <p className="text-gray-500 text-sm max-w-xs uppercase tracking-widest text-[10px]">
              Upcoming Java Developer and Software Engineer.
            </p>
          </div>
          
          <div className="flex flex-wrap items-center gap-10">
             <div className="space-y-4">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Navigation</h4>
                <div className="flex flex-col gap-2 text-[10px] text-gray-500 uppercase tracking-widest">
                  <a href="#home" className="hover:text-white transition-colors">Home</a>
                  <a href="#projects" className="hover:text-white transition-colors">Projects</a>
                  <a href="#skills" className="hover:text-white transition-colors">Skills</a>
                  <a href="#contact" className="hover:text-white transition-colors">Contact</a>
                </div>
             </div>
             <div className="space-y-4">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Social</h4>
                <div className="flex flex-col gap-2 text-[10px] text-gray-500 uppercase tracking-widest">
                  <a href="https://github.com/harshitshukla-00" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Github</a>
                  <a href="https://www.linkedin.com/in/harshit-shukla-0b7693227" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
                  <a href="mailto:harshitshukla2003@gmail.com" className="hover:text-white transition-colors">Email</a>
                </div>
             </div>
             <div className="space-y-4">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Contact</h4>
                <div className="flex flex-col gap-2 text-[10px] text-gray-500 uppercase tracking-widest">
                  <a href="mailto:harshitshukla2003@gmail.com" className="hover:text-white transition-colors">harshitshukla2003@gmail.com</a>
                  <span>Bareilly, India</span>
                </div>
             </div>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
           <div className="text-[10px] text-gray-500 uppercase tracking-widest">
             © 2026 HARSHIT SHUKLA. Based in Bareilly • Open for full-time roles
           </div>
           
           <button 
             onClick={scrollToTop}
             className="p-3 rounded-full glass hover:bg-white/10 transition-all border-slate-800 text-slate-400"
             title="Scroll to Top"
           >
             <ArrowUp className="w-5 h-5" />
           </button>
        </div>
      </div>
    </footer>
  );
}
