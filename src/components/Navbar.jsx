import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, FileText, Users, Home, Newspaper, Mail } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useTheme } from '@/contexts/ThemeProvider';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { theme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getTextColor = () => {
    if (scrolled) {
      return 'text-foreground/70 hover:text-orange-500';
    }
    if (theme === 'dark') {
      return 'text-white hover:text-orange-300';
    }
    return 'text-foreground hover:text-orange-500';
  };
  
  const getToggleColor = () => {
    if (scrolled) {
      return 'text-foreground';
    }
    if (theme === 'dark') {
      return 'text-white';
    }
    return 'text-foreground';
  };

  const navItems = [
    { path: '/', label: 'Accueil', icon: Home },
    { path: '/about', label: 'À propos', icon: Users },
    { path: '/documents', label: 'Documents', icon: FileText },
    { path: '/actualites', label: 'Actualités', icon: Newspaper },
    { path: '/contact', label: 'Contact', icon: Mail },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-background/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-3">
            <img src="https://storage.googleapis.com/hostinger-horizons-assets-prod/b61a40b2-e909-43e0-9984-f1b4ded5ed4b/f85c14c7434486752c7b6e3fc2f04a5d.png" alt="Logo MEC" className="h-14 w-auto" />
          </Link>

          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-to-r from-orange-500 to-blue-600 text-white'
                      : getTextColor()
                  }`}
                >
                  <Icon size={18} />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
            <div className={`ml-4 ${getToggleColor()}`}>
              <ThemeToggle />
            </div>
          </div>

          <div className="flex md:hidden items-center">
            <div className={`${getToggleColor()}`}>
              <ThemeToggle />
            </div>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg ml-2 ${getToggleColor()}`}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background/95 backdrop-blur-md border-t border-border"
          >
            <div className="px-4 py-4 space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                      isActive
                        ? 'bg-gradient-to-r from-orange-500 to-blue-600 text-white'
                        : 'text-foreground/80 hover:bg-accent'
                    }`}
                  >
                    <Icon size={20} />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;