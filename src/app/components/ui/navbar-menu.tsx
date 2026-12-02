"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

export const MenuItem = ({
  item,
  onClick,
  href = "#",
  external = false,
}: {
  item: string;
  onClick?: () => void;
  href?: string;
  external?: boolean;
}) => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <motion.div className="relative" whileHover="hover">
      <Link 
        href={href}
        title={typeof item === 'string' ? item : ''}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className="cursor-pointer text-black hover:opacity-[0.9] dark:text-white"
        onClick={handleClick}
      >
        {item}
      </Link>
      <motion.div
        className="absolute -bottom-1 left-0 h-0.5 w-full bg-brand-green"
        initial={{ scaleX: 0 }}
        variants={{
          hover: {
            scaleX: 1,
            transition: { duration: 0.3 },
          },
        }}
        style={{ transformOrigin: "center" }}
      />
    </motion.div>
  );
};

export const Menu = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <nav
      className="relative rounded-xl border border-transparent dark:bg-neutral-900 dark:border-white/[0.2] bg-gray-50 shadow-input flex justify-center items-center space-x-2 px-4 py-4 mx-auto w-[80%]"
    >
      {children}
    </nav>
  );
};

export const ProductItem = ({
  title,
  description,
  href,
  src,
}: {
  title: string;
  description: string;
  href: string;
  src: string;
}) => {
  return (
    <a href={href} title={title} className="flex space-x-2">
      <Image
        src={src}
        width={140}
        height={70}
        alt={title}
        title={title}
        className="shrink-0 rounded-md shadow-2xl"
      />
      <div>
        <h4 className="text-xl font-bold mb-1 text-black dark:text-white">
          {title}
        </h4>
        <p className="text-neutral-700 text-sm max-w-[10rem] dark:text-neutral-300">
          {description}
        </p>
      </div>
    </a>
  );
};

export const HoveredLink = ({ 
  children, 
  href,
  className,
  ...rest 
}: {
  children: React.ReactNode;
  href?: string;
  className?: string;
  [key: string]: unknown;
}) => {
  return (
    <a
      href={href}
      title={typeof children === 'string' ? children : ''}
      className={`text-neutral-700 dark:text-neutral-200 hover:text-black ${className || ''}`}
      {...rest}
    >
      {children}
    </a>
  );
};
