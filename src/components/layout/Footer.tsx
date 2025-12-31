'use client';

import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  restaurantName: 'Riad Al-Maghrib',
  tagline: 'Authentic Moroccan Cuisine',
  copyright: '© 2024 Riad Al-Maghrib. All rights reserved.',
  links: [
    { label: 'Home', href: '#hero' },
    { label: 'Menu', href: '#menu' },
  ],
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleLinkClick = (href: string) => {
    navigate(href);
  };

  return (
    <footer className="bg-muted/50 border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* Restaurant Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-foreground">
              <span data-editable="restaurantName">{config.restaurantName}</span>
            </h3>
            <p className="text-muted-foreground">
              <span data-editable="tagline">{config.tagline}</span>
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-foreground">Quick Links</h4>
            <nav className="flex flex-col space-y-2">
              {config.links.map((link, index) => (
                <button
                  key={index}
                  onClick={() => handleLinkClick(link.href)}
                  data-editable-href={`links[${index}].href`}
                  data-href={link.href}
                  className="text-muted-foreground hover:text-primary transition-colors text-left"
                >
                  <span data-editable={`links[${index}].label`}>{link.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-muted-foreground">
            <span data-editable="copyright">{config.copyright}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}