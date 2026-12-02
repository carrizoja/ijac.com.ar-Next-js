"use client";
import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { Rocket } from "lucide-react";
import { HeroHighlight, Highlight } from "./ui/hero-highlight";
import { OurStaff } from "./OurStaff";
import { aboutContent } from "@/i18n/home/about";
import type { Locale } from "@/i18n/routing";
import { business } from "@/data/business";
import { googleBusinessProfileUrl } from "../../data/testimonials.js";

// Move the hook outside the component
function useCountAnimation(target: number, duration: number = 2000) {
  // Start at the real number so the static HTML, and visitors who prefer reduced
  // motion, see it; everyone else watches it count up from zero.
  const [count, setCount] = React.useState(target);

  React.useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let startTime: number;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const currentCount = Math.floor(progress * target);
      setCount(currentCount);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [target, duration]);

  return count;
}

// Create a separate component for the counter
function CounterDisplay({ target, suffix = "" }: { target: number; suffix?: string }) {
  const count = useCountAnimation(target);
  return <>{count}{suffix}</>;
}

// Custom hook for scroll-triggered fade-in effect
const useScrollFadeIn = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, []);

  return { ref, isVisible };
};

export function About({ locale = "es" }: { locale?: Locale }) {
  const { ref } = useScrollFadeIn();
  const content = aboutContent[locale];

  // Facts a visitor can check: the founding year, a counted figure, and the
  // Google rating, which links to the reviews themselves.
  const stats: { value: React.ReactNode; label: string; href?: string }[] = [
    { value: business.foundedYear, label: content.stats.founded },
    {
      value: <CounterDisplay target={business.computersRepaired} suffix="+" />,
      label: content.stats.computersRepaired,
    },
    {
      value: business.googleRating.value.toFixed(1).replace(".", content.stats.decimalSeparator),
      label: content.stats.googleRating(business.googleRating.reviewCount),
      href: googleBusinessProfileUrl,
    },
  ];

  return (
    <section className="py-16 bg-neutral-50 dark:bg-neutral-900" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ y: 20 }}
            whileInView={{ y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 dark:text-white font-heading"
          >
            {content.heading}
          </motion.h2>
          <motion.p
            initial={{ y: 20 }}
            whileInView={{ y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto text-balance"
          >
            {content.subheading}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ x: -20 }}
            whileInView={{ x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <HeroHighlight containerClassName="w-full md:w-[100%] h-56 md:h-72 rounded-2xl border border-gray-200 dark:border-gray-700">
                <p className=" w-[90%] mx-auto text-center text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                {content.highlightPrefix}
                <Highlight className="text-black dark:text-white p-1 md:p-2">{content.highlightedName}</Highlight>
                {content.highlightSuffix}
              </p>
            </HeroHighlight>

            <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-center">
              {content.followUp}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
              {stats.map((stat) => {
                const body = (
                  <>
                    <div className="text-3xl font-bold text-brand-purple dark:text-brand-purple-light mb-2 tabular-nums">
                      {stat.value}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">{stat.label}</p>
                  </>
                );
                const box = "block h-full text-center p-6 bg-white dark:bg-neutral-800 rounded-xl shadow-lg";
                return stat.href ? (
                  <a
                    key={stat.label}
                    href={stat.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${box} transition-colors hover:bg-brand-purple-soft dark:hover:bg-neutral-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple`}
                  >
                    {body}
                  </a>
                ) : (
                  <div key={stat.label} className={box}>
                    {body}
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 20 }}
            whileInView={{ x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 bg-brand-purple p-8 rounded-2xl text-white">
              <h3 className="text-2xl font-bold mb-4 font-heading">{content.missionTitle}</h3>
              <p className="text-white leading-relaxed mb-6">
                {content.missionBody}
              </p>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <Rocket aria-hidden="true" className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold">{content.innovationTitle}</p>
                  <p className="text-brand-purple-soft text-sm">{content.innovationSubtitle}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
          <OurStaff locale={locale} />
      </div>

    </section>
  );
}
