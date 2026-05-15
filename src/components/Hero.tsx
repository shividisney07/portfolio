import { motion } from 'motion/react';
import { Github, Mail, Phone, ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col pt-16 overflow-hidden bg-bg-base">
      <div className="flex-1 flex flex-col md:flex-row">
        {/* Left Section: Identity */}
        <section className="w-full md:w-[42%] border-r border-subtle p-8 md:p-12 flex flex-col justify-between space-y-12">
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative w-48 h-48 rounded-full overflow-hidden border border-subtle bg-bg-soft"
            >
              <div className="absolute inset-0 flex items-center justify-center text-text-muted text-[10px] italic uppercase tracking-widest">Portrait</div>
              <img 
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=640&auto=format&fit=crop" 
                alt="Shivani.V"
                className="absolute inset-0 w-full h-full object-cover grayscale"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-bg-soft/20 to-transparent"></div>
            </motion.div>

            <div className="space-y-4">
              <motion.h1 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-7xl md:text-8xl lg:text-9xl font-serif italic font-normal tracking-tight-extreme leading-[0.85]"
              >
                Shivani.V
              </motion.h1>
              <p className="text-xs uppercase tracking-[0.25em] font-bold">ECE Student & Developer</p>
            </div>
            
            <p className="text-text-muted text-sm leading-relaxed max-w-sm">
              Building modern digital experiences and software solutions. Currently focused on enhancing technical skills at Saveetha Engineering College.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex gap-8">
              <a href="https://github.com/shividisney07" className="interactive text-xs uppercase tracking-widest border-b border-black pb-1 hover:opacity-50 transition-opacity">GitHub</a>
              <a href="mailto:shivanivinoba07@gmail.com" className="interactive text-xs uppercase tracking-widest border-b border-black pb-1 hover:opacity-50 transition-opacity">Email</a>
            </div>
            <div className="text-[10px] text-text-muted uppercase tracking-[0.2em] font-medium">
              Chennai, Tamil Nadu
            </div>
          </div>
        </section>

        {/* Right Section: Visual / Philosophy */}
        <section className="flex-1 flex flex-col">
          <div className="flex-1 p-8 md:p-16 flex flex-col justify-center space-y-8 bg-bg-soft">
            <h3 className="text-label">Philosophy</h3>
            <blockquote className="font-serif text-3xl md:text-5xl italic leading-tight max-w-2xl">
              "My goal is to establish a strong presence in the software profession, bridging the gap between hardware precision and software agility."
            </blockquote>
          </div>
          
          <div className="h-[30%] border-t border-subtle p-8 md:p-12 flex items-center justify-between">
            <div className="space-y-2">
              <span className="text-label mb-2 block">Status</span>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <p className="text-xs uppercase tracking-widest font-bold">Seeking Internships</p>
              </div>
            </div>
            <motion.div
               animate={{ y: [0, 10, 0] }}
               transition={{ duration: 2, repeat: Infinity }}
               className="text-text-muted"
            >
              <ArrowDown size={18} />
            </motion.div>
          </div>
        </section>
      </div>
    </section>
  );
}
