import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import clsx from 'clsx';
import { navLinks } from '@/lib/data';
import { useActiveSection } from '@/hooks/useActiveSection';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeSection = useActiveSection();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={clsx(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled ? 'bg-[#0f172a]/95 backdrop-blur-md shadow-lg shadow-black/20' : 'bg-transparent'
      )}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleNavClick('#home')}
          className="text-xl font-bold gradient-text cursor-pointer"
        >
          Alex Morgan
        </button>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className={clsx(
                'text-sm font-medium transition-colors duration-200 cursor-pointer',
                activeSection === link.href.replace('#', '')
                  ? 'text-[#6366f1]'
                  : 'text-[#94a3b8] hover:text-[#f1f5f9]'
              )}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* CTA Button */}
        <a
          href="/resume.pdf"
          className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#6366f1] text-white text-sm font-medium hover:bg-[#4f46e5] transition-colors"
        >
          Resume
        </a>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-[#94a3b8] hover:text-white"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#1e293b]/95 backdrop-blur-md border-t border-[#334155]">
          <div className="px-6 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={clsx(
                  'text-left text-sm font-medium transition-colors',
                  activeSection === link.href.replace('#', '')
                    ? 'text-[#6366f1]'
                    : 'text-[#94a3b8]'
                )}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
