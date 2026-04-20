import { motion } from 'motion/react';
import { 
  Coffee, Layers, Box, Cpu, Database, 
  Zap, Link, Globe, Server, Layout, 
  GitBranch, Terminal, Package, CheckCircle, 
  Code2, Braces, User
} from 'lucide-react';

const skillCategories = [
  {
    title: 'Technical Arsenal',
    skills: [
      { name: 'Java', icon: Coffee },
      { name: 'MySQL', icon: Database },
      { name: 'HTML/CSS', icon: Layout },
      { name: 'JavaScript', icon: Code2 },
      { name: 'MySQL Workbench', icon: Database },
    ],
    color: 'from-orange-500 to-amber-500',
  },
  {
    title: 'Tools & Workspace',
    skills: [
      { name: 'VS Code', icon: Terminal },
      { name: 'Git/GitHub', icon: GitBranch },
      { name: 'Spring Boot', icon: Zap },
      { name: 'Postman', icon: Layout },
    ],
    color: 'from-orange-600 to-red-600',
  },
  {
    title: 'Professional',
    skills: [
      { name: 'Adaptability', icon: Layers },
      { name: 'Active Listening', icon: User },
      { name: 'Hindi', icon: Globe },
      { name: 'English', icon: Globe },
    ],
    color: 'from-amber-600 to-orange-400',
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-[10px] text-[#ff4e00] uppercase tracking-widest font-bold mb-2 block">My Arsenal</span>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-4">Technical Skills</h2>
          <p className="text-gray-500 text-sm max-w-2xl mx-auto italic">
            I continuously expand my technical horizons to build more efficient and scalable solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 rounded-3xl glass border-slate-800/50 relative group overflow-hidden"
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${category.color} opacity-10 blur-2xl group-hover:opacity-20 transition-opacity`} />
              
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.color}`} />
                {category.title}
              </h3>
              
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="px-4 py-2 rounded-xl bg-slate-800/50 border border-slate-700/50 text-sm hover:border-slate-500 transition-colors flex items-center gap-2 group/skill"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ 
                        duration: 3, 
                        repeat: Infinity, 
                        ease: "easeInOut",
                        delay: Math.random() * 2 // Randomize phase
                      }}
                    >
                      <skill.icon className="w-3.5 h-3.5 text-gray-400 group-hover/skill:text-[#ff4e00] transition-colors" />
                    </motion.div>
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Call to action on section */}
        <div className="mt-16 text-center">
           <a href="#contact" className="inline-flex items-center gap-2 text-white font-medium hover:text-[#ff4e00] transition-colors group">
             Need a custom solution for your project? <span className="group-hover:translate-x-1 transition-transform">Let's talk →</span>
           </a>
        </div>
      </div>
    </section>
  );
}
