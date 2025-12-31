'use client';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_NAVIGATION = {
  brandName: 'Riad Marrakech',
  brandTagline: 'Authentic Moroccan Cuisine',
  menuItems: [{ label: 'Home', href: '#hero' }],
  reservationText: 'Reserve Table',
  reservationHref: '#reservation',
  phoneNumber: '+1 (555) 123-4567',
  phoneDisplay: 'Call Us',
} as const;

type NavigationProps = Partial<typeof DEFAULT_NAVIGATION>;

export default function Navigation(props: NavigationProps) {
  const config = { ...DEFAULT_NAVIGATION, ...props };
  const navigate = useSmartNavigation();
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (href: string) => {
    navigate(href);
    setIsOpen(false);
  };

  const handleReservationClick = () => {
    navigate(config.reservationHref);
  };

  return (
    <section
      id="navigation"
      className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-50"
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Brand */}
          <div className="flex-shrink-0">
            <div className="flex flex-col">
              <h1 className="text-xl lg:text-2xl font-bold text-primary">
                <span data-editable="brandName">{config.brandName}</span>
              </h1>
              <p className="text-xs text-muted-foreground hidden sm:block">
                <span data-editable="brandTagline">{config.brandTagline}</span>
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <ul className="flex items-center space-x-6">
              {config.menuItems.map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleNavClick(item.href)}
                    className="text-foreground hover:text-primary transition-colors duration-200 font-medium"
                    data-editable-href={`menuItems[${idx}].href`}
                    data-href={item.href}
                  >
                    <span data-editable={`menuItems[${idx}].label`}>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>

            {/* Desktop CTA Buttons */}
            <div className="flex items-center space-x-4">
              <a
                href={`tel:${config.phoneNumber}`}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                <span data-editable="phoneDisplay">{config.phoneDisplay}</span>
              </a>
              <Button
                onClick={handleReservationClick}
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-200"
                data-editable-href="reservationHref"
                data-href={config.reservationHref}
              >
                <span data-editable="reservationText">{config.reservationText}</span>
              </Button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-foreground hover:text-primary hover:bg-accent"
                  aria-label="Open menu"
                >
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-card text-card-foreground w-80">
                <div className="flex flex-col h-full">
                  {/* Mobile Header */}
                  <div className="flex items-center justify-between pb-6 border-b border-border">
                    <div>
                      <h2 className="text-lg font-bold text-primary">
                        <span data-editable="brandName">{config.brandName}</span>
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        <span data-editable="brandTagline">{config.brandTagline}</span>
                      </p>
                    </div>
                  </div>

                  {/* Mobile Navigation */}
                  <div className="flex-1 py-6">
                    <ul className="space-y-4">
                      {config.menuItems.map((item, idx) => (
                        <li key={idx}>
                          <button
                            onClick={() => handleNavClick(item.href)}
                            className="w-full text-left py-3 px-4 text-foreground hover:text-primary hover:bg-accent rounded-lg transition-colors duration-200 font-medium"
                            data-editable-href={`menuItems[${idx}].href`}
                            data-href={item.href}
                          >
                            <span data-editable={`menuItems[${idx}].label`}>{item.label}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Mobile CTA Section */}
                  <div className="pt-6 border-t border-border space-y-4">
                    <a
                      href={`tel:${config.phoneNumber}`}
                      className="block w-full py-3 px-4 text-center text-muted-foreground hover:text-foreground bg-muted hover:bg-muted/80 rounded-lg transition-colors duration-200"
                    >
                      <span data-editable="phoneDisplay">{config.phoneDisplay}</span>
                    </a>
                    <Button
                      onClick={handleReservationClick}
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-200"
                      data-editable-href="reservationHref"
                      data-href={config.reservationHref}
                    >
                      <span data-editable="reservationText">{config.reservationText}</span>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </section>
  );
}
