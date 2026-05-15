import { motion } from 'motion/react';

export default function Timeline() {
  const education = [
    {
      title: 'Bachelor of Engineering',
      institution: 'Saveetha Engineering College',
      period: '2024 – Present',
      details: 'Electronics & Communication Engineering',
      badge: 'CGPA: 8.94'
    },
    {
      title: 'Higher Secondary Education',
      institution: 'Primary Education',
      period: '2022 – 2024',
      details: 'Focus on Mathematics and Physics',
      badge: 'Distinction'
    }
  ];

  return (
    <section id="experience" className="px-6 md:px-0 bg-bg-soft border-t border-subtle">
       <div className="flex flex-col md:flex-row">
          {/* Section Heading */}
          <div className="w-full md:w-[42%] p-8 md:p-12 border-b md:border-b-0 md:border-r border-subtle flex flex-col justify-between space-y-12 bg-white">
            <div className="space-y-6">
              <span className="text-label">03 / Curriculum</span>
              <h2 className="text-4xl md:text-6xl font-light leading-tight">
                 Academic <br />
                 <span className="italic">History.</span>
              </h2>
            </div>
            <p className="text-text-muted text-sm leading-relaxed max-w-xs">
              A record of academic performance and continuous learning at Saveetha Engineering College.
            </p>
          </div>

          {/* Timeline content */}
          <div className="flex-1 p-8 md:p-12 space-y-12">
            <h3 className="text-label text-text-muted">Curriculum Vitae</h3>
            <div className="space-y-12">
              {education.map((item, i) => (
                <div key={i} className="relative pl-8 border-l border-subtle last:border-transparent">
                  <div className="absolute -left-[5px] top-0 w-2 h-2 bg-black rounded-full"></div>
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-widest">{item.title}</h4>
                    <p className="text-[11px] text-text-muted leading-none">{item.institution}</p>
                    <p className="text-[11px] text-text-muted italic">{item.period} • {item.details}</p>
                    {item.badge && (
                      <div className="mt-3 px-2 py-1 bg-white border border-subtle inline-block">
                        <span className="text-[10px] font-bold">{item.badge}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
       </div>
    </section>
  );
}
