"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

export default function TopNavBar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Sync theme caching on mount
  useEffect(() => {
    const localTheme = localStorage.getItem("theme");
    if (localTheme === "dark") {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    } else if (localTheme === "light") {
      document.documentElement.classList.remove("dark");
      setIsDark(false);
    } else {
      const isDarkTheme = document.documentElement.classList.contains("dark");
      setIsDark(isDarkTheme);
    }
  }, []);

  const toggleTheme = () => {
    const willBeDark = !isDark;
    setIsDark(willBeDark);
    if (willBeDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Articles", href: "/articles" },
    { name: "Topics", href: "/search" },
    { name: "Newsletter", href: "/newsletter" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
          scrolled
            ? "bg-background/90 backdrop-blur-xl border-outline-variant shadow-lg"
            : "bg-background/70 backdrop-blur-xl border-outline-variant"
        }`}
      >
        <div className="flex justify-between items-center px-4 sm:px-6 md:px-16 h-20 max-w-[1440px] mx-auto w-full">
          <Link
            href="/"
            className="font-headline-md text-lg sm:text-xl md:text-3xl font-bold text-on-surface tracking-tighter hover:text-primary-fixed-dim transition-colors whitespace-nowrap"
          >
            TECH_EDITION
          </Link>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`font-body-md text-sm transition-all ${
                    isActive
                      ? "text-primary-fixed-dim border-b-2 border-primary-fixed-dim pb-1 translate-y-[-2px]"
                      : "text-on-surface-variant hover:text-primary-fixed-dim"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Desktop and Mobile Controls */}
          <div className="flex items-center space-x-1 sm:space-x-2 md:space-x-6 flex-shrink-0">
            <Link
              href="/search"
              className="p-2 text-on-surface hover:text-primary-fixed-dim transition-colors cursor-pointer flex items-center justify-center rounded-lg hover:bg-surface-container/50 md:hover:bg-transparent"
            >
              <span className="material-symbols-outlined text-xl">search</span>
            </Link>
            <button
              onClick={toggleTheme}
              className="hidden md:flex p-2 text-on-surface hover:text-primary-fixed-dim transition-colors items-center justify-center rounded-lg hover:bg-surface-container/50 md:hover:bg-transparent cursor-pointer"
            >
              <span className="material-symbols-outlined text-xl">
                {isDark ? "dark_mode" : "light_mode"}
              </span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-2 text-on-surface hover:text-primary-fixed-dim transition-colors cursor-pointer flex items-center justify-center rounded-lg hover:bg-surface-container/50 flex-shrink-0"
            >
              <span className="material-symbols-outlined text-2xl">menu</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Premium Full-screen Mobile Drawer Overlay */}
      <div
        className={`fixed inset-0 z-50 md:hidden bg-background flex flex-col transition-all duration-300 ease-in-out ${
          mobileMenuOpen
            ? "translate-x-0 opacity-100 pointer-events-auto"
            : "translate-x-full opacity-0 pointer-events-none"
        }`}
      >
        {/* Drawer Header */}
        <div className="flex justify-between items-center px-4 sm:px-6 h-20 border-b border-outline-variant w-full">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="font-headline-md text-lg sm:text-xl font-bold text-on-surface tracking-tighter hover:text-primary-fixed-dim transition-colors whitespace-nowrap"
          >
            TECH_EDITION
          </Link>

          <div className="flex items-center space-x-1 sm:space-x-2 flex-shrink-0">
            <Link
              href="/search"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-on-surface hover:text-primary-fixed-dim transition-colors cursor-pointer flex items-center justify-center rounded-lg"
            >
              <span className="material-symbols-outlined text-xl">search</span>
            </Link>
            <button
              onClick={toggleTheme}
              className="p-2 text-on-surface hover:text-primary-fixed-dim transition-colors cursor-pointer flex items-center justify-center rounded-lg"
            >
              <span className="material-symbols-outlined text-xl">
                {isDark ? "dark_mode" : "light_mode"}
              </span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-on-surface hover:text-primary-fixed-dim transition-colors cursor-pointer flex items-center justify-center rounded-lg"
            >
              <span className="material-symbols-outlined text-2xl">close</span>
            </button>
          </div>
        </div>

        {/* Drawer Content */}
        <div className="flex-grow flex flex-col justify-between p-6 overflow-y-auto">
          {/* Drawer Links */}
          <div className="flex flex-col space-y-6 pt-4 pl-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-sans text-[22px] font-semibold tracking-tight transition-colors ${
                    isActive
                      ? "text-primary-fixed-dim font-bold active-link-glow"
                      : "text-on-surface-variant hover:text-primary-fixed-dim"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Drawer Footer Segment */}
          <div className="flex flex-col w-full pb-8">
            <div className="h-[1px] bg-outline-variant w-full mb-6" />
            <div className="flex items-center justify-between px-2 text-on-surface-variant font-label-mono text-xs">
              <span className="tracking-widest text-outline font-semibold">THEME</span>
              <button
                onClick={toggleTheme}
                className="p-2 text-on-surface hover:text-primary-fixed-dim transition-colors flex items-center justify-center rounded-lg cursor-pointer"
              >
                <span className="material-symbols-outlined text-xl">
                  {isDark ? "dark_mode" : "light_mode"}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
