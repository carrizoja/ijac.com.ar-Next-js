"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { cloudinaryImage } from "@/app/lib/cloudinary";

const isFirstCard = (index: number) => index === 0;

/** Below md the grid is one column, so a card is about as wide as the phone. */
const PHONE_MEDIA = "(max-width: 767px)";

function CardImage({
  card,
  eager,
}: {
  card: { src: string; alt: string; mobileSrc?: string };
  eager: boolean;
}) {
  const image = (
    <Image
      // Cards show at most ~460px wide (about 920px on 2x screens).
      src={cloudinaryImage(card.src, "f_auto,q_auto,c_limit,w_960")}
      alt={card.alt}
      title={card.alt}
      loading={eager ? "eager" : "lazy"}
      fill
      className="object-cover absolute inset-0"
    />
  );
  if (!card.mobileSrc) return image;

  // A same-origin AVIF for phones: the first card is the mobile LCP element,
  // and fetching it from Cloudinary meant opening a second connection first.
  return (
    <picture>
      <source media={PHONE_MEDIA} type="image/avif" srcSet={card.mobileSrc} />
      {image}
    </picture>
  );
}

export const Card = React.memo(
  ({
    card,
    index,
    hovered,
    setHovered,
  }: {
    card: {
      slug: string;
      title: string;
      src: string;
      desc: string;
      alt: string;
      href?: string;
      mobileSrc?: string;
    };
    index: number;
    hovered: number | null;
    setHovered: React.Dispatch<React.SetStateAction<number | null>>;
  }) => (
    <Link
      href={card.href ?? `/services/${card.slug}`}
      aria-label={card.title}
      onMouseEnter={() => setHovered(index)}
      onMouseLeave={() => setHovered(null)}
      onFocus={() => setHovered(index)}
      onBlur={() => setHovered(null)}
      className={cn(
        "rounded-lg relative bg-gray-100 dark:bg-neutral-900 overflow-hidden h-60 md:h-96 w-full transition-all duration-300 ease-out hover:ring-2 hover:ring-brand-green/70 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-green focus-visible:ring-offset-4 focus-visible:ring-offset-black",
        hovered !== null && hovered !== index && "blur-sm scale-[0.98]"
      )}
    >
      <CardImage card={card} eager={isFirstCard(index)} />
      {/* The name is always visible: touch screens have no hover to reveal it. */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-4 pt-16 pb-5 md:pb-7">
        <h3 className="text-lg md:text-2xl font-medium leading-snug text-white text-balance">
          {card.title}
        </h3>
        <div
          className={cn(
            "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
            hovered === index ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          )}
        >
          <div className="overflow-hidden">
            <p className="pt-2 text-sm md:text-base text-neutral-200 leading-relaxed">
              {card.desc}
            </p>
          </div>
        </div>
      </div>
    </Link>
  )
);

Card.displayName = "Card";

type Card = {
  slug: string;
  title: string;
  src: string;
  desc: string;
  alt: string;
  href?: string;
  mobileSrc?: string;
};

export function FocusCards({ cards }: { cards: Card[] }) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto md:px-8 w-full mt-10 mb-10">
      {cards.map((card, index) => (
        <Card
          key={card.title}
          card={card}
          index={index}
          hovered={hovered}
          setHovered={setHovered}
        />
      ))}
    </div>
  );
}
