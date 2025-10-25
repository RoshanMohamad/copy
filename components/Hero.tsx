"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Facebook, Instagram, Music, MapPin } from "lucide-react";
import heroImage from "@/assets/mojiti-glass.png";  
import LeavesPng from "@/components/LeavesPng";

const Hero = () => {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLDivElement | null>(null);
  const badgeRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const paragraphRef = useRef<HTMLParagraphElement | null>(null);
  const buttonsRef = useRef<HTMLDivElement | null>(null);
  const socialsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let ctx: any;
    (async () => {
      const { gsap } = await import("gsap");
      ctx = gsap.context(() => {
        // Entrance animations for text content
        const entranceTl = gsap.timeline({ defaults: { ease: "power2.out" } });
        
        if (headingRef.current) {
          entranceTl.fromTo(
            headingRef.current,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.8 },
            0.2
          );
        }
        
        if (paragraphRef.current) {
          entranceTl.fromTo(
            paragraphRef.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.7 },
            0.4
          );
        }
        
        if (buttonsRef.current) {
          entranceTl.fromTo(
            buttonsRef.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.7 },
            0.6
          );
        }
        
        if (socialsRef.current) {
          const socialIcons = socialsRef.current.querySelectorAll('.social-icon');
          entranceTl.fromTo(
            socialIcons,
            { opacity: 0, scale: 0.8 },
            { opacity: 1, scale: 1, duration: 0.5, stagger: 0.1 },
            0.8
          );
        }

        // Continuous bob animation for image and badge (desktop only - md breakpoint is 768px)
        const isMobile = window.innerWidth < 768;
        if (!isMobile) {
          const bobTl = gsap.timeline({ repeat: -1, yoyo: true, delay: 1 });
          if (imageRef.current) {
            bobTl.to(imageRef.current, { y: -14, scale: 1.02, duration: 2.5, ease: "power1.inOut" }, 0);
          }
          if (badgeRef.current) {
            bobTl.to(badgeRef.current, { y: -6, duration: 2.5, ease: "power1.inOut" }, 0);
          }
        }
      }, heroRef);
    })();

    return () => ctx?.revert && ctx.revert();
  }, []);

  return (
    <section id="home" ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
     
      <div className="container mx-auto px-4 h-full relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center justify-center gap-8 h-full">
          {/* Left column: text and CTAs */}
          <div className="md:mt-20 py-8 text-center md:text-left md:pr-8">
            <h1 ref={headingRef} className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight">
              city cool bar & resturant
              {/* <span className="block text-4xl md:text-6xl lg:text-7xl mt-2">
                <span className="text-foreground">Chocolate</span>
                <span className="text-primary"> Delights</span>
              </span> */}
            </h1>
        {/* leaves removed from the text column so they don't overlap text */}
           
            <p ref={paragraphRef} className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto md:mx-0">
              Indulge in our handcrafted chocolate cakes, made with love and the finest ingredients. Perfect for every occasion or just because you deserve a treat.
            </p>

            <div ref={buttonsRef} className="mt-8 flex flex-col sm:flex-row items-center sm:items-start justify-center md:justify-start gap-4">
              <Button className="bg-primary hover:bg-primary/90 text-white shadow-lg px-6 py-6">Book a Table</Button>
              <Button variant="outline" className="px-6 py-6">Menu</Button>
            </div>

            {/* Social icons */}
            <div ref={socialsRef} className="md:mt-20 mt-8 flex items-center gap-4 justify-center md:justify-start">
              <div className="inline-flex items-center gap-4">
                <div className="social-icon p-3 rounded-lg bg-primary/10 hover:bg-primary/80 hover:text-white text-primary shadow-sm">
                  <Facebook className="h-10 w-10" />
                </div>
                <div className="social-icon p-3 rounded-lg bg-primary/10 hover:bg-primary/80 hover:text-white text-primary shadow-sm">
                  <Instagram className="h-10 w-10" />
                </div>
                <div className="social-icon p-3 rounded-lg bg-primary/10 hover:bg-primary/80 hover:text-white text-primary shadow-sm">
                  <Music className="h-10 w-10" />
                </div>
                <div className="social-icon p-3 rounded-lg bg-primary/10 hover:bg-primary/80 hover:text-white text-primary shadow-sm">
                  <MapPin className="h-10 w-10" />
                </div>
              </div>
            </div>
          </div>

          {/* Right column: centered maroon shape with image */}
          <div className="relative flex item-left">
            {/* Leaves confined to the right-side image area so they won't overlap the left text */}
            <LeavesPng count={10} />
           
            {/* decorative maroon shape (centered behind image) */}
            <div className="hidden md:flex absolute -z-10 left-0 -right-1/2 inset-0 pointer-events-none">
              <div className="h-[760px] w-[1060px] rounded-[4rem] bg-orange-800 transform -rotate-12" />
            </div>

            {/* circular image container (with subtle bounce) */}
            <div ref={imageRef} className="relative z-10 w-[260px] h-[260px] sm:w-[360px] sm:h-[360px] md:w-[520px] md:h-[520px]  overflow-hidden mx-auto">
              <Image src={heroImage} alt="Hero food" fill className="object-cover" priority />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
