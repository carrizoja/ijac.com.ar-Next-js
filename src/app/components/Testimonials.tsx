"use client";

// import Swiper core and required modules
import {
  Navigation,
  Pagination,
  A11y,
  EffectFlip,
  Autoplay
} from "swiper/modules";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import "swiper/css/effect-flip";

// Import testimonials data
import { testimonials } from "../../data/testimonials.js";
import { testimonialsContent } from "@/i18n/home/testimonials";
import type { Locale } from "@/i18n/routing";
import { cloudinaryImage } from "@/app/lib/cloudinary";

interface Testimonial {
  id: number;
  name: string;
  comment: string;
  rating: number;
  /** Review month, YYYY-MM. */
  reviewedAt: string;
  avatarInitials: string;
  image_avatar?: string;
  source: string;
  sourceUrl: string;
}

const TestimonialsSection = ({ locale = "es" }: { locale?: Locale }) => {
  const content = testimonialsContent[locale];
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span
        key={index}
        className={`text-xl ${
          index < rating ? "text-yellow-400" : "text-gray-300"
        }`}
        aria-hidden="true"
      >
        ★
      </span>
    ));
  };
  return (
    <div className="my-8 w-full max-w-4xl mx-auto px-4">
      <h2 className="text-lg sm:text-lg lg:text-4xl font-bold font-heading text-gray-900 dark:text-white mb-8 text-center">
        {content.heading}
      </h2>
      <Swiper
        className="testimonials-swiper"
        // install Swiper modules
        modules={[Navigation, Pagination, A11y, EffectFlip, Autoplay]}
        spaceBetween={50}
        slidesPerView={1}
        effect="slide"
        flipEffect={{
          slideShadows: true,
          limitRotation: true,
        }}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        pagination={{ clickable: true }}
        scrollbar={{ draggable: true }}
      >
        {testimonials.map((testimonial: Testimonial) => (
          <SwiperSlide key={testimonial.id}>
            <a
              href={testimonial.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={content.reviewLinkLabel(testimonial.name, testimonial.source)}
              className="block bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-xl shadow-lg p-4 sm:p-6 min-h-[360px] w-full max-w-md mx-auto border border-gray-700/50 transition-colors hover:border-brand-green/70 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green focus-visible:ring-offset-4 focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-950"
            >
              <div className="flex flex-col items-center text-center h-full">
                {testimonial.image_avatar ? (
                  <Image
                    src={cloudinaryImage(testimonial.image_avatar, "f_auto,q_auto,c_fill,g_face,w_128,h_128")}
                    alt={testimonial.name}
                    width={64}
                    height={64}
                    className="mb-4 h-16 w-16 rounded-full border-2 border-brand-purple-light object-cover shadow-md"
                  />
                ) : (
                  <div
                    className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-brand-purple-light bg-brand-purple-deep text-lg font-bold text-brand-purple-soft shadow-md"
                    aria-hidden="true"
                  >
                    {testimonial.avatarInitials}
                  </div>
                )}

                <div
                  className="flex justify-center mb-2 md:mb-3"
                  role="img"
                  aria-label={content.ratingLabel(testimonial.rating, 5)}
                >
                  {renderStars(testimonial.rating)}
                </div>

                <blockquote className="text-gray-300 italic mb-2 md:mb-4 text-sm leading-relaxed whitespace-pre-line flex-1">
                  &ldquo;{testimonial.comment}&rdquo;
                </blockquote>

                <div className="flex flex-col items-center justify-center mt-4 md:mt-6">
                  <cite className="not-italic font-semibold text-white text-base">
                    {testimonial.name}
                  </cite>
                  <time dateTime={testimonial.reviewedAt} className="text-gray-400 text-sm">
                    {content.reviewDate(testimonial.reviewedAt)}
                  </time>
                  <p className="mt-2 text-brand-green text-sm font-semibold">
                    {content.sourceLabel(testimonial.source)}
                    <span aria-hidden="true"> ↗</span>
                  </p>
                </div>
              </div>
            </a>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

TestimonialsSection.displayName = "TestimonialsSection";

export default TestimonialsSection;
