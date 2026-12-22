import { CommunityLogo } from '../common/CommunityLogo';
import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, ChevronDown, X, ArrowUpRight, Sun, Moon } from 'lucide-react';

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

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [mobileMenuOpen]);

  useEffect(() => setMobileMenuOpen(false), [location.pathname]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Learn', path: '/learn' },
    { name: 'Resources', path: '/resources' },
    { name: 'Events', path: '/events' },
    { name: 'Team', path: '/team' },
  ];

  const games = [
    { name: 'Flappy Kotlin', path: '/flappy-kotlin' },
    { name: 'Kotlin Bird', path: '/kotlin-bird' },
  ];

  return (
    <header className="fixed top-4 inset-x-0 mx-auto max-w-[1112px] z-50 px-4">
      <div className="top-bar">
        <div className="flex items-center gap-4">
          <Link to="/" className="k-brand" onClick={() => setMobileMenuOpen(false)}>
            <CommunityLogo/> KUG Pune
          </Link>
          <div className="nav-switch">
            <NavLink to="/" onClick={() => setMobileMenuOpen(false)}>Community</NavLink>
            <NavLink to="/learn" onClick={() => setMobileMenuOpen(false)}>Learn</NavLink>
          </div>
        </div>
        <nav className="hidden lg:flex items-center gap-4">
          {navLinks.filter(link => !['/', '/learn'].includes(link.path)).map(link => (
            <NavLink key={link.path} to={link.path}>{link.name}</NavLink>
          ))}
          <details className="games-menu" key={location.pathname}
            onBlur={event => {
              if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
            }}
            onKeyDown={event => {
              if (event.key === 'Escape') {
                event.currentTarget.open = false;
                event.currentTarget.querySelector('summary')?.focus();
              }
            }}>
            <summary>Kotlin Games <ChevronDown size={14}/></summary>
            <div className="games-menu-links">
              {games.map(game => <NavLink key={game.path} to={game.path} onClick={event => {
                const disclosure = event.currentTarget.closest('details');
                if (disclosure) disclosure.open = false;
              }}>{game.name}</NavLink>)}
            </div>
          </details>
        </nav>

        {/* Right Action Buttons */}
        <div className="hidden lg:flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full text-[#626367] hover:text-[#222324] hover:bg-black/[0.04] transition-colors"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <Link
            to="/join"
            className="join-link"
          >
            <span>Join Community</span>

          </Link>
        </div>

        {/* Mobile theme & menu trigger */}
        <div className="flex lg:hidden items-center gap-1">
          <button
            onClick={toggleTheme}
            className="p-1.5 rounded-full text-[#626367] hover:text-[#222324] focus:outline-none"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <Link to="/join" className="join-link" onClick={() => setMobileMenuOpen(false)}>Join</Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 rounded-full text-[#626367] hover:text-[#222324] focus:outline-none"
            aria-expanded={mobileMenuOpen}
            aria-controls={mobileMenuOpen ? 'mobile-nav' : undefined}
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown Card */}
      {mobileMenuOpen && (
        <div id="mobile-nav" className="lg:hidden mt-2 p-4 rounded-2xl bg-white border border-black/[0.08] shadow-xl space-y-1">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2.5 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#222324] bg-[#ecebe5]'
                    : 'text-[#626367] hover:text-[#222324] hover:bg-black/[0.03]'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <details className="games-menu games-menu-mobile">
            <summary>Kotlin Games <ChevronDown size={14}/></summary>
            <div className="games-menu-links">
              {games.map(game => <NavLink key={game.path} to={game.path}
                onClick={() => setMobileMenuOpen(false)}>{game.name}</NavLink>)}
            </div>
          </details>
          <div className="pt-2 border-t border-black/[0.06]">
            <Link
              to="/join"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center text-sm font-medium px-4 py-2.5 rounded-full bg-[#222324] text-[#f9f9f5] flex items-center justify-center gap-1.5"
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
