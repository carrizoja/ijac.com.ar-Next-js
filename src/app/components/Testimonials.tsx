"use client";

import { lazy, Suspense, useEffect, useRef, useState } from "react";

import { testimonials } from "../../data/testimonials.js";
import { testimonialsContent } from "@/i18n/home/testimonials";
import type { Locale } from "@/i18n/routing";
import { TestimonialCard, type Testimonial } from "./TestimonialCard";

// Swiper and its CSS (~43 KB gzipped) stay out of the home page's initial JS: the section
// sits far below the fold, so the carousel module loads only when the section nears the viewport.
const TestimonialsCarousel = lazy(() => import("./TestimonialsCarousel"));

/** How far ahead of the viewport the carousel starts loading. */
const PRELOAD_MARGIN = "600px 0px";

/**
 * The static HTML until the carousel takes over: the first review on screen and the others
 * stacked invisibly in the same grid cell. Every review stays in the page source, and the
 * block is as tall as the tallest review, like the carousel, so the swap shifts nothing.
 */
function StaticReviews({ locale }: { locale: Locale }) {
  return (
    <div className="relative grid overflow-hidden">
      {(testimonials as Testimonial[]).map((testimonial, index) => (
        <div
          key={testimonial.id}
          className={index > 0 ? "invisible [grid-area:1/1]" : "[grid-area:1/1]"}
          aria-hidden={index > 0 || undefined}
          inert={index > 0 || undefined}
        >
          <TestimonialCard testimonial={testimonial} locale={locale} />
        </div>
      ))}
    </div>
  );
}

const TestimonialsSection = ({ locale = "es" }: { locale?: Locale }) => {
  const content = testimonialsContent[locale];
  const sectionRef = useRef<HTMLDivElement>(null);
  const [showCarousel, setShowCarousel] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    // Without IntersectionObserver the static first review simply stays.
    if (!section || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShowCarousel(true);
          observer.disconnect();
        }
      },
      { rootMargin: PRELOAD_MARGIN },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef} className="my-8 w-full max-w-4xl mx-auto px-4">
      <h2 className="text-lg sm:text-lg lg:text-4xl font-bold font-heading text-gray-900 dark:text-white mb-8 text-center">
        {content.heading}
      </h2>
      {showCarousel ? (
        <Suspense fallback={<StaticReviews locale={locale} />}>
          <TestimonialsCarousel locale={locale} />
        </Suspense>
      ) : (
        <StaticReviews locale={locale} />
      )}
    </div>
  );
};

TestimonialsSection.displayName = "TestimonialsSection";

export default TestimonialsSection;
