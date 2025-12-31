'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Star, MapPin, Clock } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  title: 'Riad Al-Maghrib',
  subtitle: 'Authentic Moroccan Cuisine',
  description:
    'Experience the rich heritage of Morocco through our traditional recipes, passed down through generations. From aromatic tagines to handcrafted couscous, every dish tells a story of authentic flavors and artisanal preparation.',
  ctaText: 'Reserve Your Table',
  ctaHref: '/reservations',
  secondaryCtaText: 'View Menu',
  secondaryCtaHref: '/menu',
  heroImageUrl:
    'https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=2070&auto=format&fit=crop',
  heroImageAlt:
    'Elegant Moroccan restaurant interior with traditional lanterns and ornate decorations',
  rating: '4.9',
  reviewCount: '250+',
  location: 'Downtown Heritage District',
  openHours: 'Open Daily 5PM - 11PM',
  specialties: ['Traditional Tagines', 'Handcrafted Couscous', 'Authentic Mint Tea'],
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handlePrimaryClick = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen bg-background text-foreground overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={config.heroImageUrl}
          alt={config.heroImageAlt}
          data-editable-src="heroImageUrl"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-background/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
        <div className="grid gap-12 lg:grid-cols-2 items-center w-full">
          {/* Left Column - Text Content */}
          <div
            className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            {/* Restaurant Name */}
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
                <span data-editable="title">{config.title}</span>
              </h1>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl text-muted-foreground font-light">
                <span data-editable="subtitle">{config.subtitle}</span>
              </h2>
            </div>

            {/* Description */}
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl">
              <span data-editable="description">{config.description}</span>
            </p>

            {/* Specialties */}
            <div className="flex flex-wrap gap-3">
              {config.specialties.map((specialty, idx) => (
                <Badge
                  key={idx}
                  variant="secondary"
                  className="bg-accent text-accent-foreground px-4 py-2 text-sm font-medium"
                >
                  <span data-editable={`specialties[${idx}]`}>{specialty}</span>
                </Badge>
              ))}
            </div>

            {/* Restaurant Info */}
            <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span data-editable="rating">{config.rating}</span>
                <span>•</span>
                <span data-editable="reviewCount">{config.reviewCount}</span>
                <span>reviews</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span data-editable="location">{config.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span data-editable="openHours">{config.openHours}</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                onClick={handlePrimaryClick}
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-semibold transition-all duration-300 hover:scale-105"
              >
                <span data-editable="ctaText">{config.ctaText}</span>
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={handleSecondaryClick}
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
                className="border-border text-foreground hover:bg-accent hover:text-accent-foreground px-8 py-6 text-lg font-semibold transition-all duration-300"
              >
                <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
              </Button>
            </div>
          </div>

          {/* Right Column - Feature Card */}
          <div
            className={`lg:flex justify-end transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <Card className="bg-card/90 backdrop-blur-sm border-border shadow-2xl max-w-md w-full">
              <CardContent className="p-8 space-y-6">
                <div className="text-center space-y-4">
                  <h3 className="text-2xl font-bold text-card-foreground">Experience Morocco</h3>
                  <p className="text-muted-foreground">
                    Immerse yourself in the authentic flavors and elegant atmosphere of traditional
                    Moroccan dining.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-border">
                    <span className="text-card-foreground font-medium">Signature Tagines</span>
                    <span className="text-muted-foreground">From $28</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-border">
                    <span className="text-card-foreground font-medium">Royal Couscous</span>
                    <span className="text-muted-foreground">From $32</span>
                  </div>
                  <div className="flex justify-between items-center py-3">
                    <span className="text-card-foreground font-medium">Tasting Menu</span>
                    <span className="text-muted-foreground">$85</span>
                  </div>
                </div>

                <Button
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                  onClick={handlePrimaryClick}
                  data-editable-href="ctaHref"
                  data-href={config.ctaHref}
                >
                  <span data-editable="ctaText">{config.ctaText}</span>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background/80 to-transparent z-10" />
    </section>
  );
}
