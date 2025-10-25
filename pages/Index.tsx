"use client";

import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import FeaturedItems from "@/components/FeaturedItems";
import About from "@/components/About";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <Categories />
      <FeaturedItems />
      <About />
      <Footer />
    </div>
  );
};

export default Index;
