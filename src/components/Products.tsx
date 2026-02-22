"use client";

import { memo, useRef, useState, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useProducts } from "@/hooks/useProducts";
import { useCreateOrder } from "@/hooks/useOrders";
import type { Product } from "@/lib/api/products";

/* ================= PRODUCT CARD ================= */

const ProductCard = memo(
  ({ product, index }: { product: Product; index: number }) => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-50px" });
    const [quantity, setQuantity] = useState<number>(1);
    const createOrder = useCreateOrder();

    const increment = useCallback(
      (e: React.MouseEvent) => {
        e.stopPropagation();
        setQuantity((prev) =>
          prev >= product.stock ? prev : prev + 1
        );
      },
      [product.stock]
    );

    const decrement = useCallback((e: React.MouseEvent) => {
      e.stopPropagation();
      setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
    }, []);

    const handleBuy = useCallback(
      async (e: React.MouseEvent) => {
        e.stopPropagation();

        if (product._id.toString().startsWith("sample-")) {
          alert(
            "⚠️ Sample products cannot be purchased.\n\nPlease seed real products."
          );
          return;
        }

        if (product.stock < quantity) {
          alert(`❌ Only ${product.stock} items available.`);
          return;
        }

        if (createOrder.isPending) return;

        try {
          const order = await createOrder.mutateAsync({
            items: [{ productId: product._id, quantity }],
          });

          alert(
            `✅ Order placed!\n\nOrder: ${order.orderNumber}\nTotal: ₹${order.totalAmount.toLocaleString()}`
          );
          setQuantity(1);
        } catch (error) {
          alert("❌ Failed to place order. Please login or try again.");
        }
      },
      [product, quantity, createOrder]
    );

    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: index * 0.1, duration: 0.5 }}
        className="group cursor-pointer flex flex-col h-full"
      >
        {/* IMAGE */}
        <div className="aspect-[4/5] overflow-hidden bg-card mb-6 rounded-2xl relative shadow-sm group-hover:shadow-xl transition-all duration-300">
          {product.images?.length ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              sizes="(max-width:768px)100vw,(max-width:1200px)50vw,33vw"
              quality={85}
            />
          ) : (
            <div className="w-full h-full bg-secondary/20 flex items-center justify-center text-muted-foreground">
              No Image
            </div>
          )}
        </div>

        {/* CONTENT */}
        <div className="flex flex-col flex-grow justify-between">
          <div className="mb-6">
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="text-[10px] text-primary tracking-[0.2em] uppercase mb-1">
                  {product.category}
                </p>

                <h3 className="font-display text-lg font-medium tracking-tight text-foreground group-hover:text-primary transition-colors duration-300">
                  {product.name}
                </h3>

                <p className="text-xs text-muted-foreground mt-1">
                  Stock: {product.stock} available
                </p>
              </div>

              <span className="text-primary font-medium tracking-wider whitespace-nowrap ml-4">
                ₹{product.price?.toLocaleString() ?? "0"}
              </span>
            </div>

            <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">
              {product.description}
            </p>
          </div>

          {/* ACTIONS */}
          <div className="flex items-center justify-between mt-auto">
            {/* Quantity */}
            <div className="flex items-center border border-border/50 rounded-xl overflow-hidden h-10 w-28">
              <button
                onClick={decrement}
                className="flex-1 h-full flex items-center justify-center text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
              >
                -
              </button>
              <span className="w-8 text-center text-sm font-medium">
                {quantity}
              </span>
              <button
                onClick={increment}
                className="flex-1 h-full flex items-center justify-center text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
              >
                +
              </button>
            </div>

            {/* Buy Button */}
            <button
              onClick={handleBuy}
              disabled={createOrder.isPending || product.stock === 0}
              className="h-10 px-6 bg-primary text-primary-foreground text-xs font-semibold tracking-[0.2em] uppercase rounded-xl hover:bg-primary/90 hover:shadow-lg active:scale-95 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {createOrder.isPending
                ? "Processing..."
                : product.stock === 0
                ? "Out of Stock"
                : "Buy Now"}
            </button>
          </div>
        </div>

        {/* Animated Divider */}
        <div className="h-px bg-border mt-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-primary transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
        </div>
      </motion.div>
    );
  }
);

ProductCard.displayName = "ProductCard";

/* ================= MARKETPLACE SECTION ================= */

const Marketplace = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const { data: products = [], isLoading, error } = useProducts();

  const displayProducts = products.slice(0, 3);

  if (isLoading) {
    return (
      <section id="shop" className="py-24 md:py-32 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <p className="text-muted-foreground">Loading products...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="shop" className="py-24 md:py-32 bg-secondary/30 text-center">
        <p className="text-red-500">Failed to load products.</p>
      </section>
    );
  }

  return (
    <section id="shop" className="py-24 md:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-primary tracking-[0.3em] uppercase text-sm mb-4">
            Curated For You
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-foreground">
            The Marketplace
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-10">
          {displayProducts.map((product, i) => (
            <ProductCard key={product._id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Marketplace;