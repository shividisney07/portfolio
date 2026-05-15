import { motion } from 'motion/react';

export default function Achievements() {
  const stats = [
    { label: 'Academic CGPA', value: '8.94', suffix: '/10' },
    { label: 'Projects', value: '05', suffix: '+' },
    { label: 'Development', value: '10', suffix: 'k+' },
    { label: 'Workshops', value: '03', suffix: '' },
  ];

  return (
    <section className="px-6 md:px-0 bg-white border-t border-subtle">
       <div className="flex flex-col md:flex-row">
          {/* Section Heading */}
          <div className="w-full md:w-[42%] p-8 md:p-12 border-b md:border-b-0 md:border-r border-subtle flex items-end bg-bg-soft">
            <span className="text-label">Impact Statistics</span>
          </div>

          {/* Stats Grid */}
          <div className="flex-1 grid grid-cols-2 md:grid-cols-4">
            {stats.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`p-8 md:p-12 space-y-2 ${i < stats.length - 1 ? 'border-r border-subtle' : ''} ${i < 2 ? 'border-b md:border-b-0' : ''}`}
              >
                <div className="text-4xl md:text-5xl font-serif italic tracking-tight-extreme leading-none">
                  {stat.value}<span className="text-sm opacity-40 ml-1 italic">{stat.suffix}</span>
                </div>
                <p className="text-label">{stat.label}</p>
              </motion.div>
            ))}
          </div>
       </div>
    </section>
  );
}
