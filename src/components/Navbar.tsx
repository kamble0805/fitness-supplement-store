import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowRight, ShieldAlert } from 'lucide-react';

interface NavbarProps {
  currentPath: string;
  navigate: (path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, navigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  useEffect(() => {
    const checkAdmin = () => {
      setIsAdminLoggedIn(localStorage.getItem('pulse_admin_logged_in') === 'true');
    };
    checkAdmin();
    // Listen to storage changes to update live
    window.addEventListener('storage', checkAdmin);
    return () => window.removeEventListener('storage', checkAdmin);
  }, [currentPath]);

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'CATALOGUE', path: '/catalogue' },
  ];

  const handleLinkClick = (path: string) => {
    setMobileMenuOpen(false);
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-brand-border bg-brand-black/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div
          onClick={() => handleLinkClick('/')}
          className="flex cursor-pointer items-center space-x-2 text-2xl font-black tracking-tighter text-white"
        >
          <span>PULSE</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden items-center space-x-8 md:flex">
          {navLinks.map((link) => {
            const isActive = currentPath === link.path || (link.path === '/catalogue' && currentPath.startsWith('/catalogue'));
            return (
              <button
                key={link.name}
                onClick={() => handleLinkClick(link.path)}
                className={`text-sm font-bold tracking-widest transition-colors hover:text-brand-neon ${isActive ? 'text-brand-neon' : 'text-brand-grey'
                  }`}
              >
                {link.name}
              </button>
            );
          })}

          {/* Scroll to sections on home or trigger navigation */}
          <button
            onClick={() => {
              if (currentPath === '/') {
                document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
              } else {
                handleLinkClick('/');
                setTimeout(() => {
                  document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }
            }}
            className="text-sm font-bold tracking-widest text-brand-grey transition-colors hover:text-brand-neon"
          >
            ABOUT
          </button>

          <button
            onClick={() => {
              if (currentPath === '/') {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              } else {
                handleLinkClick('/');
                setTimeout(() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }
            }}
            className="text-sm font-bold tracking-widest text-brand-grey transition-colors hover:text-brand-neon"
          >
            CONTACT
          </button>

          {isAdminLoggedIn && (
            <button
              onClick={() => handleLinkClick('/admin')}
              className="flex items-center space-x-1 text-xs font-bold text-red-500 hover:text-red-400 border border-red-500/20 px-2.5 py-1 rounded bg-red-500/5 transition-all"
            >
              <ShieldAlert size={14} />
              <span>ADMIN PORTAL</span>
            </button>
          )}
        </nav>

        {/* Action Button */}
        <div className="hidden md:block">
          <button
            onClick={() => handleLinkClick('/recommend')}
            className="group flex items-center space-x-2 rounded-none bg-brand-neon px-5 py-2.5 text-xs font-black tracking-widest text-black transition-all hover:bg-brand-neonHover duration-300 hover:shadow-[0_0_15px_rgba(124,255,59,0.5)]"
          >
            <span>FITNESS WIZARD</span>
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center space-x-4">
          {isAdminLoggedIn && (
            <button
              onClick={() => handleLinkClick('/admin')}
              className="text-red-500 p-1 border border-red-500/20 rounded bg-red-500/5"
            >
              <ShieldAlert size={18} />
            </button>
          )}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white hover:text-brand-neon focus:outline-none"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-brand-border bg-brand-black px-4 py-6 md:hidden">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => {
              const isActive = currentPath === link.path || (link.path === '/catalogue' && currentPath.startsWith('/catalogue'));
              return (
                <button
                  key={link.name}
                  onClick={() => handleLinkClick(link.path)}
                  className={`text-left text-base font-bold tracking-widest py-2 transition-colors ${isActive ? 'text-brand-neon' : 'text-brand-grey'
                    }`}
                >
                  {link.name}
                </button>
              );
            })}

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (currentPath === '/') {
                  document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                } else {
                  handleLinkClick('/');
                  setTimeout(() => {
                    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                  }, 150);
                }
              }}
              className="text-left text-base font-bold tracking-widest py-2 text-brand-grey"
            >
              ABOUT
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (currentPath === '/') {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                } else {
                  handleLinkClick('/');
                  setTimeout(() => {
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }, 150);
                }
              }}
              className="text-left text-base font-bold tracking-widest py-2 text-brand-grey"
            >
              CONTACT
            </button>

            <button
              onClick={() => handleLinkClick('/recommend')}
              className="flex w-full items-center justify-between bg-brand-neon py-3 px-4 text-sm font-black tracking-widest text-black hover:bg-brand-neonHover"
            >
              <span>FITNESS WIZARD</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
