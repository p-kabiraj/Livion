"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { categoryData, defaultProducts, popularBrands } from "@/data/shopData";
import Image from "next/image";

const freshFinds = [
  { title: "Swivel Chairs", options: "70+", price: "4,949" },
  { title: "Curated Coffee Tables", options: "130+", price: "15,920" },
  { title: "Kids Bedroom", options: "600+", price: "599" },
];

const ShopCategory = ({ slug }: { slug: string }) => {
  const title = decodeURIComponent(slug).replace(/-/g, " ");
  const currentProducts =
    categoryData[slug.toLowerCase()] || defaultProducts;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <div className="pt-24 px-6 md:px-12 max-w-7xl mx-auto pb-24">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 text-sm tracking-wide uppercase transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Shop
        </Link>

        <h1 className="font-display text-4xl md:text-5xl font-semibold tracking-tight mb-4 capitalize">
          {title}
        </h1>

        <p className="text-gray-600 leading-relaxed mb-12 max-w-2xl">
          Discover our curated selection for {title}. Each piece is crafted to
          elevate your space.
        </p>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {currentProducts.map((product) => (
            <Link href={`/product/${product.id}`} key={product.id}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="group cursor-pointer"
              >
                <div className="aspect-[4/5] overflow-hidden rounded-2xl mb-4 bg-secondary/20 relative shadow-sm group-hover:shadow-xl transition-all duration-300">
                  {product.image ? (
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-gray-200 text-gray-500">
                      <span className="text-sm">Image Placeholder</span>
                    </div>
                  )}
                </div>

                <h3 className="font-display text-lg font-medium tracking-tight mb-1">
                  {product.name}
                </h3>

                <p className="text-muted-foreground text-sm mb-3">
                  ₹{product.price}
                </p>

                <Button
                  variant="outline"
                  className="w-full text-xs tracking-wider uppercase border-primary text-primary hover:bg-primary hover:text-white rounded-xl transition-all duration-300 hover:shadow-md active:scale-95"
                >
                  Buy Now
                </Button>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>

      {/* Trending */}
      <section className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="mb-12">
          <p className="text-primary tracking-[0.3em] uppercase text-xs mb-3">
            Trending
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight">
            Freshly Fried Finds
          </h2>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          {freshFinds.map((item) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="group p-8 rounded-2xl border border-border/50 shadow-sm hover:shadow-xl hover:-translate-y-1 bg-card/50 transition-all duration-300 cursor-pointer flex flex-col justify-between"
            >
              <div>
                <h3 className="font-display text-2xl font-medium mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {item.options} Options · Starting at ₹{item.price}
                </p>
              </div>

              <div className="flex items-center gap-1 mt-6 text-primary text-sm tracking-wider group-hover:gap-2 transition-all duration-300">
                Shop Now <ArrowRight className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Brands */}
      <div className="py-24 border-t border-border overflow-hidden relative">
        <div className="text-center mb-12">
          <p className="text-primary tracking-[0.3em] uppercase text-xs mb-3">
            Partners
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight">
            Most Popular Brands
          </h2>
        </div>

        <div className="relative flex w-full overflow-hidden">
          <motion.div
            className="flex items-center gap-16 md:gap-24 whitespace-nowrap min-w-full"
            animate={{ x: "-50%" }}
            transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
          >
            {[...popularBrands, ...popularBrands].map((brand, i) => (
              <span
                key={i}
                className="font-display text-2xl md:text-4xl text-muted-foreground/40 hover:text-foreground transition-colors duration-500 uppercase tracking-widest"
              >
                {brand}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ShopCategory;