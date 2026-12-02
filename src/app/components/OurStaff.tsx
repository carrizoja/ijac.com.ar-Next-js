'use client'

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { staffMembers } from '../../data/staff.js';
import { staffContent } from '@/i18n/home/staff';
import type { Locale } from '@/i18n/routing';
import { cloudinaryImage } from "@/app/lib/cloudinary";


export function OurStaff({ locale = 'es' }: { locale?: Locale }) {
  const content = staffContent[locale];
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20 },
    visible: {
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1] as const
      }
    }
  };

  const titleVariants = {
    hidden: { y: -16 },
    visible: {
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] as const
      }
    }
  };

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-gray-50 dark:bg-neutral-900 mt-8 rounded-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={titleVariants}
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {content.headingPart1}{" "}
            <span className="text-brand-purple dark:text-brand-purple-light">
              {content.headingPart2}
            </span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {content.description}
          </p>
        </motion.div>

        {/* Staff Grid */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
        >
          {staffMembers.map((member) => (
            <motion.div
              key={member.id}
              className="group relative"
              variants={itemVariants}
              whileHover={{ 
                scale: 1.02,
                transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] as const }
              }}
            >
              {/* Card */}
              <div className="bg-white dark:bg-neutral-800 h-full rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-neutral-700 group-hover:border-brand-purple/30 dark:group-hover:border-brand-purple-light/40">
                
                {/* Avatar */}
                <div className="flex justify-center mb-4">
                  <div className="w-20 h-20 rounded-full overflow-hidden shadow-lg group-hover:shadow-xl transition-all duration-300 ring-2 ring-white dark:ring-neutral-700">
                    <Image 
                      src={cloudinaryImage(member.avatar, "f_auto,q_auto,c_fill,g_face,w_160,h_160")} 
                      alt={member.name}
                      title={member.name}
                      width={80}
                      height={80}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        // Fallback to initials if image fails to load
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        const parent = target.parentElement;
                        if (parent) {
                          parent.innerHTML = `
                            <div class="w-full h-full bg-brand-purple flex items-center justify-center">
                              <span class="text-white font-bold text-xl">${member.initials}</span>
                            </div>
                          `;
                        }
                      }}
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="text-center">
                  <h3 className="text-base sm:text-lg font-semibold text-balance text-gray-900 dark:text-white mb-2 group-hover:text-brand-purple dark:group-hover:text-brand-purple-light transition-colors duration-300">
                    {member.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {member.position}
                  </p>
                </div>

              </div>
            </motion.div>
          ))}
        </motion.div>

       
      </div>
    </section>
  );
}
