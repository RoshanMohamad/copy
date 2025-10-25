'use client';
import { useEffect, useRef } from "react";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import burgerImg from "@/assets/burger.jpg";
import pizzaImg from "@/assets/pizza.jpg";
import drinksImg from "@/assets/drinks.jpg";
import appetizersImg from "@/assets/appetizers.jpg";

const categories = [
  {
    title: "Burgers",
    description: "15+ Options",
    image: burgerImg,
  },
  {
    title: "Pizza",
    description: "12+ Varieties",
    image: pizzaImg,
  },
  {
    title: "Drinks",
    description: "20+ Flavors",
    image: drinksImg,
  },
  {
    title: "Appetizers",
    description: "10+ Choices",
    image: appetizersImg,
  },
  {
    title: "Burgers",
    description: "15+ Options",
    image: burgerImg,
  },
  {
    title: "Pizza",
    description: "12+ Varieties",
    image: pizzaImg,
  },
  {
    title: "Drinks",
    description: "20+ Flavors",
    image: drinksImg,
  },
  {
    title: "Appetizers",
    description: "10+ Choices",
    image: appetizersImg,
  },
];

const Categories = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let ctx: any;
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
          const cards = cardsRef.current.querySelectorAll('.category-card');
          gsap.fromTo(
            cards,
            { opacity: 0, y: 60, scale: 0.9 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.7,
              stagger: 0.15,
              ease: "back.out(1.2)",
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

  return (
    <section id="menu" ref={sectionRef} className="py-24 bg-card/50">
      <div className="container mx-auto px-4">
        <div ref={headingRef} className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">What We Offer</h2>
          <p className="text-xl text-muted-foreground">Explore our delicious menu categories</p>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => (
            <Card
              key={category.title}
              className="category-card group overflow-hidden bg-card border-border hover:border-primary transition-all duration-300 cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-lg">
                {/* Plate wrapper for hover rotate/slide */}
                <div className="plate-transition relative aspect-video transition-transform duration-500 will-change-transform transform-gpu group-hover:-translate-y-3 group-hover:rotate-2">
                  <Image
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    width={1200}
                    height={675}
                  />
              
                </div>

                {/* Top-left badge (options/flavours) */}
                <div className="absolute top-4 left-4">
                  <span className="inline-block bg-primary text-primary-foreground text-sm font-semibold px-3 py-1 rounded-md">{category.description}</span>
                </div>

                {/* Dark gradient overlay to make title readable */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                {/* Centered title at bottom */}
                <div className="absolute bottom-6 left-0 right-0 text-center px-4">
                  <h3 className="text-2xl md:text-3xl font-bold text-white drop-shadow">{category.title}</h3>
                </div>
              </div>
              
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
