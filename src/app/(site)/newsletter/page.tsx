"use client";

import { useState } from "react";
import Link from "next/link";

export default function Newsletter() {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [activeInput, setActiveInput] = useState<"name" | "email" | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (firstName && email) {
      setStatus("submitting");
      setTimeout(() => {
        setStatus("success");
        setFirstName("");
        setEmail("");
        setTimeout(() => {
          setStatus("idle");
        }, 5000);
      }, 1500);
    }
  };

  const recentEditions = [
    {
      date: "NOV 12, 2024",
      title: "The Rust Renaissance: Beyond Memory Safety",
      desc: "Exploring how systems languages are reshaping high-level web infrastructure...",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBJtDY3ZcHXn8_FpbSKxkRc_97hPu7olduhCDHwX2UTSDtNMsnweCXyhPNGOWwmr8agNrkMNDr9GpV3AWIDmWkxHx_hHHeKyVW5W6MNjqo9Eb8z8d9x2n2kqMbpGDOq-kMQuMmmJhnw0h5j6pqAcx4SnhtFGJotNsC6BkNJ_D4K0rW4tNcQUgj_6iqRaaHFDyOp6sEphl0OE0q0hdNOL-gjTJHiDz2fWgZaUT691lyskWsb4rfTULIgfrxP0-HC1Xoy2UTzeW8827Hj"
    },
    {
      date: "NOV 05, 2024",
      title: "Edge Computing: The Death of the Cloud?",
      desc: "How localized processing is disrupting the centralized model we've relied on for decades...",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDUyyhjcV7z8wiJqTt0jj-4utVpxcxUUQ91jmgiqmeAztrdQV66qrvsDM7YnKR-93K1xOFBK9K0nU5wsv2qXpw5aBFm2uGD6pV0s9DYKjMjUAkupQ7Iy-ZeEL82Y_SJL4-OJi4WoTkgiPcEQIYvwE745kmK72yNp5pWl_NVHJVICaw3uaOYRJLFneKLy3NO89JOnhRP5Vs07OuLeG59FMs4YJF-x-GX6qc4u_lrBYocMKLqsCrTmVpH5VTdtt1NWZEuQ3HFIWVXbVoo"
    },
    {
      date: "OCT 29, 2024",
      title: "Web3 Engineering: Lessons from the Rubble",
      desc: "Separating the speculative noise from the legitimate architectural breakthroughs in dApps...",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA1euHI9gMKUPMfRJmP5hjocXmSPHJG6TBNTSjVcl6Pom-F9PngygDzFWBshVwBNWAc7MAxMihiiHSpCsgf4E5gDEL2Yh-M87abzKWBLUQDTZpB8EQZXid4Ffvy0PpErrTk2ycMIsqWcbh8ysJSzFHP9tBST24hTsiLJUFyQjS2GCoZ5UInCmWbfl7HMPYIfzsLOgfDlwc9rrYgatDA0CG14l26f1hkx-bmr_fto5yBpN37a9Z9h3Wvef40jNbEnSLVwyta6xny24sB"
    }
  ];

  return (
    <main className="pt-28 pb-16 px-6 md:px-16 max-w-[1000px] mx-auto min-h-screen">
      <section className="text-center mb-12 relative">
        <div className="inline-block px-3 py-1 mb-4 border border-outline-variant font-label-mono text-xs text-primary-fixed-dim uppercase tracking-widest bg-surface-container-low">
          Subscribers: 12,402
        </div>
        <h1 className="font-display-xl text-3xl md:text-[56px] uppercase leading-none tracking-tighter text-on-surface mb-4">
          Stay in the loop
        </h1>
        <p className="font-body-lg text-base md:text-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
          Weekly deep-dives into the future of development, infrastructure, and the tools shaping our modern stack.{" "}
          <span className="text-secondary font-medium italic">Sent every Tuesday morning.</span>
        </p>
      </section>

      {/* Subscription Card */}
      <section className="bg-surface-container-low border border-outline-variant p-6 md:p-8 mb-12 relative">
        <div className="absolute -top-3 -left-3 w-6 h-6 border-l-2 border-t-2 border-primary-fixed-dim"></div>
        <div className="absolute -bottom-3 -right-3 w-6 h-6 border-r-2 border-b-2 border-primary-fixed-dim"></div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
            <div className="flex flex-col gap-2">
              <label
                className={`font-label-mono text-xs text-on-surface-variant uppercase flex items-center gap-2 ${
                  activeInput === "name" ? "cursor-blink" : ""
                }`}
                htmlFor="name"
              >
                <span className="material-symbols-outlined text-[14px]">person</span>
                First Name
              </label>
              <input
                className="bg-surface border border-outline-variant font-code-block text-xs p-4 w-full focus:border-primary-fixed-dim focus:ring-0 outline-none transition-all text-on-surface text-sm"
                id="name"
                placeholder="Linus"
                required
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                onFocus={() => setActiveInput("name")}
                onBlur={() => setActiveInput(null)}
              />
            </div>
            <div className="flex flex-col gap-2">
              <label
                className={`font-label-mono text-xs text-on-surface-variant uppercase flex items-center gap-2 ${
                  activeInput === "email" ? "cursor-blink" : ""
                }`}
                htmlFor="email"
              >
                <span className="material-symbols-outlined text-[14px]">alternate_email</span>
                Email Address
              </label>
              <input
                className="bg-surface border border-outline-variant font-code-block text-xs p-4 w-full focus:border-primary-fixed-dim focus:ring-0 outline-none transition-all text-on-surface text-sm"
                id="email"
                placeholder="linus@kernel.org"
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setActiveInput("email")}
                onBlur={() => setActiveInput(null)}
              />
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="font-body-md text-xs text-on-surface-variant flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary text-sm">verified_user</span>
              No spam. Unsubscribe anytime.
            </p>
            <button
              disabled={status !== "idle"}
              className={`w-full md:w-auto font-headline-md text-sm font-bold px-8 py-4 btn-primary-hover border transition-all duration-300 cursor-pointer ${
                status === "success"
                  ? "bg-secondary text-black border-secondary"
                  : "bg-primary-container text-black border-primary-container hover:bg-secondary-container hover:border-secondary-container"
              }`}
              type="submit"
            >
              {status === "idle" && "Join the Inner Circle"}
              {status === "submitting" && "Verifying..."}
              {status === "success" && "Welcome to the Circle"}
            </button>
          </div>
        </form>
      </section>

      {/* Recent Editions */}
      <section className="mt-20">
        <div className="flex items-center justify-between mb-8 border-b border-outline-variant pb-4">
          <h2 className="font-headline-md text-xl text-on-surface flex items-center gap-4">
            <span className="material-symbols-outlined text-primary-fixed-dim">history_edu</span>
            Recent editions
          </h2>
          <a
            className="font-label-mono text-xs text-on-surface-variant hover:text-primary-fixed-dim transition-colors link-underline"
            href="#"
          >
            View full archive
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {recentEditions.map((ed) => (
            <article
              key={ed.title}
              className="group bg-surface border border-outline-variant overflow-hidden hover:border-primary-fixed-dim transition-colors duration-300 flex flex-col"
            >
              <div className="h-40 overflow-hidden">
                <img
                  alt={ed.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-105"
                  src={ed.image}
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="font-label-mono text-xs text-on-secondary-fixed-variant mb-2">
                  {ed.date}
                </div>
                <h3 className="font-headline-md text-base text-on-surface mb-3 group-hover:text-primary-fixed-dim transition-colors leading-tight">
                  {ed.title}
                </h3>
                <p className="font-body-md text-xs text-on-surface-variant mb-4 line-clamp-2 leading-relaxed">
                  {ed.desc}
                </p>
                <a
                  className="font-label-mono text-xs text-primary-fixed-dim flex items-center gap-2 group/link mt-auto uppercase"
                  href="#"
                >
                  Read Edition
                  <span className="material-symbols-outlined text-[16px] group-hover/link:translate-x-1 transition-transform">
                    arrow_right_alt
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Featured In */}
      <section className="mt-20 text-center border-t border-outline-variant pt-12">
        <div className="font-label-mono text-xs text-on-surface-variant mb-6 uppercase tracking-[0.2em]">
          Featured in
        </div>
        <div className="flex flex-wrap justify-center gap-12 opacity-40 grayscale contrast-125">
          {["WIRED", "TECHCRUNCH", "HACKER NEWS", "THE VERGE"].map((brand) => (
            <div key={brand} className="font-headline-md text-lg md:text-xl font-extrabold tracking-tighter text-on-surface">
              {brand}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
