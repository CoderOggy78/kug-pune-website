import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Sun, Moon } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });
  const location = useLocation();

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('kug-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('kug-theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Learn', path: '/learn' },
    { name: 'Resources', path: '/resources' },
    { name: 'Events', path: '/events' },
    { name: 'Team', path: '/team' },
  ];

  return (
    <header className="fixed top-4 inset-x-0 mx-auto max-w-5xl z-50 px-4 sm:px-6">
      <div className="rounded-full bg-white/85 backdrop-blur-md border border-black/[0.08] shadow-[0_4px_20px_rgba(0,0,0,0.04)] px-4 sm:px-5 h-14 flex items-center justify-between transition-all">
        
        {/* Brand Logo & Name */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <img
            src="/assets/logo-original.jpg"
            alt="Kotlin Pune User Group"
            className="w-7 h-7 rounded-full object-contain"
          />
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm sm:text-base tracking-tight text-[#252122]">
              Kotlin Pune
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" title="Active Community"></span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <NavLink
                key={link.path}
                to={link.path}
                className={`text-xs sm:text-sm px-3.5 py-1.5 rounded-full font-medium transition-all ${
                  isActive
                    ? 'text-[#252122] bg-[#ECE7E1]'
                    : 'text-[#5A5553] hover:text-[#252122] hover:bg-black/[0.03]'
                }`}
              >
                {link.name}
              </NavLink>
            );
          })}
        </nav>

        {/* Right Action Buttons */}
        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full text-[#5A5553] hover:text-[#252122] hover:bg-black/[0.04] transition-colors"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <Link
            to="/join"
            className="text-xs sm:text-sm font-medium px-4 py-2 rounded-full bg-[#252122] text-[#F4F0EC] hover:bg-black transition-all hover:scale-[1.02] flex items-center gap-1.5 shadow-sm"
          >
            <span>Join Community</span>
            <ArrowUpRight size={13} className="opacity-80" />
          </Link>
        </div>

        {/* Mobile theme & menu trigger */}
        <div className="flex md:hidden items-center gap-1">
          <button
            onClick={toggleTheme}
            className="p-1.5 rounded-full text-[#5A5553] hover:text-[#252122] focus:outline-none"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 rounded-full text-[#5A5553] hover:text-[#252122] focus:outline-none"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown Card */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 p-4 rounded-3xl bg-white border border-black/[0.08] shadow-xl space-y-1">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2.5 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#252122] bg-[#ECE7E1]'
                    : 'text-[#5A5553] hover:text-[#252122] hover:bg-black/[0.03]'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <div className="pt-2 border-t border-black/[0.06]">
            <Link
              to="/join"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center text-sm font-medium px-4 py-2.5 rounded-full bg-[#252122] text-[#F4F0EC] flex items-center justify-center gap-1.5"
            >
              <span>Join Community</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
