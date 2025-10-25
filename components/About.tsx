'use client';
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Clock, MapPin, Phone } from "lucide-react";

const About = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLDivElement | null>(null);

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
                toggleActions: "play none none none"
              }
            }
          );
        }

        // Animate info cards
        if (cardsRef.current) {
          const cards = cardsRef.current.querySelectorAll('.info-card');
          gsap.fromTo(
            cards,
            { opacity: 0, y: 60, scale: 0.95 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.7,
              stagger: 0.15,
              ease: "power2.out",
              scrollTrigger: {
                trigger: cardsRef.current,
                start: "top 75%",
                toggleActions: "play none none none"
              }
            }
          );
        }

        // Animate button
        if (buttonRef.current) {
          gsap.fromTo(
            buttonRef.current,
            { opacity: 0, scale: 0.8 },
            {
              opacity: 1,
              scale: 1,
              duration: 0.6,
              ease: "back.out(1.5)",
              scrollTrigger: {
                trigger: buttonRef.current,
                start: "top 85%",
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
    <section id="about" ref={sectionRef} className="py-24 bg-card/50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div ref={headingRef} className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">About City Cool</h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Welcome to City Cool Bar & Restaurant, where culinary excellence meets urban vibes. 
              We pride ourselves on serving the finest burgers, artisan pizzas, and craft beverages 
              in a modern, welcoming atmosphere.
            </p>
          </div>

          <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="info-card text-center p-6 rounded-lg bg-card hover:transition hover:duration-700 hover:ease-in-out hover:bg-primary/10 border border-border hover:border-primary transition-colors">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                <Clock size={32} />
              </div>
              <h3 className="text-lg font-bold mb-2">Opening Hours</h3>
              <p className="text-muted-foreground">Mon - Sun</p>
              <p className="text-muted-foreground">11:00 AM - 11:00 PM</p>
            </div>

            <div className="info-card text-center p-6 rounded-lg hover:bg-primary/10 hover:transition hover:duration-700 hover:ease-in-out  bg-card border border-border hover:border-primary transition-colors">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                <MapPin size={32} />
              </div>
              <h3 className="text-lg font-bold mb-2">Location</h3>
              <p className="text-muted-foreground">123 Main Street</p>
              <p className="text-muted-foreground">City Center</p>
            </div>

            <div className="info-card text-center hover:bg-primary/10  p-6 hover:transition hover:duration-700 hover:ease-in-out rounded-lg bg-card border border-border hover:border-primary transition-colors">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                <Phone size={32} />
              </div>
              <h3 className="text-lg font-bold mb-2">Contact</h3>
              <p className="text-muted-foreground">+94 75 575 7545</p>
              <p className="text-muted-foreground">info@citycool.lk</p>
            </div>
          </div>

          <div ref={buttonRef} className="text-center mt-12">
            <Button size="lg" className="text-lg px-8 py-6 h-auto">
              Reserve Your Table
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
