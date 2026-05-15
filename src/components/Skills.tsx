import { motion } from 'motion/react';

interface ProgressBarProps {
  label: string;
  percentage: number;
  key?: string | number;
}

function ProgressBar({ label, percentage }: ProgressBarProps) {
  return (
    <div className="space-y-3">
      <div className="flex justify-between text-[10px] uppercase tracking-widest font-bold">
        <span>{label}</span>
        <span className="text-text-muted">{percentage}%</span>
      </div>
      <div className="h-px w-full bg-border-subtle overflow-hidden">
        <motion.div 
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: percentage / 100 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "circOut" }}
          className="h-full bg-black origin-left"
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const categories = [
    {
      title: 'Technical Stack',
      skills: [
        { name: 'Python Engineering', level: 80 },
        { name: 'C Architecture', level: 85 },
        { name: 'Microprocessor Logic', level: 75 },
      ]
    },
    {
      title: 'Design & Tools',
      skills: [
        { name: 'UI/UX Design', level: 70 },
        { name: 'Git Workflow', level: 90 },
        { name: 'Technical Docs', level: 85 },
      ]
    }
  ];

  return (
    <section id="skills" className="px-6 md:px-0 bg-white border-t border-subtle">
      <div className="flex flex-col md:flex-row">
        {/* Section Heading */}
        <div className="w-full md:w-[42%] p-8 md:p-12 border-b md:border-b-0 md:border-r border-subtle flex flex-col justify-between space-y-12 bg-bg-soft">
          <div className="space-y-6">
            <span className="text-label">02 / Capabilities</span>
            <h2 className="text-4xl md:text-6xl font-light leading-tight">
               Technical <br />
               <span className="italic">Proficiency.</span>
            </h2>
          </div>
          <p className="text-text-muted text-sm leading-relaxed max-w-xs">
            A balanced approach between low-level system understanding and high-level software application.
          </p>
        </div>

        {/* content */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2">
          {categories.map((category, idx) => (
            <div key={category.title} className={`p-8 md:p-12 space-y-12 ${idx === 0 ? 'border-b md:border-b-0 md:border-r border-subtle' : ''}`}>
              <h3 className="text-label border-b border-subtle pb-4">{category.title}</h3>
              <div className="space-y-10">
                {category.skills.map((skill) => (
                  <ProgressBar key={skill.name} label={skill.name} percentage={skill.level} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
