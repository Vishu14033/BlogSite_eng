"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import PortableTextContent from "@/components/PortableTextContent";
import { client } from "@/sanity/lib/client";
import { postBySlugQuery, relatedPostsQuery } from "@/sanity/lib/queries";
import { urlForImage } from "@/sanity/lib/image";

// Default fallback articles when CMS is not yet populated
const defaultRelatedArticles = [
  {
    category: "Performance",
    title: "Optimizing React Rendering for 100k+ DOM Elements",
    desc: "Learn the intricate patterns behind virtualization and memoization used in modern data-heavy dashboards.",
    readTime: "12 MIN READ",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBd1dGWGQ30dCHpO4Oy28Mn-M-tHBKLMdM2PDqm74d8X-8BT-6Tt4MOWUcajVxwhrnhJUKz5881zZXaNtVWgJi6XOt8EAhGl2NIHfuyY6P3JrL4x11ZI_FM-vmmSGeETKkG6b1A2ZB7YcAD0_8cTQcMzf9fKOoIeReu7wvbKexUlVSr3grSWkvzFyGJvcJALrbX61xrqq1Q7dW8YsFe_CuJa-i3SfP96r4BrycLTC3lxWIH3Xrnz7mhAU1uPMaI23ZOKKLsDcpiS8tD"
  },
  {
    category: "Backend",
    title: "Rust vs Go: The Distributed Systems Showdown",
    desc: "An objective comparison of memory safety, concurrency models, and runtime overhead in high-scale backends.",
    readTime: "15 MIN READ",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBrQpAbcBC1PpVkebBjylKOC7Rtwx9PEd-OVZNb4lMnSi4SYpl8mLCTYTDh5P2evtaKYDQuH89Lbzeo8Nb32cOTuJbLOb0ug0svkGP1jOgd89APYxEBZMFL5GS8m--rOclgzw4n8tpMXrQGxv4b6cp3y0C1qGYP1aDfugmd1GIwd0QJEui6uIZXSsW-tzK4Jmd0Zd7tF6P3Is9-hcaVlyLlM2EgZ755aWPuolLjPk3MpZIKhRezqwe6Ggb61cQBRYXvWqrziG_d9wyD"
  },
  {
    category: "Infrastructure",
    title: "Serverless is Dead: Long Live the Edge",
    desc: "Why the future of computing is moving closer to the user, and how to architect for zero-latency globals.",
    readTime: "9 MIN READ",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCTfNw5tPu19WaIC7ohUba2TZRXcXx5vBePGfPWGccLalFnKcJpMlqkXYGy3NwB7okbdsZj4exGgoGguUCo6dBFOhB6LDDJLLrhC9WL_DwRLI87sBQB0xI36vmW0j5lSRBaQz0ZLXoy0PCxC33Q43FWKYoFkQzRfomtp4YURZyvnXdbzj8SugQmdUWregw6NubvUctRhHxrIMCus7gNwnmiVMvJefvKr0Cc3vVWuz0AiLpxmN-QYoP8_q6wlP4GAn9ucuquR6KFUX9J"
  }
];

const defaultTocItems = [
  { id: "introduction", num: "01.", label: "Introduction" },
  { id: "syntax", num: "02.", label: "Syntax Fundamentals" },
  { id: "mapping", num: "03.", label: "Recursive Mapping" },
  { id: "realworld", num: "04.", label: "Real-world Patterns" },
  { id: "performance", num: "05.", label: "Performance Impact" },
  { id: "conclusion", num: "06.", label: "Conclusion" }
];

export default function ArticlePost() {
  const params = useParams();
  const slug = params?.slug as string;

  const [post, setPost] = useState<any>(null);
  const [relatedArticles, setRelatedArticles] = useState<any[]>(defaultRelatedArticles);
  const [tocItems, setTocItems] = useState<any[]>(defaultTocItems);
  const [activeHeading, setActiveHeading] = useState("introduction");
  const [loading, setLoading] = useState(true);

  // Fetch Sanity dynamic data
  useEffect(() => {
    if (!slug) return;
    
    setLoading(true);
    client
      .fetch(postBySlugQuery, { slug })
      .then((data) => {
        if (data) {
          setPost(data);
          
          // Fetch dynamic related articles excluding the current post
          client
            .fetch(relatedPostsQuery, { slug })
            .then((related) => {
              if (related && related.length > 0) {
                setRelatedArticles(related);
              }
            })
            .catch((err) => console.error("Error fetching related articles:", err));
        }
      })
      .catch((err) => console.error("Error fetching Sanity post:", err))
      .finally(() => setLoading(false));
  }, [slug]);

  // Dynamically extract Table of Contents headings from Portable Text
  useEffect(() => {
    if (post?.body) {
      const headings = post.body
        .filter((block: any) => block._type === "block" && (block.style === "h2" || block.style === "h3"))
        .map((block: any, idx: number) => {
          const text = block.children?.[0]?.text || "";
          const id = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
          return {
            id,
            num: `0${idx + 1}.`,
            label: text.length > 25 ? text.substring(0, 25) + "..." : text
          };
        });
      if (headings.length > 0) {
        setTocItems(headings);
        if (headings[0]) {
          setActiveHeading(headings[0].id);
        }
      } else {
        setTocItems(defaultTocItems);
      }
    } else {
      setTocItems(defaultTocItems);
    }
  }, [post]);

  // Scroll spy active heading tracking
  useEffect(() => {
    const handleScroll = () => {
      const headings = tocItems.map((item) => item.id);
      let current = headings[0] || "introduction";

      for (const h of headings) {
        const el = document.getElementById(h);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) {
            current = h;
          }
        }
      }
      setActiveHeading(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [tocItems]);

  const isMockup = !post && slug === "mastering-advanced-template-literal-types";

  if (loading && !isMockup) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center font-label-mono text-sm text-primary-fixed-dim">
        LOADING TECHNICAL ARCHITECTURE DISPATCH...
      </div>
    );
  }

  // Graceful Mockup Render if CMS contains no data
  if (!post && !isMockup) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center border-b border-outline-variant mt-20">
        <span className="material-symbols-outlined text-4xl text-primary-fixed-dim mb-4">terminal</span>
        <h1 className="font-headline-md text-2xl uppercase tracking-tighter mb-4 text-on-surface">Article Not Found</h1>
        <p className="font-body-md text-on-surface-variant max-w-md mb-8">
          This dynamic dispatch is not yet published in Sanity CMS. Head over to the studio admin to create and publish it.
        </p>
        <Link
          href="/studio"
          className="font-label-mono text-xs px-6 py-3 border border-primary-fixed-dim text-primary-fixed-dim hover:bg-primary-fixed-dim hover:text-black transition-all"
        >
          GO TO STUDIO ADMIN
        </Link>
      </div>
    );
  }

  // Dynamic values
  const title = post ? post.title : "Mastering Advanced Template Literal Types";
  const authorName = post ? post.author.name : "Alex Rivers";
  const authorRole = post ? post.author.role : "Lead Engineer @ Systemic";
  const authorBio = post ? post.author.bio : "Alex is the Lead Engineer at Systemic, where he builds high-performance distributed systems. He is a frequent contributor to the TypeScript core and speaks at international conferences.";
  const authorImage = post && post.author.image 
    ? urlForImage(post.author.image).url() 
    : "https://lh3.googleusercontent.com/aida-public/AB6AXuCqEGRjy6tEJHTCgs92rbJRcYphM2OMBncYOG-8fhUjWtl_AnUOXB8Uunv9aFbP1MoWac9ScONdxA331W4zGIBpP50rgqgEz6AJ8z1OM24t_R1VsAX4slCq0LlDUjOBrG2K9E1aZeIcfMctYgIZQJHr66g3CkPSTt1q70ouAMUZVk9WSNjVt85F3VEuS8FmT9DjUVbLcGOHRUrrwrrIGSAyeAaIC2qdk2hC01PxW_vW-s8fXdwv3qgSospd2BCWcgPekLqqKfj9jkkK";
  const authorTwitter = post ? post.author.twitter : "@systemic";
  const publishedDate = post 
    ? new Date(post.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    : "Oct 24, 2024";
  const readTimeVal = post ? `${post.readTime} min read` : "8 min read";
  const categoryLabel = post && post.categories?.[0] ? post.categories[0].title : "TypeScript";
  
  const headerImageUrl = post && post.mainImage 
    ? urlForImage(post.mainImage).url() 
    : "https://lh3.googleusercontent.com/aida-public/AB6AXuBX1WvSAGe5JyUFIhFoAjjjw68qDNsUiiqanMfLBNH6v-U-euWGriHQBCrDk7GU9FXOOniddc3D-HiyoVbrRP_7ApVJ86mM3ERDc66Rq4IjgA22IiUn4DRwT8gmkiWkEgowcDofjlpFqMz9efZqwglBk5tifJ2HHfj5I1RXgLvtwQRCBvy4YriguLvCntvUH-Z7wtuTx6MrtapPqy4fI55dJg3cKTLR1atxWdI_2uJ99_cdYYeLQJqXX8ggKMhhAasHSmEUp18XA6uN";

  return (
    <main className="mt-20">
      {/* Hero Section */}
      <header className="relative h-[420px] min-h-[320px] flex items-end overflow-hidden border-b border-outline-variant">
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover grayscale opacity-40"
            alt="Servers backdrop neon design art"
            src={headerImageUrl}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-6 md:px-16 pb-10">
          {/* Breadcrumbs */}
          <nav className="mb-6 flex gap-2 font-label-mono text-sm text-on-surface-variant">
            <Link href="/" className="hover:text-primary-fixed-dim">Home</Link>
            <span>/</span>
            <Link href="/articles" className="hover:text-primary-fixed-dim">{categoryLabel}</Link>
            <span>/</span>
            <span className="text-primary-fixed-dim truncate max-w-[150px] sm:max-w-none">
              {title}
            </span>
          </nav>
          <h1 className="font-display-xl text-2xl sm:text-3xl md:text-[50px] max-w-4xl tracking-tight leading-none text-on-surface mb-6">
            {title}
          </h1>
          {/* Author Meta */}
          <div className="flex flex-wrap items-center gap-6 border-t border-outline-variant pt-6">
            <div className="flex items-center gap-3">
              <img
                className="w-10 h-10 rounded-lg border border-outline-variant object-cover grayscale"
                alt={`Portrait of ${authorName}`}
                src={authorImage}
              />
              <div>
                <p className="font-label-mono text-xs text-on-surface text-left">By {authorName}</p>
                <p className="text-[10px] text-on-surface-variant font-label-mono text-left">{authorRole}</p>
              </div>
            </div>
            <div className="h-6 w-[1px] bg-outline-variant hidden md:block"></div>
            <div className="font-label-mono text-xs text-on-surface-variant">
              {publishedDate} • {readTimeVal}
            </div>
            <div className="ml-auto flex gap-4">
              <button className="w-8 h-8 flex items-center justify-center border border-outline-variant hover:bg-primary-fixed-dim hover:text-black transition-all">
                <span className="material-symbols-outlined text-xs">share</span>
              </button>
              <button className="w-8 h-8 flex items-center justify-center border border-outline-variant hover:bg-primary-fixed-dim hover:text-black transition-all">
                <span className="material-symbols-outlined text-xs">bookmark</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Article Content */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-16 py-12 grid grid-cols-12 gap-gutter relative">
        {/* Sticky Sidebar (TOC) */}
        <aside className="col-span-3 hidden lg:block sticky top-32 self-start">
          <div className="border-l border-outline-variant pl-4 py-2">
            <p className="font-label-mono text-sm text-primary-fixed-dim mb-6 tracking-widest text-left">CONTENTS</p>
            <ul className="space-y-4 font-label-mono text-[13px] text-left">
              {tocItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className={`block transition-all ${
                      activeHeading === item.id
                        ? "toc-active text-primary-fixed-dim font-bold"
                        : "text-on-surface-variant hover:text-primary-fixed-dim"
                    }`}
                  >
                    {item.num} {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Body Text */}
        <article className="col-span-12 lg:col-span-7 prose dark:prose-invert max-w-none text-on-surface text-left">
          {post ? (
            <PortableTextContent value={post.body} />
          ) : (
            // Mockup content block if Sanity database is empty
            <>
              <section id="introduction" className="scroll-mt-32">
                <h2 className="font-headline-md text-2xl md:text-3xl text-primary-fixed-dim mt-0 mb-8 border-b border-outline-variant pb-4 uppercase">
                  01. The Evolution of String Manipulation
                </h2>
                <p className="font-body-lg text-lg text-on-surface-variant mb-8 leading-relaxed">
                  TypeScript 4.1 introduced a feature that fundamentally changed how we handle string types in the ecosystem. Template literal types allow us to build complex, dynamic string definitions that mirror the flexibility of JavaScript's template strings, but at the type level.
                </p>
                <p className="mb-8 leading-relaxed">
                  Consider the case where we need to generate CSS class names based on a component Prop. Historically, we might have used union types, but with{" "}
                  <code className="font-code-block px-2 py-0.5 bg-surface-container-high rounded text-primary-fixed-dim text-sm">
                    Template Literal Types
                  </code>
                  , we can automate the generation of thousands of combinations with just a few lines of code.
                </p>

                {/* Code Block */}
                <div className="mb-12 border border-outline-variant bg-[var(--code-block-bg)] overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-2 border-b border-outline-variant bg-surface-container">
                    <div className="code-header-dot bg-[#FF5F56]"></div>
                    <div className="code-header-dot bg-[#FFBD2E]"></div>
                    <div className="code-header-dot bg-[#27C93F]"></div>
                    <span className="ml-4 font-label-mono text-xs text-on-surface-variant">types.ts</span>
                  </div>
                  <pre className="p-6 font-code-block text-sm overflow-x-auto">
                    <code className="text-secondary">type</code>{" "}
                    <span className="text-primary-fixed-dim">Color</span> = "primary" | "secondary";
                    <br />
                    <code className="text-secondary">type</code>{" "}
                    <span className="text-primary-fixed-dim">Intensity</span> = 100 | 200 | 300 | 400 | 500;
                    <br />
                    <br />
                    <code className="text-on-surface-variant">// The magic happens here</code>
                    <br />
                    <code className="text-secondary">type</code>{" "}
                    <span className="text-primary-fixed-dim">ColorPalette</span> = `{"${Color}-${Intensity}"}`;
                    <br />
                    <br />
                    <code className="text-on-surface-variant">
                      // Result: "primary-100" | "primary-200" | ... | "secondary-500"
                    </code>
                  </pre>
                </div>
              </section>

              <section id="syntax" className="scroll-mt-32">
                <h2 className="font-headline-md text-2xl md:text-3xl text-primary-fixed-dim mt-16 mb-8 border-b border-outline-variant pb-4 uppercase">
                  02. Recursive Mapping with Template Literals
                </h2>
                <p className="mb-8 leading-relaxed">
                  Where this becomes truly powerful is when combined with recursive types. We can parse strings, extract substrings, and transform them into new formats entirely within the compiler.
                </p>
                <blockquote className="border-l-4 border-secondary pl-8 py-4 my-12 bg-surface-container-low italic text-on-surface leading-relaxed">
                  "Template literal types are not just for strings—they are the bridge between the dynamic nature of JavaScript execution and the rigid safety of a static type system."
                </blockquote>
              </section>

              <section id="mapping" className="scroll-mt-32">
                <h2 className="font-headline-md text-2xl md:text-3xl text-primary-fixed-dim mt-16 mb-8 border-b border-outline-variant pb-4 uppercase">
                  03. Visualizing Type Intersections
                </h2>
                <figure className="my-12">
                  <div className="border border-outline-variant p-2">
                    <img
                      className="w-full grayscale hover:grayscale-0 transition-all duration-500 aspect-video object-cover"
                      alt="Type mapping structural art design"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDVInmatms6x_7YNc2hz2ssxfdhg8HfS6JCdmrArMc-uicjnlWY4YlPdSkv84LdXrPFuLseLO0HbgvHz_hiPo3AgOoukKSTvQz4U5XvhDJtY3ucKhki--5dggy-UYUQtEZeJ13p0JKdnotC2oCeZYBxVhzoDEWjprCNsgjLiUCbMXDo8jqLvZPBxBnSwqRSDRyqTstArj2_U6Fam2cdWyY8yQlXPGQXEAJ5aIzH4m6vjA3Vc2LcNN-y6X7JpdC7US2RQyRyz-FSm-zk"
                    />
                  </div>
                  <figcaption className="mt-4 font-label-mono text-xs text-on-surface-variant text-center">
                    Fig 1: Visualizing type intersection mapping in complex systems.
                  </figcaption>
                </figure>
                <p className="mb-8 leading-relaxed">
                  Let's look at a more complex example where we transform{" "}
                  <code className="font-code-block px-2 py-0.5 bg-surface-container-high rounded text-primary-fixed-dim text-sm">
                    snake_case
                  </code>{" "}
                  keys to{" "}
                  <code className="font-code-block px-2 py-0.5 bg-surface-container-high rounded text-primary-fixed-dim text-sm">
                    camelCase
                  </code>
                  . This is a common requirement when interacting with APIs that follow different naming conventions than your frontend codebase.
                </p>

                <div className="mb-12 border border-outline-variant bg-[var(--code-block-bg)] overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-2 border-b border-outline-variant bg-surface-container">
                    <div className="code-header-dot bg-[#FF5F56]"></div>
                    <div className="code-header-dot bg-[#FFBD2E]"></div>
                    <div className="code-header-dot bg-[#27C93F]"></div>
                    <span className="ml-4 font-label-mono text-xs text-on-surface-variant">mapper.ts</span>
                  </div>
                  <pre className="p-6 font-code-block text-sm overflow-x-auto">
                    <code className="text-secondary">type</code>{" "}
                    <span className="text-primary-fixed-dim">SnakeToCamel</span>&lt;S{" "}
                    <code className="text-secondary">extends</code> string&gt; =
                    <br />
                    &nbsp;&nbsp;S <code className="text-secondary">extends</code> `{"${infer T}_${infer U}"}`
                    <br />
                    &nbsp;&nbsp;? `{"${Lowercase<T>}${Capitalize<SnakeToCamel<U>>}"}`
                    <br />
                    &nbsp;&nbsp;: Lowercase&lt;S&gt;;
                  </pre>
                </div>
              </section>

              <section id="realworld" className="scroll-mt-32">
                <h2 className="font-headline-md text-2xl md:text-3xl text-primary-fixed-dim mt-16 mb-8 border-b border-outline-variant pb-4 uppercase">
                  04. Real-world Integration Patterns
                </h2>
                <p className="mb-8 leading-relaxed">
                  In real enterprise codebases, we combine these type mapping abstractions with API utilities, ORM models, and event bus systems to completely automate naming conversions at compile time, eliminating a massive source of subtle runtime bugs.
                </p>
              </section>

              <section id="performance" className="scroll-mt-32">
                <h2 className="font-headline-md text-2xl md:text-3xl text-primary-fixed-dim mt-16 mb-8 border-b border-outline-variant pb-4 uppercase">
                  05. Performance Impact and Deep Type Limits
                </h2>
                <p className="mb-8 leading-relaxed">
                  Recursive type parsing in TypeScript can hit compiler recursion limits (currently around 50 iterations). We'll discuss optimal patterns for tail-call recursion optimization to ensure your complex types don't slow down dev server compile speeds.
                </p>
              </section>

              <section id="conclusion" className="scroll-mt-32">
                <h2 className="font-headline-md text-2xl md:text-3xl text-primary-fixed-dim mt-16 mb-8 border-b border-outline-variant pb-4 uppercase">
                  06. Synthesizing Type Safety
                </h2>
                <p className="mb-8 leading-relaxed">
                  By combining Template Literal Types and Tail Call Optimization, engineers can create bulletproof, automated mappings that ensure system boundaries are perfectly validated without manual maintenance.
                </p>
              </section>
            </>
          )}

          {/* Footer Tag List */}
          <div className="mt-12 pt-6 border-t border-outline-variant">
            <div className="flex flex-wrap gap-3 items-center">
              <span className="font-label-mono text-xs text-on-surface-variant mr-4">TAGS:</span>
              {post && post.categories ? (
                post.categories.map((cat: any) => (
                  <Link
                    key={cat.title}
                    href={`/search?q=${encodeURIComponent(cat.title)}`}
                    className="font-label-mono text-xs px-3 py-1.5 border border-outline-variant hover:border-primary-fixed-dim hover:text-primary-fixed-dim transition-all"
                  >
                    {cat.title.toUpperCase()}
                  </Link>
                ))
              ) : (
                ["TYPESCRIPT", "WEB_DEV", "ADVANCED", "SYSTEM_DESIGN"].map((tag) => (
                  <Link
                    key={tag}
                    href={`/search?q=${encodeURIComponent(tag)}`}
                    className="font-label-mono text-xs px-3 py-1.5 border border-outline-variant hover:border-primary-fixed-dim hover:text-primary-fixed-dim transition-all"
                  >
                    {tag}
                  </Link>
                ))
              )}
            </div>
            <div className="mt-8 flex items-center justify-between p-6 bg-surface-container-low border border-outline-variant">
              <span className="font-headline-md text-base md:text-xl tracking-tight">Share this article</span>
              <div className="flex gap-4">
                <button className="flex items-center gap-2 font-label-mono text-xs px-4 py-2 bg-primary-fixed-dim text-black font-bold hover-lift transition-all cursor-pointer">
                  TWITTER
                </button>
                <button className="flex items-center gap-2 font-label-mono text-xs px-4 py-2 border border-outline-variant hover:bg-surface-container transition-all cursor-pointer">
                  COPY LINK
                </button>
              </div>
            </div>
          </div>
        </article>

        {/* Ad/Promo (Asymmetric Layout element) */}
        <aside className="col-span-2 hidden xl:block">
          <div className="p-4 border border-primary-fixed-dim/20 bg-primary-fixed-dim/5 sticky top-32 text-left">
            <p className="font-label-mono text-[10px] text-primary-fixed-dim mb-3 tracking-[0.2em]">SPONSORED</p>
            <h4 className="font-headline-md text-xs mb-3">The Complete TS Architect Course</h4>
            <p className="text-[11px] text-on-surface-variant mb-4 leading-relaxed">
              Level up from senior to architect with our intensive 12-week program.
            </p>
            <button className="w-full py-2 bg-secondary text-black font-bold text-xs uppercase tracking-widest hover:bg-secondary-container transition-colors cursor-pointer">
              Enroll Now
            </button>
          </div>
        </aside>
      </div>

      {/* Author Bio Card */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-16 mb-12">
        <div className="grid grid-cols-12 border border-outline-variant bg-surface-container-low">
          <div className="col-span-12 md:col-span-4 lg:col-span-3 border-r border-outline-variant flex items-center justify-center p-8">
            <img
              className="w-36 h-36 object-cover rounded-none grayscale border-2 border-outline-variant p-1"
              alt={`Portrait of ${authorName}`}
              src={authorImage}
            />
          </div>
          <div className="col-span-12 md:col-span-8 lg:col-span-9 p-8 flex flex-col justify-center text-left">
            <span className="font-label-mono text-xs text-primary-fixed-dim mb-1">ABOUT THE AUTHOR</span>
            <h3 className="font-headline-md text-xl mb-3">{authorName}</h3>
            <p className="font-body-md text-xs md:text-sm text-on-surface-variant max-w-2xl mb-6 leading-relaxed">
              {authorBio}
            </p>
            <div className="flex gap-6">
              {authorTwitter && (
                <a className="text-on-surface-variant hover:text-primary-fixed-dim transition-colors flex items-center gap-2 font-label-mono text-xs" href={`https://twitter.com/${authorTwitter}`}>
                  TWITTER ({authorTwitter.toUpperCase()})
                </a>
              )}
              <a className="text-on-surface-variant hover:text-primary-fixed-dim transition-colors flex items-center gap-2 font-label-mono text-xs" href="#">
                GITHUB
              </a>
              <a className="text-on-surface-variant hover:text-primary-fixed-dim transition-colors flex items-center gap-2 font-label-mono text-xs" href="#">
                PORTFOLIO
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-16 py-12 border-t border-outline-variant">
        <div className="flex justify-between items-end mb-10 text-left">
          <div>
            <h2 className="font-headline-lg text-xl md:text-2xl tracking-tighter mb-2">Continue Reading</h2>
            <p className="text-on-surface-variant font-body-lg text-xs md:text-sm">Selected technical deep-dives for the expert developer.</p>
          </div>
          <Link href="/articles" className="hidden md:block font-label-mono text-xs px-6 py-3 border border-outline-variant hover:bg-primary-fixed-dim hover:text-black transition-all">
            VIEW ALL ARTICLES
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {relatedArticles.map((art) => {
            const relatedTitle = art.title;
            const relatedCategory = art.categories?.[0] ? art.categories[0].title : art.category || "General";
            const relatedSlug = art.slug || "mastering-advanced-template-literal-types";
            const relatedImg = art.mainImage ? urlForImage(art.mainImage).url() : art.image;
            const relatedDesc = art.excerpt || art.desc;
            const relatedReadTime = art.readTime ? `${art.readTime} min read` : art.readTimeVal || "10 min read";

            return (
              <Link 
                key={relatedTitle} 
                href={`/articles/${relatedSlug}`}
                className="group border border-outline-variant hover:border-primary-fixed-dim transition-all flex flex-col h-full hover:no-underline"
              >
                <div className="aspect-video overflow-hidden border-b border-outline-variant p-2">
                  <img
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                    alt={relatedTitle}
                    src={relatedImg}
                  />
                </div>
                <div className="p-8 flex flex-col flex-grow text-left">
                  <span className="font-label-mono text-[10px] text-primary-fixed-dim mb-4 tracking-widest uppercase">{relatedCategory}</span>
                  <h3 className="font-headline-md text-lg md:text-xl mb-6 group-hover:text-primary-fixed-dim transition-colors">
                    {relatedTitle}
                  </h3>
                  <p className="text-on-surface-variant text-xs md:text-sm mb-8 line-clamp-3 leading-relaxed">
                    {relatedDesc}
                  </p>
                  <div className="mt-auto pt-6 border-t border-outline-variant flex justify-between items-center">
                    <span className="font-label-mono text-[10px] uppercase">{relatedReadTime}</span>
                    <span className="material-symbols-outlined text-primary-fixed-dim group-hover:translate-x-2 transition-transform">
                      arrow_forward
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
