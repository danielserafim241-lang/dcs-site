"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface Banner {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  image: string;
  ctaText?: string;
  ctaHref?: string;
  ctaVariant?: "default" | "outline" | "ghost";
  overlayPosition?: "left" | "center" | "right";
  overlayBg?: "dark" | "light" | "gradient";
}

interface BannerCarouselProps {
  banners: Banner[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
  showArrows?: boolean;
  showDots?: boolean;
  className?: string;
}

export function BannerCarousel({
  banners,
  autoPlay = true,
  autoPlayInterval = 5000,
  showArrows = true,
  showDots = true,
  className,
}: BannerCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-play logic
  useEffect(() => {
    if (!autoPlay || isHovered || banners.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [autoPlay, autoPlayInterval, isHovered, banners.length]);

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(index);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % banners.length);
  }, [banners.length]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length);
  }, [banners.length]);

  if (banners.length === 0) return null;

  const currentBanner = banners[currentIndex];

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-2xl",
        "bg-muted",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      role="region"
      aria-label="Banner carousel"
    >
      {/* Banner Image - limited width to match image aspect ratio (1920/700 = 2.74) */}
      <div className="relative w-full max-w-[1781px] mx-auto aspect-[1920/700]">
        <Image
          src={currentBanner.image}
          alt={currentBanner.title}
          fill
          priority={currentIndex === 0}
          sizes="100vw"
          className="object-cover h-full w-full transition-opacity duration-500"
          placeholder="blur"
          blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
        />

        {/* Content without overlay - positioned at bottom-left */}
        <div className="absolute inset-0 flex items-end p-8 sm:p-12 lg:p-16">
          <div className="max-w-2xl w-full animate-fade-in-up">
            {currentBanner.subtitle && (
              <span className="inline-block px-4 py-1.5 rounded-full bg-dcs-accent/90 text-white text-sm font-semibold mb-4">
                {currentBanner.subtitle}
              </span>
            )}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4 leading-tight drop-shadow-lg">
              {currentBanner.title}
            </h2>
            {currentBanner.description && (
              <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-xl leading-relaxed drop-shadow-md">
                {currentBanner.description}
              </p>
            )}
            {currentBanner.ctaText && currentBanner.ctaHref && (
              <a
                href={currentBanner.ctaHref}
                className={cn(
                  "inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-base font-semibold transition-all duration-200",
                  currentBanner.ctaVariant === "outline"
                    ? "border-2 border-white text-white hover:bg-white/10"
                    : currentBanner.ctaVariant === "ghost"
                    ? "text-white hover:bg-white/10"
                    : "bg-dcs-accent text-white hover:bg-dcs-accent-dark shadow-lg shadow-dcs-accent/30"
                )}
              >
                {currentBanner.ctaText}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      {showArrows && banners.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            className={cn(
              "absolute left-4 top-1/2 -translate-y-1/2 z-20",
              "p-3 rounded-full bg-white/20 backdrop-blur-sm",
              "text-white hover:bg-white/30 transition-all duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dcs-accent focus-visible:ring-offset-2 focus-visible:ring-offset-black",
              "hidden sm:block"
            )}
            aria-label="Banner anterior"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={nextSlide}
            className={cn(
              "absolute right-4 top-1/2 -translate-y-1/2 z-20",
              "p-3 rounded-full bg-white/20 backdrop-blur-sm",
              "text-white hover:bg-white/30 transition-all duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dcs-accent focus-visible:ring-offset-2 focus-visible:ring-offset-black",
              "hidden sm:block"
            )}
            aria-label="Próximo banner"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}

      {/* Dots Navigation */}
      {showDots && banners.length > 1 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={cn(
                "w-2.5 h-2.5 rounded-full transition-all duration-300",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dcs-accent focus-visible:ring-offset-2 focus-visible:ring-offset-black",
                index === currentIndex
                  ? "bg-white w-8"
                  : "bg-white/50 hover:bg-white/75"
              )}
              aria-label={`Ir para banner ${index + 1}`}
              aria-current={index === currentIndex ? "true" : "false"}
            />
          ))}
        </div>
      )}

      {/* Mobile swipe hint */}
      <style jsx>{`
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}