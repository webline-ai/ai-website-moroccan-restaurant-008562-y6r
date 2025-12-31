'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, X } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_NAV = {
  logo: 'Riad Al-Maghrib',
  links: [
    { label: 'Home', href: '#hero' },
    { label: 'Menu', href: '#menu' },
  ],
} as const;

type NavigationProps = Partial<typeof DEFAULT_NAV>;

export default function Navigation(props: NavigationProps) {
  const config = { ...DEFAULT_NAV, ...props };
  const navigate = useSmartNavigation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    navigate(href);
    setIsOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button
              onClick={() => handleLinkClick('#hero')}
              className="text-2xl lg:text-3xl font-bold text-foreground hover:text-primary transition-colors"
            >
              <span data-editable="logo">{config.logo}</span>
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {config.links.map((link, index) => (
                <button
                  key={index}
                  onClick={() => handleLinkClick(link.href)}
                  data-editable-href={`links[${index}].href`}
                  data-href={link.href}
                  className="text-foreground hover:text-primary px-3 py-2 text-lg font-medium transition-colors duration-200 hover:scale-105"
                >
                  <span data-editable={`links[${index}].label`}>{link.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-foreground">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col space-y-4 mt-8">
                  {config.links.map((link, index) => (
                    <button
                      key={index}
                      onClick={() => handleLinkClick(link.href)}
                      data-editable-href={`links[${index}].href`}
                      data-href={link.href}
                      className="text-left text-foreground hover:text-primary px-4 py-3 text-xl font-medium transition-colors duration-200 border-b border-border last:border-b-0"
                    >
                      <span data-editable={`links[${index}].label`}>{link.label}</span>
                    </button>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}