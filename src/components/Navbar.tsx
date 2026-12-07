import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { resolveAsset } from '../utils/assets';

const LOGO_SRC = '/assets/aistudio/Rohan_Kshirsagar_Cinematic_Monogram_fde161cd.png';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'HOME', href: '#home', number: '01' },
    { label: 'ABOUT', href: '#about', number: '02' },
    { label: 'WORK', href: '#work', number: '03' },
    { label: 'SKILLS', href: '#skills', number: '04' },
    { label: 'EXPERIENCE', href: '#experience', number: '05' },
    { label: 'CONTACT', href: '#contact', number: '06' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#F5F4F0]/95 backdrop-blur-md border-b border-black/10 py-3 shadow-xs'
            : 'bg-[#F5F4F0]/70 backdrop-blur-xs border-b border-black/5 py-4'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-12 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a
            id="nav-logo-link"
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="group flex items-center gap-3 shrink-0 focus:outline-hidden"
            aria-label="Rohan Kshirsagar Portfolio Home"
          >
            <div className="w-12 h-10 bg-[#090909] border border-black/15 rounded-md overflow-hidden relative shrink-0 shadow-xs transition-all duration-200 group-hover:scale-105 group-hover:border-[#F7A928] group-hover:shadow-[0_0_16px_rgba(247,169,40,0.3)]">
              <img
                src={resolveAsset(LOGO_SRC)}
                alt="Rohan Kshirsagar RK Monogram Logo"
                className="absolute w-[205%] max-w-none -left-[58.4%] -top-[13.4%] select-none pointer-events-none [clip-path:inset(0_0_40.5%_0)]"
              />
            </div>
            <div className="hidden sm:flex flex-col leading-none">
              <span className="font-display font-extrabold text-sm md:text-base tracking-wide uppercase text-black whitespace-nowrap">
                {PERSONAL_INFO.name}
              </span>
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#555555] uppercase mt-1 whitespace-nowrap">
                PORTFOLIO
              </span>
            </div>
          </a>

          {/* Center Navigation Links (Desktop) */}
          <nav id="desktop-nav" className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);

              return (
                <a
                  key={item.label}
                  id={`nav-link-${item.label.toLowerCase()}`}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`text-xs xl:text-sm font-semibold tracking-wider uppercase py-1.5 relative whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive ? 'text-black' : 'text-[#555555] hover:text-black'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#F7A928]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Primary CTA & Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              id="nav-availability-cta"
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full border border-black/15 bg-white text-xs font-semibold tracking-wider uppercase text-black hover:border-black hover:bg-black hover:text-[#F7A928] transition-all duration-200 whitespace-nowrap shrink-0"
            >
              <span>{PERSONAL_INFO.availabilityText}</span>
              <ArrowUpRight size={14} />
            </a>

            {/* Mobile Menu Toggle Button */}
            <button
              id="mobile-menu-toggle"
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-md border border-black/15 bg-white text-black hover:bg-black hover:text-[#F7A928] transition-colors focus:outline-hidden cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Editorial Mobile Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-fullscreen-menu"
          className="fixed inset-0 z-50 bg-[#050505] text-[#F5F4F0] flex flex-col justify-between p-6 sm:p-10 film-grain-dark animate-in fade-in duration-200"
        >
          {/* Top Bar inside mobile menu */}
          <div className="flex items-center justify-between pt-2 pb-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-12 h-[38px] bg-[#0a0a0a] border border-white/15 rounded-md overflow-hidden relative shrink-0">
                <img
                  src={resolveAsset(LOGO_SRC)}
                  alt="Rohan Kshirsagar RK Monogram Logo"
                  className="absolute w-[205%] max-w-none -left-[58.4%] -top-[13.4%] select-none pointer-events-none [clip-path:inset(0_0_40.5%_0)]"
                />
              </div>
              <span className="font-display font-bold text-sm tracking-wider uppercase text-white whitespace-nowrap">
                {PERSONAL_INFO.name}
              </span>
            </div>
            <button
              id="mobile-menu-close-btn"
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>

          {/* Navigation Items List */}
          <nav className="flex flex-col gap-1 my-auto py-6">
            {navItems.map((item) => (
              <a
                key={item.label}
                id={`mobile-nav-link-${item.label.toLowerCase()}`}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="group flex items-center justify-between py-3.5 border-b border-white/10 hover:border-[#F7A928] transition-colors"
              >
                <div className="flex items-baseline gap-4">
                  <span className="text-xs font-mono text-[#F7A928] tabular-nums">
                    {item.number}
                  </span>
                  <span className="font-display font-extrabold text-2xl sm:text-4xl tracking-tight text-white group-hover:text-[#F7A928] group-hover:translate-x-2 transition-all duration-200">
                    {item.label}
                  </span>
                </div>
                <ArrowUpRight
                  size={22}
                  className="text-white/40 group-hover:text-[#F7A928] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                />
              </a>
            ))}
          </nav>

          {/* Bottom metadata */}
          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#999999]">
            <span className="text-white font-medium tracking-wider uppercase">
              {PERSONAL_INFO.availabilityText}
            </span>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="text-white hover:text-[#F7A928] transition-colors underline underline-offset-4 break-all"
            >
              {PERSONAL_INFO.email}
            </a>
          </div>
        </div>
      )}
    </>
  );
};
