"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { client } from "@/sanity/lib/client";
import { allPostsQuery } from "@/sanity/lib/queries";
import { urlForImage } from "@/sanity/lib/image";

export default function Homepage() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [featuredPost, setFeaturedPost] = useState<any>(null);
  const [latestPosts, setLatestPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  // Fetch dynamic CMS data on mount
  useEffect(() => {
    client
      .fetch(allPostsQuery)
      .then((data) => {
        if (data && data.length > 0) {
          const featured = data.find((post: any) => post.featured) || data[0];
          setFeaturedPost(featured);

          const latest = data.filter((post: any) => post.slug !== featured.slug).slice(0, 3);
          const displayLatest = latest.length > 0 ? latest : data.slice(0, 3);
          setLatestPosts(displayLatest);
        }
      })
      .catch((err) => console.error("Error loading homepage dispatches:", err))
      .finally(() => setLoading(false));
  }, []);

  const trendingTopics = ["AI", "Web Dev", "DevOps", "Open Source", "Rust", "Design Systems"];

  // Default mockups for featured section
  const featuredTitle = featuredPost ? featuredPost.title : "The Rise of Rust in System Programming";
  const featuredExcerpt = featuredPost ? featuredPost.excerpt : "Memory safety without a garbage collector. We explore how Rust is fundamentally changing how we think about infrastructure and why big tech is migrating.";
  const featuredSlug = featuredPost ? featuredPost.slug : "mastering-advanced-template-literal-types";
  const featuredImage = featuredPost && featuredPost.mainImage 
    ? urlForImage(featuredPost.mainImage).url() 
    : "https://lh3.googleusercontent.com/aida-public/AB6AXuBursUxn3GK8rhqWiXvkDBNcre6480gzx27305v3RyfIfvCNHEGhALM6E5oyJRRvmW1W9A_4vOwOV7QyXtaFPAiq-YX4dwR5nWhObu5I5PxF30FYFMseohGRpYCmGAcv5jNXNMCS7QWrB81IKwICKPSM_C5vLsiUc9DMoV8e6U6CFwMvwhcpMu06mGgs-IWGzJ34gdw8FWfCoyhSaNw8gca4L2D7UMKmp8ojSkxeY7ZfqWBCzvgzPw4i5f5rh-LNIkVXNcjKaGwu5PD";
  const featuredDate = featuredPost 
    ? new Date(featuredPost.publishedAt).toLocaleDateString("en-US", { month: "long", year: "numeric" })
    : "March 2024";

  // Default mockups for latest section
  const defaultLatestArticles = [
    {
      category: "AI / LLM",
      title: "Beyond the Prompt: Training Local Models",
      description: "A technical deep dive into running 70B parameter models on consumer hardware using quantized weights and optimized kernels.",
      readTime: "8 min read",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDjETRcMKkL4Z7f_iWx1AQR4PGDHOEa-jI5hQH8dDiGliKKHRxMKMzX439PHpjJhPpBtJTIgtwiCzmZDCpnfZChZk2KrMfxbJ5EmMFL7wELGyJd6NOfSdbl5LLiPhbceRC7mTsrp8XyIQOwXAcnHKk7tNZlTzc4doZCxJxlBJ2UjEQeddcqgWnIQZuYgYFO30mcUKlE2oClBWU4oVSCjXw4aIziypH-aW0ROT7-XEfNY3xjkVzY_wts7C7z3ded93PEWrJD8mDSF35I",
      slug: "mastering-advanced-template-literal-types"
    },
    {
      category: "Web Dev",
      title: "The Hydration Dilemma in Modern Frameworks",
      description: "Why standard hydration is a bottleneck for performance and how Resumability is changing the game for server-side rendering.",
      readTime: "12 min read",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAO79QIYA-P4vo1hUPV5mKWA_KT7LGaWE4hE89_b9-ejqJRZyippP6mM5IiaYv7D5SmDiQ9RJOJQ_wZxCwY8AWmMmdixW_iyPbLrhOUotLWGYf0a1-LLRKF7us1s3KacJVvYEgiIfeuVNYPmLejMgxybu4T4Kj-wpNpaK5O5Kx21aFzTWuqufc8PHh6Ehxocv50w8R005rgRhHe6E_WJoj_iyffqGh8KDt0uyl5k9stOBXzVeQRwR2GsFvvudEyhhhD5ojWCLcDq8zZ",
      slug: "mastering-advanced-template-literal-types"
    },
    {
      category: "DevOps",
      title: "Kubernetes vs. Bare Metal in 2024",
      description: "Is the abstraction layer still worth the cost? We analyze the performance overhead of container orchestration in large scale deployments.",
      readTime: "15 min read",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCLxyL8b8rYnvXclV-vJOLNS6-_LJ_Asu0ZrthcExAJc2nXmNNoEoEihfIMFOWM8-_Vm2LI0HmuMIDUQuZB-RmCZGm77oVdXnz54RX7BjvLP8fdvlEvH0PFRPjY-COjMzbC8EWhlafIJ-eTIEue09cw73vDL_iHaA8vXdV493XIlKV4Sp6lRy6_HVAuJwG3UAJi1RvZJcETNS0uaZGCjelcWIoT7bDn5kouHdn0r365djsrLdAtJCc1UCaUAFQSu8gQdYV4Zb8a8teU",
      slug: "mastering-advanced-template-literal-types"
    }
  ];

  const displayLatest = latestPosts.length > 0 
    ? latestPosts.map((post: any) => ({
        category: post.categories?.[0]?.title || "General",
        title: post.title,
        description: post.excerpt,
        readTime: `${post.readTime} min read`,
        image: post.mainImage ? urlForImage(post.mainImage).url() : "https://lh3.googleusercontent.com/aida-public/AB6AXuDjETRcMKkL4Z7f_iWx1AQR4PGDHOEa-jI5hQH8dDiGliKKHRxMKMzX439PHpjJhPpBtJTIgtwiCzmZDCpnfZChZk2KrMfxbJ5EmMFL7wELGyJd6NOfSdbl5LLiPhbceRC7mTsrp8XyIQOwXAcnHKk7tNZlTzc4doZCxJxlBJ2UjEQeddcqgWnIQZuYgYFO30mcUKlE2oClBWU4oVSCjXw4aIziypH-aW0ROT7-XEfNY3xjkVzY_wts7C7z3ded93PEWrJD8mDSF35I",
        slug: post.slug
      }))
    : defaultLatestArticles;

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex flex-col items-center justify-center border-b border-outline-variant grid-overlay px-6 md:px-16 py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background pointer-events-none z-10"></div>
        
        {/* Floating Ambient Blur Blobs */}
        <div className="absolute top-1/6 left-1/4 w-80 h-80 rounded-full bg-primary-container/15 blur-[100px] pointer-events-none z-0 animate-ambient-float"></div>
        <div className="absolute bottom-1/6 right-1/4 w-96 h-96 rounded-full bg-secondary-container/15 blur-[120px] pointer-events-none z-0 animate-ambient-float" style={{ animationDelay: "-7s" }}></div>

        <div className="relative z-20 text-center max-w-4xl">
          <div className="inline-block border border-primary-fixed-dim px-4 py-1 mb-6">
            <span className="font-label-mono text-xs md:text-sm text-primary-fixed-dim uppercase tracking-widest">
              System Update 2024.04
            </span>
          </div>
          <h1 className="font-headline-lg text-[36px] md:text-[56px] text-on-surface normal-case font-bold mb-6 leading-tight tracking-tight">
            Where Code <span className="text-primary-fixed-dim">Meets Culture</span>
          </h1>
          <p className="font-body-lg text-base md:text-lg text-on-surface-variant mb-8 max-w-2xl mx-auto leading-relaxed">
            Deep dives into the technical architecture of the modern web, the philosophy of systems programming, and the cultural impact of high-stakes engineering.
          </p>
          <div className="relative inline-block neo-button-container group cursor-pointer">
            <div className="neo-button-shadow absolute inset-0 bg-secondary-container translate-x-1 translate-y-1"></div>
            <Link href="/articles" className="neo-button-main relative block bg-primary-fixed-dim text-on-primary px-8 py-4 font-bold uppercase tracking-tighter border border-on-primary transform transition-transform group-active:translate-x-0 group-active:translate-y-0 text-sm">
              Explore Articles
            </Link>
          </div>
        </div>
        {/* Decorative Elements */}
        <div className="absolute top-1/4 left-10 hidden lg:block opacity-20">
          <span className="font-label-mono text-xs text-outline">01 // INIT_SEQUENCE</span>
        </div>
        <div className="absolute bottom-1/4 right-10 hidden lg:block opacity-20">
          <span className="font-label-mono text-xs text-outline">02 // ARCH_STRUCTURE</span>
        </div>
      </section>

      {/* Trending Topics */}
      <section className="py-6 border-b border-outline-variant bg-surface-container-lowest">
        <div className="max-w-[1440px] mx-auto px-6 md:px-16 flex items-center gap-8 overflow-x-auto no-scrollbar">
          <span className="font-label-mono text-sm text-primary-fixed-dim shrink-0 uppercase">Trending:</span>
          <div className="flex gap-4">
            {trendingTopics.map((topic) => (
              <Link
                key={topic}
                href={`/search?q=${encodeURIComponent(topic)}`}
                className="px-4 py-1.5 border border-outline-variant font-label-mono text-xs hover:border-primary-fixed-dim hover:text-primary-fixed-dim transition-all whitespace-nowrap"
              >
                {topic}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="max-w-[1440px] mx-auto my-16 px-6 md:px-16">
        <div className="group relative grid grid-cols-12 gap-0 border border-outline-variant overflow-hidden h-auto lg:h-[380px]">
          <div className="col-span-12 lg:col-span-7 relative overflow-hidden aspect-video lg:aspect-auto lg:h-full bg-surface-container-low">
            <img
              className="w-full h-full object-cover transition-all duration-700 scale-105 group-hover:scale-100"
              alt={featuredTitle}
              src={featuredImage}
            />
          </div>
          <div className="col-span-12 lg:col-span-5 p-5 md:p-8 flex flex-col justify-center bg-surface-container text-left h-full">
            <div className="mb-2.5 md:mb-4 flex items-center gap-4">
              <span className="font-label-mono text-xs text-primary-fixed-dim uppercase">Featured Article</span>
              <span className="w-12 h-[1px] bg-outline-variant"></span>
              <span className="font-label-mono text-xs text-on-surface-variant">{featuredDate}</span>
            </div>
            <h2 className="font-headline-lg text-xl md:text-3xl text-on-surface mb-2 md:mb-4 normal-case tracking-tight leading-snug">
              {featuredTitle}
            </h2>
            <p className="font-body-md text-sm text-on-surface-variant/90 mb-4 md:mb-6 leading-relaxed font-serif-medium">
              {featuredExcerpt}
            </p>
            <div className="mt-auto">
              <Link
                href={`/articles/${featuredSlug}`}
                className="inline-flex items-center gap-4 group/link font-label-mono text-xs text-primary-fixed-dim uppercase tracking-tighter hover:text-on-surface transition-colors"
              >
                Read Full Article
                <span className="material-symbols-outlined group-hover/link:translate-x-2 transition-transform text-sm">
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Articles Grid */}
      <section className="max-w-[1440px] mx-auto mb-16 px-6 md:px-16">
        <div className="flex items-end justify-between mb-10 text-left">
          <div>
            <h3 className="font-label-mono text-xs text-primary-fixed-dim uppercase mb-2 tracking-widest">Latest Posts</h3>
            <h2 className="font-headline-md text-xl md:text-2xl text-on-surface normal-case tracking-tight">Recent Dispatches</h2>
          </div>
          <Link
            href="/articles"
            className="hidden md:block font-label-mono text-xs text-on-surface-variant hover:text-primary-fixed-dim transition-colors link-underline-grow"
          >
            View Archive [{displayLatest.length}]
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {displayLatest.map((art) => (
            <div key={art.title} className="flex flex-col border border-outline-variant group">
              <div className="aspect-video relative overflow-hidden">
                <img
                  className="w-full h-full object-cover transition-all duration-500"
                  alt={art.title}
                  src={art.image}
                />
                <div className="absolute top-4 left-4 bg-surface px-3 py-1 border border-outline-variant">
                  <span className="font-label-mono text-xs uppercase">{art.category}</span>
                </div>
              </div>
              <div className="p-6 border-t border-outline-variant bg-surface-container-low flex-grow text-left">
                <Link
                  href={`/articles/${art.slug}`}
                  className="font-sans font-bold text-base md:text-lg text-on-surface mb-3 normal-case block group-hover:text-primary-fixed-dim transition-colors leading-snug"
                >
                  {art.title}
                </Link>
                <p className="font-body-md text-xs text-on-surface-variant line-clamp-3 leading-relaxed font-serif-medium">
                  {art.description}
                </p>
              </div>
              <div className="p-6 pt-0 bg-surface-container-low text-left">
                <div className="h-[1px] w-full bg-outline-variant mb-4"></div>
                <div className="flex justify-between items-center">
                  <span className="font-label-mono text-xs text-on-tertiary-fixed-variant">{art.readTime}</span>
                  <span className="material-symbols-outlined text-primary-fixed-dim opacity-0 group-hover:opacity-100 transition-opacity text-sm">
                    north_east
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-surface-container-high py-24 border-y border-outline-variant relative overflow-hidden">
        <div className="absolute inset-0 grid-overlay opacity-5 pointer-events-none"></div>
        <div className="max-w-[1440px] mx-auto px-6 md:px-16 relative z-10">
          <div className="grid grid-cols-12 gap-gutter items-center">
            <div className="col-span-12 lg:col-span-6 text-left">
              <h2 className="font-headline-lg text-2xl md:text-[40px] text-on-surface normal-case mb-6 tracking-tight leading-tight">
                Join the <span className="text-primary-fixed-dim font-bold">Technical Inner Circle</span>
              </h2>
              <p className="font-sans text-base md:text-lg text-on-surface-variant mb-0 lg:max-w-md leading-relaxed font-serif-medium">
                No fluff, no marketing speak. Just pure engineering insights delivered to your terminal—err, inbox—every Tuesday.
              </p>
            </div>
            <div className="col-span-12 lg:col-span-6">
              {subscribed ? (
                <div className="bg-surface border border-primary-fixed-dim p-8 text-center">
                  <span className="font-headline-md text-xl text-primary-fixed-dim block uppercase mb-2">SUCCESSFULLY ENLISTED</span>
                  <p className="font-label-mono text-xs text-on-surface-variant">Check your inbox to verify credentials.</p>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col md:flex-row gap-0 group">
                  <input
                    className="bg-surface border border-outline-variant px-8 py-5 flex-grow font-code-block text-on-surface focus:ring-1 focus:ring-primary-fixed-dim focus:border-primary-fixed-dim outline-none transition-all text-sm"
                    placeholder="dev@null.sh"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <button
                    type="submit"
                    className="bg-primary-fixed-dim text-on-primary px-10 py-5 font-bold uppercase tracking-tighter border border-primary-fixed-dim hover:bg-secondary-container hover:border-secondary-container transition-colors shrink-0 cursor-pointer text-sm"
                  >
                    Subscribe
                  </button>
                </form>
              )}
              <p className="mt-4 font-label-mono text-xs text-on-tertiary-fixed-variant uppercase text-left">
                Privacy protocol active. No tracking, just content.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}


