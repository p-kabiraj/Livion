"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Collections from "@/components/Collections";
import AIShowcase from "@/components/AIShowcase";
import Statement from "@/components/Statement";
import Products from "@/components/Products";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="min-h-screen bg-background antialiased"
    >
      <Navbar />

      <Hero />

      {/* Main Sections with Better Spacing */}
      <div className="space-y-24 md:space-y-32">
        <Collections />
        <AIShowcase />
        <Statement />
        <Products />
      </div>

      <Footer />
    </motion.div>
  );
}