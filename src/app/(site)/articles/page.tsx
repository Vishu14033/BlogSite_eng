"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { client } from "@/sanity/lib/client";
import { allPostsQuery } from "@/sanity/lib/queries";
import { urlForImage } from "@/sanity/lib/image";

interface Article {
  date: string;
  category: string;
  title: string;
  desc: string;
  readTime: string;
  image: string;
  slug: string;
}

const defaultArticles: Article[] = [
  {
    date: "01 MAY 2024",
    category: "Architecture",
    title: "The Evolution of Clean Architecture in Micro-Frontends",
    desc: "How we scaled our frontend engineering team by decoupling core business logic from UI frameworks.",
    readTime: "8 min read",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDoCuvNNjMWPsVg3Tj-RfLsMFfmNnaiBJXJr6ByURabr-Yn-thE35B_jjpls8NoHcQHSWFQbrbEjbXDn_M12cmzSM-rCVbbPSJ4-tf8WxCEmNd6dbbY2Lu-HGYhzNmOUiHNNZ1yQv9bbJGWbYgayF43aFGhUpsZkKTe85pZhWudWn68fMekzQ9WTESrtvd25G1V5kKOFoNCXtTagGpU5T1cB1nrDY36BSszDVixFsbzmp_XtLC75t6D9qNShn5i3RJqXwqOrV0ns5je",
    slug: "clean-architecture-micro-frontends"
  },
  {
    date: "28 APR 2024",
    category: "React",
    title: "Rethinking React Server Components in 2024",
    desc: "Deep dive into the performance metrics of streaming SSR versus traditional hydration patterns.",
    readTime: "12 min read",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBOfV-KwmhO5YnoartosUsy2mVqfA7h-G8ULAEuJptEvpJtFAemaVWYm6BkY_c56jX16d0nwY3ycesGr5xnXJoXV4poCCMwS0Yk7BLLXxd5LpEmAUYQbuHLFgPnaISH0kwnPNXNGLlHA0-igha_eZBOUtvl7hbvZwCLMgJb5BhR1AsPXvFyX0CYT5yCJjUQ8zxp5ElBCnGE4N_JyfiSi7Q00cGCuC1KUdalrARm-_MO9pf2jW_iQy3ngaXywHqg8s9a8OPVNhWYaOho",
    slug: "rethinking-react-server-components"
  },
  {
    date: "22 APR 2024",
    category: "Go",
    title: "Zero-Allocation JSON Parsing in Go",
    desc: "Pushing the limits of memory efficiency for high-throughput distributed systems.",
    readTime: "15 min read",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQqC2rwWxeYbaT0Kl4WzI9rilvJCjfesmGDln8TQhYjjvHu40Rte7x4YXV_LefAzm04si1ayWIks-dq8dy90hY_Mg_X1FrWYxZG-kDAyLtlhFK6MLjcYw4g52Ra3WEjWHPA2uwS7uhpBNz9wFfelKyH6CN6vZyY7WKXLyiTFzYJWv3X6aza_AoWNbQa6x6Zl4pDE5aEbFWWm4Kt41QqQfrYjH2UfHvTNKg3iDekGQOkFqv4MtXxaYZwGGopmRGnR7b3B6lp77cJBw7",
    slug: "zero-allocation-json-parsing-go"
  },
  {
    date: "15 APR 2024",
    category: "TypeScript",
    title: "Mastering Advanced Template Literal Types",
    desc: "Transforming complex strings into robust type definitions for end-to-end type safety.",
    readTime: "6 min read",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDDK1ykAdGlx-d_pMGQ3fmwsEY5WfEUrhouqfqf2E5sZ4eAtB9RlE_Xe2UVFA7dyf8z2egAXXE0--K-FSp-eFl-R-wSem1sZ452-9wPNn9lpcpTvQjqrz6e9jePRoG24vdnnpFoKY-83T8_PHVGWrbp5xuOr5x4RxRv_hGN4yMtHRtuyU6hIzRrA7-JK6LvWEDGgN5pUO6GGmmJRpBG_1MjHSps3NHJ2W2qzLD042CDAw3dFj5Wqe7_aU1ppoK9CoNq8-5n8duBrbrf",
    slug: "mastering-advanced-template-literal-types"
  },
  {
    date: "10 APR 2024",
    category: "Node.js",
    title: "Next-Gen Build Pipelines with Bun and Turborepo",
    desc: "Shaving minutes off CI times by leveraging rust-based tooling and intelligent caching.",
    readTime: "10 min read",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA2tlKQTOvRtFj54K4snkPoG0yreDIyPbxB1eyQ0HAukjaPAjwr11rk30nuG_7sFMKlWY1Or86RmUQTPO7JboemIAWyfO61nS76VU9gUKnw5N9x5p7_UiPFZX8yaqh9PdkOh0tz0RRTvArYM4kPZJN0LeKh-fAkPwHy62xJgJ7ONWgvhLfdNQSaBJw3IwW8kVd4gqlUPuJsh6jWne5o9-ArA2Jxt3KuweaGSrUNNp0OR_SU_s9WR2VrkKbMf_UDAqS8VFh4YpiGbSVC",
    slug: "next-gen-build-pipelines-bun-turborepo"
  }
];

export default function CategoryListing() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("Latest");
  const [articles, setArticles] = useState<Article[]>(defaultArticles);
  const [categoriesList, setCategoriesList] = useState<string[]>(["All", "TypeScript", "React", "Node", "Go"]);
  const [loading, setLoading] = useState(true);

  // Load articles from Sanity CMS
  useEffect(() => {
    setLoading(true);
    client
      .fetch(allPostsQuery)
      .then((data) => {
        if (data && data.length > 0) {
          // Format Sanity Post items
          const formatted: Article[] = data.map((post: any) => ({
            date: new Date(post.publishedAt)
              .toLocaleDateString("en-US", { day: "2-digit", month: "short", year: "numeric" })
              .toUpperCase(),
            category: post.categories?.[0]?.title || "General",
            title: post.title,
            desc: post.excerpt,
            readTime: `${post.readTime} min read`,
            image: post.mainImage 
              ? urlForImage(post.mainImage).url() 
              : "https://lh3.googleusercontent.com/aida-public/AB6AXuDDK1ykAdGlx-d_pMGQ3fmwsEY5WfEUrhouqfqf2E5sZ4eAtB9RlE_Xe2UVFA7dyf8z2egAXXE0--K-FSp-eFl-R-wSem1sZ452-9wPNn9lpcpTvQjqrz6e9jePRoG24vdnnpFoKY-83T8_PHVGWrbp5xuOr5x4RxRv_hGN4yMtHRtuyU6hIzRrA7-JK6LvWEDGgN5pUO6GGmmJRpBG_1MjHSps3NHJ2W2qzLD042CDAw3dFj5Wqe7_aU1ppoK9CoNq8-5n8duBrbrf",
            slug: post.slug
          }));
          setArticles(formatted);

          // Dynamically extract unique categories loaded from CMS
          const loadedCats = new Set<string>();
          data.forEach((post: any) => {
            if (post.categories) {
              post.categories.forEach((c: any) => loadedCats.add(c.title));
            }
          });
          if (loadedCats.size > 0) {
            setCategoriesList(["All", ...Array.from(loadedCats)]);
          }
        }
      })
      .catch((err) => console.error("Error fetching Sanity articles:", err))
      .finally(() => setLoading(false));
  }, []);

  const filteredArticles = articles.filter((art) => {
    if (activeFilter === "All") return true;
    return art.category.toLowerCase().includes(activeFilter.toLowerCase());
  });

  return (
    <main className="pt-20">
      {/* Page Header Section */}
      <section className="border-b border-outline-variant relative overflow-hidden">
        <div className="absolute inset-0 grid-overlay opacity-20 pointer-events-none"></div>
        <div className="max-w-[1440px] mx-auto px-6 md:px-16 py-12 md:py-20 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <div className="flex items-center gap-4">
                <span className="font-label-mono text-xs text-primary-fixed-dim px-3 py-1 border border-primary-fixed-dim">
                  CATEGORY
                </span>
                <span className="font-label-mono text-xs text-on-surface-variant">/ ROOT / DEV</span>
              </div>
              <h1 className="font-display-xl text-[36px] md:text-[56px] uppercase leading-none tracking-tighter text-on-surface">
                Development
              </h1>
              <p className="font-body-lg text-base text-on-surface-variant leading-relaxed">
                Insights into the modern stack. Exploring architecture, performance, and the developer experience in a fast-moving ecosystem.
              </p>
            </div>
            <div className="flex flex-col items-start md:items-end">
              <div className="font-display-xl text-4xl md:text-[56px] font-bold text-outline-variant leading-none">
                {filteredArticles.length}
              </div>
              <div className="font-label-mono text-xs uppercase tracking-widest text-on-surface-variant mt-2">
                Articles Displayed
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Sort Bar */}
      <section className="sticky top-20 z-40 bg-surface/90 backdrop-blur-md border-b border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-6 md:px-16 py-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          {/* Tags Filter */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-label-mono text-xs text-on-surface-variant mr-2">FILTER:</span>
            {categoriesList.map((tag) => {
              const isActive = activeFilter === tag;
              return (
                <button
                  key={tag}
                  onClick={() => setActiveFilter(tag)}
                  className={`font-label-mono text-xs px-3 py-1 border transition-all cursor-pointer ${
                    isActive
                      ? "border-primary-fixed-dim bg-primary-fixed-dim text-black font-bold"
                      : "border-outline-variant text-on-surface-variant hover:border-primary-fixed-dim hover:text-primary-fixed-dim"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
          {/* Sort Dropdown */}
          <div className="flex items-center gap-4 w-full md:w-auto">
            <span className="font-label-mono text-xs text-on-surface-variant">SORT BY:</span>
            <div className="relative group">
              <button
                onClick={() => setSortOrder(sortOrder === "Latest" ? "Oldest" : "Latest")}
                className="flex items-center gap-2 font-label-mono text-xs px-3 py-1 border border-outline-variant hover:border-primary-fixed-dim transition-all bg-surface-container-low cursor-pointer"
              >
                {sortOrder}
                <span className="material-symbols-outlined text-[16px]">expand_more</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Article Grid */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-16 py-10 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {filteredArticles.map((art) => (
            <article
              key={art.title}
              className="group border border-outline-variant bg-surface-container-low hover:bg-surface-container transition-all flex flex-col"
            >
              <div className="relative aspect-[16/9] overflow-hidden border-b border-outline-variant">
                <img
                  alt={art.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src={art.image}
                />
                <div className="absolute top-4 left-4 font-label-mono text-xs bg-background/80 backdrop-blur-sm px-2 py-1 border border-outline-variant text-on-background">
                  {art.date}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow space-y-3 text-left">
                <div className="flex gap-2">
                  <span className="font-label-mono text-[11px] uppercase text-primary-fixed-dim border border-primary-fixed-dim/30 px-2 py-0.5">
                    {art.category}
                  </span>
                </div>
                <Link
                  href={`/articles/${art.slug}`}
                  className="font-headline-md text-lg md:text-xl leading-tight group-hover:text-primary-fixed-dim transition-colors block text-on-surface"
                >
                  {art.title}
                </Link>
                <p className="font-body-md text-xs text-on-surface-variant line-clamp-3 leading-relaxed">
                  {art.desc}
                </p>
                <div className="pt-4 mt-auto border-t border-outline-variant flex justify-between items-center">
                  <span className="font-label-mono text-xs text-on-surface-variant italic">{art.readTime}</span>
                  <Link
                    href={`/articles/${art.slug}`}
                    className="font-label-mono text-xs flex items-center gap-2 group-hover:text-primary-fixed-dim transition-colors uppercase font-bold text-primary-fixed-dim"
                  >
                    Read More <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}

          {/* Contribute Card */}
          <article className="group border border-outline-variant bg-surface-container-low hover:bg-surface-container transition-all flex flex-col border-dashed border-2 opacity-80 hover:opacity-100 items-center justify-center p-8 text-center space-y-3">
            <span className="material-symbols-outlined text-4xl text-outline-variant">newspaper</span>
            <h3 className="font-headline-md text-xl text-on-surface">Submit Your Insight</h3>
            <p className="font-body-md text-xs text-on-surface-variant leading-relaxed">
              Have a technical deep-dive you want to share with the community? We're looking for contributors.
            </p>
            <Link
              href="/newsletter"
              className="bg-primary-fixed-dim text-black font-bold px-6 py-2.5 font-label-mono text-xs hover-lift border border-primary-fixed-dim cursor-pointer block"
            >
              CONTRIBUTE
            </Link>
          </article>
        </div>
      </section>

      {/* Pagination */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-16 py-10 border-t border-outline-variant">
        <div className="flex items-center justify-center gap-4">
          <button className="p-2 border border-outline-variant hover:border-primary-fixed-dim hover:text-primary-fixed-dim disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer">
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
          <div className="flex items-center">
            <button className="w-10 h-10 flex items-center justify-center font-label-mono text-xs border border-primary-fixed-dim bg-primary-fixed-dim text-black font-bold">
              1
            </button>
            <button className="w-10 h-10 flex items-center justify-center font-label-mono text-xs border border-l-0 border-outline-variant hover:bg-surface-container hover:text-primary-fixed-dim transition-all text-on-surface-variant">
              2
            </button>
            <button className="w-10 h-10 flex items-center justify-center font-label-mono text-xs border border-l-0 border-outline-variant hover:bg-surface-container hover:text-primary-fixed-dim transition-all text-on-surface-variant">
              3
            </button>
            <span className="w-10 h-10 flex items-center justify-center font-label-mono text-xs border border-l-0 border-outline-variant text-on-surface-variant">
              ...
            </span>
            <button className="w-10 h-10 flex items-center justify-center font-label-mono text-xs border border-l-0 border-outline-variant hover:bg-surface-container hover:text-primary-fixed-dim transition-all text-on-surface-variant">
              8
            </button>
          </div>
          <button className="p-2 border border-outline-variant hover:border-primary-fixed-dim hover:text-primary-fixed-dim transition-all cursor-pointer">
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>
      </section>
    </main>
  );
}


