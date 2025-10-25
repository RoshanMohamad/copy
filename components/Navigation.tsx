"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import logo from "@/assets/logo2.png";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isHome, setIsHome] = useState(false);

  const menuItems = [
    { name: "Home", href: "#home" },
    { name: "Menu", href: "#menu" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    // determine whether we're on the site root; when on root we'll show a transparent navbar
    // use window.location to remain compatible with pages/app router mix
    setIsHome(window.location?.pathname === "/#home" || window.location?.pathname === "/");
  }, []);

  return (
    <nav
      className={
        "fixed top-0 left-0 right-0 z-50 transition-colors " +
        (isHome
          ? "bg-transparent border-transparent"
          : "bg-white border-border")
      }
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-2">
            <Image src={logo} alt="City Cool Bar & Restaurant" className="h-20 w-auto" priority />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-foreground hover:text-primary transition-colors font-medium"
              >
                {item.name}
              </a>
            ))}
            <ThemeToggle />
            <Button size="lg" className="bg-secondary">Review</Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-foreground hover:text-primary transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-4 animate-fade-in">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block text-foreground hover:text-primary transition-colors font-medium py-2"
              >
                {item.name}
              </a>
            ))}
            <Button size="lg" className="w-full">Book a Table</Button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
