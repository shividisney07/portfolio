import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="px-6 md:px-0 bg-bg-base border-t border-subtle">
       <div className="flex flex-col md:flex-row">
          {/* Section Heading */}
          <div className="w-full md:w-[42%] p-8 md:p-12 border-b md:border-b-0 md:border-r border-subtle flex flex-col justify-between space-y-12 bg-white">
            <div className="space-y-6">
              <span className="text-label">01 / Identity</span>
              <h2 className="text-4xl md:text-6xl font-light leading-tight">
                Engineering <br />
                <span className="italic">Excellence.</span>
              </h2>
            </div>
            <p className="text-text-muted text-sm leading-relaxed max-w-xs">
              I am Shivani, an ECE student at Saveetha Engineering College. My path is defined by a relentless drive to master software craftsmanship.
            </p>
          </div>

          {/* Details */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2">
            <div className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-subtle space-y-6 bg-bg-soft">
              <h3 className="text-label">Career Vision</h3>
              <p className="font-serif text-xl md:text-2xl italic leading-snug">
                "To build a legacy of robust software solutions that solve tangible problems through elegant engineering."
              </p>
              <div className="pt-8">
                 <p className="text-sm text-text-muted leading-relaxed">
                   My goal is to transition from academic theory into professional practice, focusing on high-performance systems and modern agile methodologies.
                 </p>
              </div>
            </div>

            <div className="p-8 md:p-12 space-y-8 flex flex-col justify-between">
              <div className="space-y-6">
                <h3 className="text-label">Specialize Interests</h3>
                <div className="flex flex-wrap gap-2">
                  {['Microprocessors', 'Software Engineering', 'UI/UX', 'AI Engineering'].map((item) => (
                    <span key={item} className="px-3 py-1 bg-black text-white text-[9px] uppercase tracking-widest">
                      {item}
                    </span>
                  ))}
                  {['Embedded Systems', 'C Architecture', 'Automation'].map((item) => (
                    <span key={item} className="px-3 py-1 border border-subtle text-[9px] uppercase tracking-widest">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-8 border-t border-subtle">
                 <span className="text-label block mb-2">Location</span>
                 <p className="text-sm font-medium">Saveetha Engineering College, Chennai</p>
              </div>
            </div>
          </div>
       </div>
    </section>
  );
}
