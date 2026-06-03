"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";

interface SearchResult {
  category: string;
  date: string;
  title: string;
  desc: string;
  tags: string[];
  image: string;
  slug: string;
}

function SearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialQuery = searchParams ? (searchParams.get("q") || "") : "";

  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedDateRange, setSelectedDateRange] = useState("Last 12 Months");

  useEffect(() => {
    if (searchParams) {
      setQuery(searchParams.get("q") || "");
    }
  }, [searchParams]);

  const database: SearchResult[] = [
    {
      category: "ARCHITECTURE",
      date: "OCT 24, 2024",
      title: "Advanced Type Safety: Mastering TypeScript 5.5 Features",
      desc: "Exploring the new inferred type predicates and why they change the way you write functional TypeScript code in large-scale enterprise environments.",
      tags: ["types", "safety", "v5.5"],
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCcYJxQn1_wxVKAXFjbSJSByGdJLsROBCICvscVgqiirC4VvnjH4vnCJSU8gtnmIxjUMNsEBGFMfMtlIflDhtqycw-JccQx5RxgZLbX8KUzKCklQb0D65EI4Cg7ZVZ0NIgnU2hMsISRujtStHNP62sHbr5JyEmji7X07U-eNTy5OrDafwxhKPNnxGmDxALBynbfZoHwzMfI-Svlq5_zP5elsN2w5be3tw60jQNUEaq9Z_uQwQG3ckQIDfvbXp01_iLvW1kjjFzTmAcV",
      slug: "mastering-advanced-template-literal-types"
    },
    {
      category: "ECOSYSTEM",
      date: "SEP 12, 2024",
      title: "The State of TypeScript in 2024",
      desc: "Annual survey results are in. We analyze the rising dominance of TypeScript across full-stack frameworks and its impact on developer productivity.",
      tags: ["survey", "productivity"],
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDiqz9WsYS-J4RZ_Jux-7hUSmTjkHH0S0rKT4AE5X7LsK9UwW5nLUW_DrYpkrPmPt3que0nQj7vhkQQrVxCUvn5oEgQ77JR45fpAFx2s2dW4SIayJgvpnsYeiLNwQQycjIsXNXo_SYAugAa9OGwRxKilmB28DO4NNsy0FuasC_oF6ojcWr74Lj93GzEpJe0YuAxuF8kcx2xbIoYa-dwprr6KPTgAUgEcWl5NJOqJjzLE6AeAKZUCIQ3uthKFTXh0CeFf1Yel52fnk9Z",
      slug: "rethinking-react-server-components"
    },
    {
      category: "PERFORMANCE",
      date: "AUG 05, 2024",
      title: "Optimizing Compilation Times in TypeScript",
      desc: "Stop the wait. Learn how project references and incremental builds can slash your TypeScript compilation times by 40% in large mono-repos.",
      tags: ["performance", "monorepo", "dx"],
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfTcfb-J6SGtRRjAr82X7xpfO-enljfr0w5xo6odmtO8FWp0yyCJLznfAm1Wo1g6L7wrkPOU7bmxsDyL0Hduy4QbnMPb0jEZRRG1xuPyODadJulc6UaqiiSYfTtyUoXNI4ocdjrv5Z8U2ZBxZciZhE1LZkyfeURln0t0FgFFFMGQOrlONfscC1pA6CKMAFA1pJwApnHwvk5BHdGdsKIppCgX75lYEzmWWQV-u_7D9eO2ML0IAdfoeuukdqJ4eK7xeUGobSim71ZxL1",
      slug: "zero-allocation-json-parsing-go"
    }
  ];

  const filteredResults = database.filter((art) => {
    // 1. Search Query Match
    const matchesQuery =
      art.title.toLowerCase().includes(query.toLowerCase()) ||
      art.desc.toLowerCase().includes(query.toLowerCase()) ||
      art.category.toLowerCase().includes(query.toLowerCase()) ||
      art.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()));

    if (!matchesQuery) return false;

    // 2. Category Match
    if (activeCategory !== "All") {
      const matchCat =
        activeCategory === "Core Language"
          ? art.category === "ARCHITECTURE" || art.category === "ECOSYSTEM"
          : art.category === activeCategory.toUpperCase();
      if (!matchCat) return false;
    }

    return true;
  });

  const handleSearchInput = (val: string) => {
    setQuery(val);
    router.push(`/search?q=${encodeURIComponent(val)}`);
  };

  return (
    <main className="pt-24 pb-16 px-6 md:px-16 max-w-[1440px] mx-auto min-h-screen">
      {/* Search Header Section */}
      <section className="mb-12">
        <div className="flex flex-col space-y-4">
          <div className="relative w-full max-w-3xl border-2 border-outline-variant hover:border-primary-fixed-dim focus-within:border-primary-fixed-dim transition-all">
            <span className="absolute left-5 top-1/2 -translate-y-1/2 text-primary-fixed-dim material-symbols-outlined text-xl">
              search
            </span>
            <input
              className="w-full bg-surface-container-low py-4 pl-14 pr-6 text-on-surface text-lg md:text-xl font-headline-md tracking-tight font-code-block outline-none border-none ring-0 focus:ring-0 focus:border-none focus:outline-none"
              placeholder="Search technology..."
              type="text"
              value={query}
              onChange={(e) => handleSearchInput(e.target.value)}
            />
          </div>
          <div className="flex items-center space-x-3">
            <span className="font-label-mono text-xs text-primary-fixed-dim bg-on-primary/10 px-3 py-1 border border-primary-fixed-dim/20">
              {filteredResults.length} results for "{query || "All"}"
            </span>
            <div className="h-[1px] flex-grow bg-outline-variant"></div>
            <button className="flex items-center space-x-2 font-label-mono text-xs text-on-surface-variant hover:text-primary-fixed-dim transition-colors cursor-pointer">
              <span>LATEST</span>
              <span className="material-symbols-outlined text-sm">expand_more</span>
            </button>
          </div>
        </div>
      </section>

      {/* Results Grid */}
      <div className="grid grid-cols-12 gap-gutter">
        {/* Sidebar Filters (Desktop) */}
        <aside className="hidden lg:block lg:col-span-3 space-y-8">
          <div>
            <h3 className="font-label-mono text-xs text-on-surface-variant mb-4 uppercase tracking-widest">
              Categories
            </h3>
            <ul className="space-y-3 font-label-mono text-sm">
              {[
                { name: "All", count: database.length },
                { name: "Core Language", count: 2 },
                { name: "Ecosystem", count: 1 },
                { name: "Performance", count: 1 },
              ].map((cat) => (
                <li
                  key={cat.name}
                  onClick={() => setActiveCategory(cat.name)}
                  className="flex justify-between items-center group cursor-pointer"
                >
                  <span
                    className={`font-body-md text-xs transition-colors ${
                      activeCategory === cat.name ? "text-primary-fixed-dim" : "text-on-surface-variant group-hover:text-primary-fixed-dim"
                    }`}
                  >
                    {cat.name}
                  </span>
                  <span className="font-label-mono text-xs text-on-surface-variant group-hover:text-primary-fixed-dim">
                    {String(cat.count).padStart(2, "0")}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-label-mono text-xs text-on-surface-variant mb-4 uppercase tracking-widest">
              Date Range
            </h3>
            <ul className="space-y-3 font-label-mono text-xs">
              {["Last 12 Months", "Last 2 Years"].map((range) => {
                const isActive = selectedDateRange === range;
                return (
                  <li
                    key={range}
                    onClick={() => setSelectedDateRange(range)}
                    className="flex items-center space-x-3 cursor-pointer group"
                  >
                    <div
                      className={`w-4 h-4 border flex items-center justify-center transition-all ${
                        isActive
                          ? "border-primary-fixed-dim bg-primary-fixed-dim/20"
                          : "border-outline-variant group-hover:border-primary-fixed-dim"
                      }`}
                    >
                      {isActive && <div className="w-2 h-2 bg-primary-fixed-dim"></div>}
                    </div>
                    <span
                      className={`transition-colors ${
                        isActive ? "text-on-surface" : "text-on-surface-variant group-hover:text-on-surface"
                      }`}
                    >
                      {range}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>

        {/* Results List */}
        <div className="col-span-12 lg:col-span-9 space-y-px bg-outline-variant border border-outline-variant">
          {filteredResults.length > 0 ? (
            filteredResults.map((art) => (
              <article
                key={art.title}
                className="bg-surface hover:bg-surface-container-low transition-all p-6 flex flex-col md:flex-row gap-6 group"
              >
                <div className="md:w-40 h-28 flex-shrink-0 border border-outline-variant overflow-hidden relative">
                  <img
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    alt={art.title}
                    src={art.image}
                  />
                </div>
                <div className="flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex items-center space-x-4 mb-1.5">
                      <span className="font-label-mono text-xs text-primary-fixed-dim">{art.category}</span>
                      <span className="text-outline-variant">•</span>
                      <span className="font-label-mono text-xs text-on-surface-variant">{art.date}</span>
                    </div>
                    <Link
                      href={`/articles/${art.slug}`}
                      className="font-headline-md text-lg md:text-xl text-on-surface group-hover:text-primary-fixed-dim transition-colors mb-2 block leading-snug"
                    >
                      {art.title}
                    </Link>
                    <p className="font-body-md text-xs text-on-surface-variant line-clamp-2 leading-relaxed">
                      {art.desc}
                    </p>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {art.tags.map((tag) => (
                      <span
                        key={tag}
                        onClick={() => handleSearchInput(tag)}
                        className="font-label-mono text-[10px] border border-outline-variant px-2 py-0.5 hover:border-primary-fixed-dim hover:text-primary-fixed-dim transition-colors cursor-pointer text-on-surface-variant"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))
          ) : (
            <div className="bg-surface p-20 text-center space-y-4">
              <span className="material-symbols-outlined text-5xl text-outline-variant">search_off</span>
              <h3 className="font-headline-md text-2xl text-on-surface">No dispatches found</h3>
              <p className="font-body-md text-sm text-on-surface-variant">
                Try querying keywords like "TypeScript", "Performance", "Clean", or "Ecosystem".
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Pagination */}
      <section className="mt-12 flex justify-center border-t border-outline-variant pt-12">
        <nav className="flex items-center space-x-2">
          <button className="w-10 h-10 border border-outline-variant flex items-center justify-center hover:border-primary-fixed-dim hover:text-primary-fixed-dim transition-all cursor-pointer">
            <span className="material-symbols-outlined text-sm">chevron_left</span>
          </button>
          <button className="w-10 h-10 border border-primary-fixed-dim bg-primary-fixed-dim text-black font-bold font-label-mono text-xs">
            01
          </button>
          <button className="w-10 h-10 border border-outline-variant font-label-mono hover:border-primary-fixed-dim hover:text-primary-fixed-dim transition-all text-on-surface-variant text-xs">
            02
          </button>
          <button className="w-10 h-10 border border-outline-variant font-label-mono hover:border-primary-fixed-dim hover:text-primary-fixed-dim transition-all text-on-surface-variant text-xs">
            03
          </button>
          <span className="w-10 h-10 flex items-center justify-center font-label-mono text-on-surface-variant text-xs">
            ...
          </span>
          <button className="w-10 h-10 border border-outline-variant font-label-mono hover:border-primary-fixed-dim hover:text-primary-fixed-dim transition-all text-on-surface-variant text-xs">
            12
          </button>
          <button className="w-10 h-10 border border-outline-variant flex items-center justify-center hover:border-primary-fixed-dim hover:text-primary-fixed-dim transition-all cursor-pointer">
            <span className="material-symbols-outlined text-sm">chevron_right</span>
          </button>
        </nav>
      </section>
    </main>
  );
}

export default function SearchResults() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-background text-on-surface">
        <div className="font-label-mono text-primary-fixed-dim animate-pulse">BOOTING SEARCH CORE...</div>
      </div>
    }>
      <SearchContent />
    </Suspense>
  );
}
