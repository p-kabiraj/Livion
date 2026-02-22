"use client";

import { memo, useState, useEffect, useCallback } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";

const Navbar = memo(() => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { data: session, status } = useSession();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = useCallback(() => setIsOpen(false), []);
  const openMenu = useCallback(() => setIsOpen(true), []);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#141416]/80 backdrop-blur-xl border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-20">

        {/* Logo */}
        <Link
          href="/"
          className="font-display text-2xl tracking-[0.3em] text-white hover:text-[#C6A969] transition-colors duration-300"
        >
          LIVION
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {["Collections", "AI Studio", "Catalog"].map((item) => (
            <Link
              key={item}
              href={`/#${item.toLowerCase().replace(" ", "-")}`}
              className="text-sm tracking-[0.2em] uppercase text-white/60 hover:text-[#C6A969] transition-colors duration-300"
            >
              {item}
            </Link>
          ))}
          <Link
            href="/shop"
            className="text-sm tracking-[0.2em] uppercase text-white/60 hover:text-[#C6A969] transition-colors duration-300"
          >
            Shop
          </Link>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          {status === "loading" ? (
            <div className="hidden sm:block w-20 h-10 bg-white/10 animate-pulse rounded-full" />
          ) : session ? (
            <div className="hidden sm:flex items-center gap-4">
              <span className="text-sm text-white/60">
                {session.user.name}
              </span>

              <button
                onClick={() => signOut()}
                className="text-xs tracking-widest uppercase bg-[#1b1b1d] text-white/80 hover:text-[#C6A969] border border-white/5 px-6 py-2 rounded-full transition-all duration-300 hover:border-[#C6A969]/40"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden sm:inline-flex text-xs tracking-widest uppercase border border-white/10 text-white/70 hover:text-[#C6A969] hover:border-[#C6A969]/40 px-6 py-2 rounded-full transition-all duration-300"
              >
                Login
              </Link>

              <Link
                href="/contact"
                className="hidden sm:inline-flex text-xs tracking-widest uppercase bg-[#C6A969] text-black px-6 py-2 rounded-full hover:shadow-[0_0_30px_rgba(198,169,105,0.3)] transition-all duration-300"
              >
                Contact
              </Link>
            </>
          )}

          {/* Mobile Button */}
          <button
            className="md:hidden p-2 text-white/80"
            onClick={openMenu}
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-50 bg-[#0f0f10] flex flex-col md:hidden"
          >
            <div className="flex items-center justify-between p-6 h-20 border-b border-white/5">
              <Link
                href="/"
                className="font-display text-2xl tracking-[0.3em] text-white"
                onClick={closeMenu}
              >
                LIVION
              </Link>
              <button
                className="p-2 text-white/80"
                onClick={closeMenu}
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex flex-col items-center justify-center flex-grow gap-10">
              {["Collections", "AI Studio", "Catalog", "Shop"].map(
                (item) => (
                  <Link
                    key={item}
                    href={`/#${item.toLowerCase().replace(" ", "-")}`}
                    onClick={closeMenu}
                    className="text-3xl font-display tracking-widest uppercase text-white/70 hover:text-[#C6A969] transition-colors duration-300"
                  >
                    {item}
                  </Link>
                )
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
});

Navbar.displayName = "Navbar";

export default Navbar;