import { motion } from 'motion/react';
import MagneticButton from './MagneticButton';

export default function Navbar() {
  const navItems = [
    { name: 'Identity', href: '#about' },
    { name: 'Capabilities', href: '#skills' },
    { name: 'Curriculum', href: '#experience' },
    { name: 'Inquiry', href: '#contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 w-full z-50 h-16 px-6 md:px-10 border-b border-subtle flex items-center justify-between bg-bg-base shrink-0"
    >
      <div className="flex items-center gap-2 pointer-events-auto">
        <div className="w-2 h-2 bg-black rounded-full"></div>
        <span className="font-bold text-[10px] uppercase tracking-[0.2em]">Portfolio 2024</span>
      </div>

      <div className="hidden md:flex gap-12 pointer-events-auto">
        {navItems.map((item) => (
          <MagneticButton key={item.name} className="interactive">
            <a
              href={item.href}
              className="text-[10px] uppercase tracking-[0.2em] font-medium hover:opacity-50 transition-opacity"
            >
              {item.name}
            </a>
          </MagneticButton>
        ))}
      </div>

      <div className="pointer-events-auto text-[10px] uppercase tracking-widest border border-black px-4 py-1.5 rounded-full font-medium">
        Available now
      </div>
    </motion.nav>
  );
}
