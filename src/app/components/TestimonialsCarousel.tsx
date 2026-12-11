"use client";

import { Pagination, A11y, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";

import { testimonials } from "../../data/testimonials.js";
import type { Locale } from "@/i18n/routing";
import { TestimonialCard, type Testimonial } from "./TestimonialCard";

/** The Swiper carousel. Testimonials loads this module only when the section nears the viewport. */
export default function TestimonialsCarousel({ locale }: { locale: Locale }) {
  return (
    <Swiper
      className="testimonials-swiper"
      modules={[Pagination, A11y, Autoplay]}
      spaceBetween={50}
      slidesPerView={1}
      autoplay={{
        delay: 5000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      }}
      pagination={{ clickable: true }}
    >
      {testimonials.map((testimonial: Testimonial) => (
        <SwiperSlide key={testimonial.id}>
          <TestimonialCard testimonial={testimonial} locale={locale} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
