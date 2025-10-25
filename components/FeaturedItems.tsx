"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useRouter } from 'next/navigation';
import type { StaticImageData } from 'next/image';
import { useCart } from './CartContext';
import { Plus } from 'lucide-react';
import burgerImg from "@/assets/burger.jpg";
import pizzaImg from "@/assets/pizza.jpg";
import drinksImg from "@/assets/drinks.jpg";
import type { Context as GsapContext } from 'gsap';

const featuredItems = [
  {
    id: 'burger-1',
    name: "Classic Signature Burger",
    category: "Burgers",
    price: 1250,
    image: burgerImg,
  },
  {
    id: 'pizza-1',
    name: "Margherita Supreme",
    category: "Pizza",
    price: 1450,
    image: pizzaImg
  },
  {
    id: 'drinks-1',
    name: "Tropical Paradise Mocktail",
    category: "Drinks",
    price: 650,
    image: drinksImg,
  },
];

const FeaturedItems = () => {
  const router = useRouter();
  const { addToCart } = useCart();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let ctx: GsapContext | undefined;
    (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        // Animate heading
        if (headingRef.current) {
          gsap.fromTo(
            headingRef.current,
            { opacity: 0, y: 50 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power2.out",
              scrollTrigger: {
                trigger: headingRef.current,
                start: "top 80%",
                end: "top 50%",
                toggleActions: "play none none none"
              }
            }
          );
        }

        // Animate cards with stagger
        if (cardsRef.current) {
          const cards = cardsRef.current.querySelectorAll('.featured-card');
          gsap.fromTo(
            cards,
            { opacity: 0, y: 80, rotateY: -15 },
            {
              opacity: 1,
              y: 0,
              rotateY: 0,
              duration: 0.9,
              stagger: 0.2,
              ease: "power3.out",
              scrollTrigger: {
                trigger: cardsRef.current,
                start: "top 75%",
                end: "top 40%",
                toggleActions: "play none none none"
              }
            }
          );
        }
      }, sectionRef);
    })();

    return () => ctx?.revert && ctx.revert();
  }, []);

  const handleOrder = (item: { id: string; name: string; price: number; image?: StaticImageData | string }) => {
    const imageSrc = typeof item.image === 'string' ? item.image : (item.image as StaticImageData)?.src || '';
    addToCart({ id: item.id, name: item.name, price: item.price, image: imageSrc });
    router.push('/cart');
  };

  return (
    <section ref={sectionRef} className="py-24 bg-card/50">
      <div className="container mx-auto px-4">
        <div ref={headingRef} className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Items</h2>
          <p className="text-xl text-muted-foreground">Try our customer favorites</p>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredItems.map((item) => (
            <Card
              key={item.id}
              onMouseEnter={() => setSelectedId(item.id)}
              onFocus={() => setSelectedId(item.id)}
              onClick={() => setSelectedId(prev => prev === item.id ? null : item.id)}
              className={`featured-card group overflow-hidden bg-card border-border  transition-all duration-300 cursor-pointer relative ${selectedId === item.id } group-hover:bg-primary`}
            >

              {/* spreading corner overlay (radial spread from bottom-right) */}
              <div
                aria-hidden
                className={`absolute inset-0 rounded-lg pointer-events-none transform origin-bottom-right transition-transform duration-500 ease-out z-10 ${selectedId === item.id ? 'scale-100' : 'scale-0'} group-hover:scale-100`}
                style={{
                  background: 'radial-gradient(circle at 100% 100%, rgba(255,140,0,0.92) 100%, rgba(255,140,0,0.70) 100%, rgba(255,140,0,0.4) 60%, transparent 100%)',
                  mixBlendMode: 'multiply',
                }}
              />

              <div className="flex items-center gap-4 p-4 hover-increase relative z-20">
                {/* Thumbnail */}
                <div className="w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
                  <Image
                    src={item.image}
                    alt={item.name}
                    className="object-cover w-full h-full"
                    width={64}
                    height={64}
                  />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground group-hover:text-primary-foreground mb-1">{item.category}</p>
                  <h3 className="text-lg font-bold text-foreground group-hover:text-primary-foreground">{item.name}</h3>

                  <div className="mt-3">
                    <p className="text-sm text-muted-foreground group-hover:text-primary-foreground/80">Regular Price</p>
                    <div className="text-2xl font-bold text-foreground group-hover:text-primary-foreground mt-1">Rs. {item.price}</div>
                  </div>
                </div>

                {/* Action button overlapping right edge */}
                <div className="absolute right-4 top-1/2 -translate-y-1/2">
                  <Button
                    onClick={() => handleOrder(item)}
                    className={`${selectedId === item.id ? 'h-12 w-12 rounded-lg bg-secondary text-secondary-foreground' : 'h-12 w-12 rounded-lg bg-white text-primary'} flex items-center justify-center shadow-md transition-colors duration-300 hover:bg-secondary hover:text-secondary-foreground`}
                    onMouseEnter={() => setSelectedId(item.id)}
                    onFocus={() => setSelectedId(item.id)}
                  >
                    <Plus className="h-5 w-5" />
                  </Button>
                </div>
              </div>

            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedItems;
