"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import heroImg from "@/assets/hero-living.jpg";
import Link from "next/link";
import Image from "next/image";

const Hero = memo(() => {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#0f0f10]">

      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={heroImg}
          alt="Luxury modern living room"
          fill
          priority
          className="object-cover scale-95 md:scale-90 transition-transform duration-[2000ms] ease-out"
        />

        {/* Cinematic Dark Overlay */}
        <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px]" />

        {/* Subtle Vignette Effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-end h-full max-w-7xl mx-auto px-6 md:px-12 pb-40 md:pb-48">

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-[#C6A969] tracking-[0.4em] uppercase text-xs mb-8"
        >
          Curated Living Since 2026
        </motion.p>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="font-display text-7xl md:text-[8rem] lg:text-[9rem] font-medium tracking-tight leading-[0.9] text-white drop-shadow-[0_0_50px_rgba(198,169,105,0.25)]"
        >
          Furniture that
          <br />
          <span className="italic text-[#C6A969]">defines</span> space
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="mt-10 text-white/60 text-xl md:text-2xl max-w-xl leading-relaxed"
        >
          AI-powered furniture discovery. Visualize any piece in your room,
          detect styles from a photo, and find the perfect shop — instantly.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="mt-12 flex flex-col sm:flex-row gap-6"
        >
          <Link
            href="#ai-studio"
            className="text-[#C6A969] tracking-[0.3em] uppercase text-sm hover:opacity-70 transition-opacity"
          >
            Discover Features
          </Link>

          <Link
            href="/login"
            className="bg-[#C6A969] text-black px-10 py-4 rounded-full tracking-widest uppercase text-xs hover:shadow-[0_0_40px_rgba(198,169,105,0.3)] transition-all duration-300"
          >
            Get Started
          </Link>
        </motion.div>

      </div>
    </section>
  );
});

Hero.displayName = "Hero";

export default Hero;