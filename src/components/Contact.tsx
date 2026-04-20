import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Send, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call for client-side demo
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }, 2000);
  };

  return (
    <section id="contact" className="py-32 md:py-48 relative overflow-hidden bg-slate-900/40">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 md:gap-32 items-start">
          <div>
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-10 tracking-tight text-white">Let's Connect</h2>
            <p className="text-slate-400 text-lg mb-16 max-w-md leading-relaxed">
              I'm actively seeking full-time roles and internships. If you're looking for a 
              passionate developer to join your team, I'd love to hear from you.
            </p>
            
            <div className="space-y-8 md:space-y-12">
              <a href="mailto:harshitshukla2003@gmail.com" className="flex items-center gap-6 group">
                <div className="w-14 h-14 md:w-20 md:h-20 shrink-0 rounded-2xl md:rounded-[2.5rem] glass flex items-center justify-center group-hover:bg-[#ff4e00]/20 transition-all duration-500 hover:rotate-3 shadow-xl shadow-black/20">
                  <Mail className="w-6 h-6 md:w-8 md:h-8 text-[#ff4e00]" />
                </div>
                <div className="min-w-0">
                   <div className="text-xs md:text-sm text-slate-500 uppercase tracking-widest mb-2 font-bold">Email Me</div>
                   <div className="text-lg md:text-2xl font-display font-bold group-hover:text-[#ff4e00] transition-colors break-all md:break-normal">harshitshukla2003@gmail.com</div>
                </div>
              </a>
              
              <div className="p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] glass border-white/5 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-24 h-24 bg-[#ff4e00]/5 blur-3xl group-hover:blur-2xl transition-all" />
                 <h4 className="font-bold text-lg mb-4 text-white">Availability</h4>
                 <div className="flex items-center gap-3 text-sm text-slate-400">
                    <div className="relative">
                      <span className="absolute inset-0 rounded-full bg-[#ff4e00]/50 animate-ping opacity-75" />
                      <span className="relative block w-3 h-3 rounded-full bg-[#ff4e00]" />
                    </div>
                    Currently open for Full-time Roles
                 </div>
              </div>
            </div>
          </div>
          
          <div className="p-8 sm:p-12 md:p-16 rounded-[2.5rem] glass border-white/10 shadow-2xl shadow-black/40">
            {isSent ? (
              <div className="text-center py-20">
                <CheckCircle2 className="w-20 h-20 text-[#ff4e00] mx-auto mb-8 animate-bounce" />
                <h3 className="text-4xl font-display font-bold mb-6">Message Sent!</h3>
                <p className="text-slate-400 text-lg">Thanks for reaching out. I'll get back to you as soon as possible.</p>
                <button 
                   onClick={() => setIsSent(false)}
                   className="mt-12 text-[#ff4e00] hover:text-[#ff8a00] font-bold text-sm uppercase tracking-widest transition-all"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-[#ff4e00]/60 ml-1">Name</label>
                    <input 
                      required
                      name="name"
                      type="text" 
                      placeholder="Your Name"
                      className="w-full px-6 py-4 rounded-2xl bg-black/40 border border-white/5 focus:border-[#ff4e00] focus:bg-black/60 outline-none transition-all text-sm placeholder:text-gray-600 focus:shadow-[0_0_20px_rgba(255,78,0,0.1)]"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-[#ff4e00]/60 ml-1">Email</label>
                    <input 
                      required
                      name="email"
                      type="email" 
                      placeholder="name@email.com"
                      className="w-full px-6 py-4 rounded-2xl bg-black/40 border border-white/5 focus:border-[#ff4e00] focus:bg-black/60 outline-none transition-all text-sm placeholder:text-gray-600 focus:shadow-[0_0_20px_rgba(255,78,0,0.1)]"
                    />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-[#ff4e00]/60 ml-1">Subject</label>
                  <select 
                    name="subject"
                    className="w-full px-6 py-4 rounded-2xl bg-black/40 border border-white/5 focus:border-[#ff4e00] focus:bg-black/60 outline-none transition-all text-gray-400 text-sm appearance-none cursor-pointer"
                  >
                     <option>New Project Inquiry</option>
                     <option>Job Opportunity</option>
                     <option>General Question</option>
                     <option>Just Saying Hi!</option>
                  </select>
                </div>
                
                <div className="space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-[#ff4e00]/60 ml-1">Message</label>
                  <textarea 
                    required
                    name="message"
                    rows={4}
                    placeholder="Tell me about your project..."
                    className="w-full px-6 py-4 rounded-2xl bg-black/40 border border-white/5 focus:border-[#ff4e00] focus:bg-black/60 outline-none transition-all resize-none text-sm placeholder:text-gray-600 focus:shadow-[0_0_20px_rgba(255,78,0,0.1)]"
                  />
                </div>
                
                <motion.button 
                  whileTap={{ scale: 0.98 }}
                  disabled={isSubmitting}
                  animate={{ 
                    backgroundColor: isSubmitting ? "#cc3e00" : "#ff4e00",
                  }}
                  className="w-full py-4 rounded-2xl text-[11px] font-bold hover:bg-[#ff8a00] transition-all uppercase text-white shadow-xl shadow-[#ff4e00]/20 hover:shadow-[#ff4e00]/40"
                >
                  {isSubmitting ? 'Sending Request...' : 'Send Inquiry'}
                </motion.button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
