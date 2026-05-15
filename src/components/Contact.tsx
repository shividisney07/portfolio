import { motion } from 'motion/react';
import { Mail, Phone, MapPin, ExternalLink, Github } from 'lucide-react';
import MagneticButton from './MagneticButton';

export default function Contact() {
  return (
    <section id="contact" className="px-6 md:px-0 bg-white border-t border-subtle overflow-hidden">
       <div className="flex flex-col md:flex-row">
          {/* Section Heading */}
          <div className="w-full md:w-[42%] p-8 md:p-12 border-b md:border-b-0 md:border-r border-subtle flex flex-col justify-between space-y-12 bg-bg-soft">
            <div className="space-y-6">
              <span className="text-label">04 / Inquiry</span>
              <h2 className="text-4xl md:text-6xl font-light leading-tight">
                 Let's <br />
                 <span className="italic">Connect.</span>
              </h2>
            </div>
            <div className="space-y-4">
               <div className="flex gap-6">
                 <a href="https://github.com/shividisney07" className="interactive text-xs uppercase tracking-widest border-b border-black pb-1 hover:opacity-50 transition-opacity">GitHub</a>
                 <a href="mailto:shivanivinoba07@gmail.com" className="interactive text-xs uppercase tracking-widest border-b border-black pb-1 hover:opacity-50 transition-opacity">Email</a>
               </div>
               <p className="text-text-muted text-[10px] uppercase tracking-widest">Available for collaboration</p>
            </div>
          </div>

          {/* Contact Form / Branding */}
          <div className="flex-1 bg-black text-white p-8 md:p-16 flex flex-col justify-center space-y-12">
             <div className="space-y-4">
                <h3 className="text-label text-white/40">Direct Contact</h3>
                <div className="space-y-2">
                   <p className="text-2xl md:text-4xl font-serif italic">shivanivinoba07@gmail.com</p>
                   <p className="text-sm md:text-lg text-white/60">+91 7305105852</p>
                </div>
             </div>

             <div className="space-y-6 max-w-md w-full">
                <div className="space-y-4">
                  <input type="text" placeholder="Your Name" className="w-full bg-transparent border-b border-white/20 py-3 text-sm focus:border-white outline-none transition-colors" />
                  <textarea placeholder="How can I help?" rows={3} className="w-full bg-transparent border-b border-white/20 py-3 text-sm focus:border-white outline-none transition-colors resize-none"></textarea>
                </div>
                <button className="w-full py-4 bg-white text-black text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-white/90 transition-colors">
                   Send Inquiry
                </button>
             </div>
          </div>
       </div>

       <footer className="p-8 md:p-12 flex justify-between items-center border-t border-subtle text-[10px] uppercase tracking-widest text-text-muted">
         <p>© 2024 Shivani.V</p>
         <div className="flex gap-8">
            <p>Portfolio v1.0</p>
            <p>Chenni, India</p>
         </div>
       </footer>
    </section>
  );
}
