"use client";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import React from "react";

export const HeroHighlight = ({
  children,
  className,
  containerClassName,
}: {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
}) => {
  return (
    <div
      className={cn(
        "relative flex h-[32rem] md:h-[40rem] w-full items-center justify-center bg-white dark:bg-black",
        containerClassName,
      )}
    >
      <div className={cn("relative z-20", className)}>{children}</div>
    </div>
  );
};

export const Highlight = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <motion.span
      initial={{
        backgroundSize: "0% 100%",
      }}
      animate={{
        backgroundSize: "100% 100%",
      }}
      transition={{
        duration: 2,
        ease: "linear",
        delay: 0.5,
      }}
      style={{
        backgroundRepeat: "no-repeat",
        backgroundPosition: "left center",
        display: "inline",
      }}
      // A single-color gradient: background-size only animates a background image.
      className={cn(
        `relative inline-block rounded-lg bg-gradient-to-r from-brand-purple-soft to-brand-purple-soft px-1 pb-1 dark:from-brand-purple dark:to-brand-purple`,
        className,
      )}
    >
      {children}
    </motion.span>
  );
};
