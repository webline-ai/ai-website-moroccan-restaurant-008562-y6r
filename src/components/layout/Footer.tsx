'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  restaurantName: 'Riad Al-Maghrib',
  tagline: 'Authentic Moroccan flavors and elegant dining in the heart of tradition',

  // Contact Information
  address: '123 Heritage Boulevard, Downtown District',
  phone: '(555) 123-4567',
  email: 'reservations@riadalmaghrib.com',

  // Hours
  weekdayHours: 'Monday - Thursday: 5:00 PM - 10:00 PM',
  weekendHours: 'Friday - Sunday: 4:00 PM - 11:00 PM',

  // Company Links
  companyLinks: [
    { label: 'About Our Heritage', href: '/about' },
    { label: 'Private Events', href: '/events' },
  ],

  // Legal Links
  legalLinks: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],

  // Social Media
  socialLinks: [
    { platform: 'Instagram', href: 'https://instagram.com/riadalmaghrib' },
    { platform: 'Facebook', href: 'https://facebook.com/riadalmaghrib' },
  ],

  copyright: '© 2024 Riad Al-Maghrib. All rights reserved.',

  // CTA
  reservationText: 'Make a Reservation',
  reservationHref: '/reservations',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleReservationClick = () => {
    navigate(config.reservationHref);
  };

  const handleLinkClick = (href: string) => {
    navigate(href);
  };

  const handleSocialClick = (href: string) => {
    if (typeof window !== 'undefined') {
      window.open(href, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <footer id="footer" className="bg-card text-card-foreground border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid gap-8 lg:grid-cols-4 md:grid-cols-2">
          {/* Restaurant Info */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold text-primary mb-2">
              <span data-editable="restaurantName">{config.restaurantName}</span>
            </h3>
            <p className="text-muted-foreground mb-6 max-w-md">
              <span data-editable="tagline">{config.tagline}</span>
            </p>

            <Button
              onClick={handleReservationClick}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              data-editable-href="reservationHref"
              data-href={config.reservationHref}
            >
              <span data-editable="reservationText">{config.reservationText}</span>
            </Button>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Contact & Location</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                <span className="text-muted-foreground text-sm" data-editable="address">
                  {config.address}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground text-sm" data-editable="phone">
                  {config.phone}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground text-sm" data-editable="email">
                  {config.email}
                </span>
              </div>
            </div>
          </div>

          {/* Hours & Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Hours & Information</h4>
            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                <div className="text-muted-foreground text-sm">
                  <div data-editable="weekdayHours">{config.weekdayHours}</div>
                  <div data-editable="weekendHours">{config.weekendHours}</div>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-2">
              {config.companyLinks.map((link, idx) => (
                <button
                  key={idx}
                  onClick={() => handleLinkClick(link.href)}
                  className="block text-muted-foreground hover:text-primary text-sm transition-colors"
                  data-editable-href={`companyLinks[${idx}].href`}
                  data-href={link.href}
                >
                  <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-muted-foreground text-sm">
            <span data-editable="copyright">{config.copyright}</span>
          </div>

          <div className="flex items-center gap-6">
            {/* Social Links */}
            <div className="flex gap-4">
              {config.socialLinks.map((social, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSocialClick(social.href)}
                  className="text-muted-foreground hover:text-primary text-sm transition-colors"
                  data-editable-href={`socialLinks[${idx}].href`}
                  data-href={social.href}
                >
                  <span data-editable={`socialLinks[${idx}].platform`}>{social.platform}</span>
                </button>
              ))}
            </div>

            <Separator orientation="vertical" className="h-4" />

            {/* Legal Links */}
            <div className="flex gap-4">
              {config.legalLinks.map((link, idx) => (
                <button
                  key={idx}
                  onClick={() => handleLinkClick(link.href)}
                  className="text-muted-foreground hover:text-primary text-sm transition-colors"
                  data-editable-href={`legalLinks[${idx}].href`}
                  data-href={link.href}
                >
                  <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
