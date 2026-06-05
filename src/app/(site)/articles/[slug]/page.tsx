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

  const excerptVal = post ? post.excerpt : "Learn the intricate patterns behind virtualization and memoization used in modern data-heavy dashboards.";

  return (
    <main className="mt-28 w-full bg-background min-h-screen">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 w-full relative block 2xl:grid 2xl:grid-cols-12 2xl:gap-8">
        {/* Dynamic Floating Table of Contents (2xl Screens Only) */}
        <aside className="col-span-3 hidden 2xl:block sticky top-48 self-start">
          <div className="border-l border-outline-variant/60 pl-4 py-2 text-left">
            <p className="font-label-mono text-xs text-primary-fixed-dim mb-4 tracking-widest">CONTENTS</p>
            <ul className="space-y-3 font-label-mono text-xs">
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

        {/* Main Centered Article Container */}
        <div className="col-span-12 2xl:col-span-9 max-w-[700px] mx-auto w-full flex flex-col">
        {/* Breadcrumbs */}
        <nav className="mb-6 flex gap-2 font-label-mono text-xs text-on-surface-variant text-left">
          <Link href="/" className="hover:text-primary-fixed-dim">Home</Link>
          <span>/</span>
          <Link href="/articles" className="hover:text-primary-fixed-dim">{categoryLabel}</Link>
          <span>/</span>
          <span className="text-on-surface-variant truncate max-w-[150px] sm:max-w-none">
            {title}
          </span>
        </nav>

        {/* Title */}
        <h1 className="font-serif-medium font-bold text-3xl sm:text-4xl md:text-[44px] tracking-tight leading-[1.15] text-on-surface mb-3 text-left">
          {title}
        </h1>

        {/* Excerpt / Subtitle */}
        <p className="font-serif-medium text-lg md:text-[21px] text-on-surface-variant/90 leading-relaxed mb-6 font-normal text-left">
          {excerptVal}
        </p>

        {/* Medium-style Author Meta & Share Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 my-4 border-t border-b border-outline-variant/50">
          <div className="flex items-center gap-4">
            <img
              className="w-11 h-11 rounded-full object-cover border border-outline-variant/60"
              alt={`Portrait of ${authorName}`}
              src={authorImage}
            />
            <div className="flex flex-col text-left">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <span className="font-sans text-sm font-medium text-on-surface hover:underline cursor-pointer">{authorName}</span>
                <span className="text-on-surface-variant text-xs">•</span>
                <button className="text-primary-fixed-dim hover:text-primary text-xs font-semibold hover:underline">Follow</button>
              </div>
              <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-on-surface-variant font-label-mono">
                <span>{readTimeVal}</span>
                <span className="text-[10px]">•</span>
                <span>{publishedDate}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:ml-auto border-t border-outline-variant/30 pt-3 sm:pt-0 sm:border-t-0 justify-between sm:justify-start w-full sm:w-auto">
            <div className="flex sm:hidden items-center gap-4 text-on-surface-variant">
              <button className="flex items-center gap-1.5 text-sm font-medium hover:text-on-surface transition-colors cursor-pointer">
                <span className="material-symbols-outlined text-lg">thumb_up</span>
                <span className="font-sans text-xs">1.2k</span>
              </button>
              <button className="flex items-center gap-1.5 text-sm font-medium hover:text-on-surface transition-colors cursor-pointer">
                <span className="material-symbols-outlined text-lg">chat_bubble</span>
                <span className="font-sans text-xs">42</span>
              </button>
            </div>
            <div className="flex items-center gap-2 ml-auto sm:ml-0">
              <button className="p-2 text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer" title="Share">
                <span className="material-symbols-outlined text-lg">share</span>
              </button>
              <button className="p-2 text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer" title="Bookmark">
                <span className="material-symbols-outlined text-lg">bookmark</span>
              </button>
            </div>
          </div>
        </div>

        {/* Featured Main Image */}
        <figure className="mb-10 w-full">
          <img
            className="w-full object-cover aspect-video rounded-sm border border-outline-variant/60 transition-all duration-500"
            alt={title}
            src={headerImageUrl}
          />
          {post && post.mainImage?.alt ? (
            <figcaption className="mt-3 text-center text-xs text-on-surface-variant italic font-serif-medium">
              {post.mainImage.alt}
            </figcaption>
          ) : (
            <figcaption className="mt-3 text-center text-xs text-on-surface-variant italic font-serif-medium">
              Featured visualization for: {title}
            </figcaption>
          )}
        </figure>

        {/* Article Content */}
        <article className="prose dark:prose-invert max-w-none text-on-surface text-left">
          {post ? (
            <PortableTextContent value={post.body} />
          ) : (
            // Mockup content block if Sanity database is empty
            <>
              <section id="introduction" className="scroll-mt-32">
                <h2 className="font-sans font-bold text-2xl md:text-[30px] text-on-surface mt-10 mb-4 tracking-tight leading-snug">
                  01. The Evolution of String Manipulation
                </h2>
                <p className="mb-6 font-serif-medium text-[17px] md:text-[20px] leading-[1.8] text-on-surface/90 font-normal tracking-[-0.003em]">
                  TypeScript 4.1 introduced a feature that fundamentally changed how we handle string types in the ecosystem. Template literal types allow us to build complex, dynamic string definitions that mirror the flexibility of JavaScript's template strings, but at the type level.
                </p>
                <p className="mb-6 font-serif-medium text-[17px] md:text-[20px] leading-[1.8] text-on-surface/90 font-normal tracking-[-0.003em]">
                  Consider the case where we need to generate CSS class names based on a component Prop. Historically, we might have used union types, but with{" "}
                  <code className="font-mono bg-surface-container-high px-1.5 py-0.5 rounded text-[0.85em] text-primary-fixed-dim">
                    Template Literal Types
                  </code>
                  , we can automate the generation of thousands of combinations with just a few lines of code.
                </p>

                {/* Code Block */}
                <div className="mb-10 border border-outline-variant bg-[var(--code-block-bg)] overflow-hidden font-sans">
                  <div className="flex items-center gap-2 px-4 py-2 border-b border-outline-variant bg-surface-container">
                    <div className="code-header-dot bg-[#FF5F56] rounded-full"></div>
                    <div className="code-header-dot bg-[#FFBD2E] rounded-full"></div>
                    <div className="code-header-dot bg-[#27C93F] rounded-full"></div>
                    <span className="ml-4 font-label-mono text-xs text-on-surface-variant">types.ts</span>
                  </div>
                  <pre className="p-6 font-code-block text-sm overflow-x-auto text-on-surface whitespace-pre">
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
                <h2 className="font-sans font-bold text-2xl md:text-[30px] text-on-surface mt-12 mb-4 tracking-tight leading-snug">
                  02. Recursive Mapping with Template Literals
                </h2>
                <p className="mb-6 font-serif-medium text-[17px] md:text-[20px] leading-[1.8] text-on-surface/90 font-normal tracking-[-0.003em]">
                  Where this becomes truly powerful is when combined with recursive types. We can parse strings, extract substrings, and transform them into new formats entirely within the compiler.
                </p>
                <blockquote className="border-l-3 border-on-surface dark:border-primary-fixed-dim pl-6 py-1 my-8 font-serif-medium italic text-lg md:text-[22px] text-on-surface-variant/90 leading-relaxed font-normal">
                  "Template literal types are not just for strings—they are the bridge between the dynamic nature of JavaScript execution and the rigid safety of a static type system."
                </blockquote>
              </section>

              <section id="mapping" className="scroll-mt-32">
                <h2 className="font-sans font-bold text-2xl md:text-[30px] text-on-surface mt-12 mb-4 tracking-tight leading-snug">
                  03. Visualizing Type Intersections
                </h2>
                <figure className="my-10 w-full">
                  <div className="border border-outline-variant p-2 bg-surface-container-low">
                    <img
                      className="w-full transition-all duration-500 aspect-video object-cover"
                      alt="Type mapping structural art design"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDVInmatms6x_7YNc2hz2ssxfdhg8HfS6JCdmrArMc-uicjnlWY4YlPdSkv84LdXrPFuLseLO0HbgvHz_hiPo3AgOoukKSTvQz4U5XvhDJtY3ucKhki--5dggy-UYUQtEZeJ13p0JKdnotC2oCeZYBxVhzoDEWjprCNsgjLiUCbMXDo8jqLvZPBxBnSwqRSDRyqTstArj2_U6Fam2cdWyY8yQlXPGQXEAJ5aIzH4m6vjA3Vc2LcNN-y6X7JpdC7US2RQyRyz-FSm-zk"
                    />
                  </div>
                  <figcaption className="mt-3 font-serif-medium text-xs text-on-surface-variant text-center italic">
                    Fig 1: Visualizing type intersection mapping in complex systems.
                  </figcaption>
                </figure>
                <p className="mb-6 font-serif-medium text-[17px] md:text-[20px] leading-[1.8] text-on-surface/90 font-normal tracking-[-0.003em]">
                  Let's look at a more complex example where we transform{" "}
                  <code className="font-mono bg-surface-container-high px-1.5 py-0.5 rounded text-[0.85em] text-primary-fixed-dim">
                    snake_case
                  </code>{" "}
                  keys to{" "}
                  <code className="font-mono bg-surface-container-high px-1.5 py-0.5 rounded text-[0.85em] text-primary-fixed-dim">
                    camelCase
                  </code>
                  . This is a common requirement when interacting with APIs that follow different naming conventions than your frontend codebase.
                </p>

                <div className="mb-10 border border-outline-variant bg-[var(--code-block-bg)] overflow-hidden font-sans">
                  <div className="flex items-center gap-2 px-4 py-2 border-b border-outline-variant bg-surface-container">
                    <div className="code-header-dot bg-[#FF5F56] rounded-full"></div>
                    <div className="code-header-dot bg-[#FFBD2E] rounded-full"></div>
                    <div className="code-header-dot bg-[#27C93F] rounded-full"></div>
                    <span className="ml-4 font-label-mono text-xs text-on-surface-variant">mapper.ts</span>
                  </div>
                  <pre className="p-6 font-code-block text-sm overflow-x-auto text-on-surface whitespace-pre">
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
                <h2 className="font-sans font-bold text-2xl md:text-[30px] text-on-surface mt-12 mb-4 tracking-tight leading-snug">
                  04. Real-world Integration Patterns
                </h2>
                <p className="mb-6 font-serif-medium text-[17px] md:text-[20px] leading-[1.8] text-on-surface/90 font-normal tracking-[-0.003em]">
                  In real enterprise codebases, we combine these type mapping abstractions with API utilities, ORM models, and event bus systems to completely automate naming conversions at compile time, eliminating a massive source of subtle runtime bugs.
                </p>
              </section>

              <section id="performance" className="scroll-mt-32">
                <h2 className="font-sans font-bold text-2xl md:text-[30px] text-on-surface mt-12 mb-4 tracking-tight leading-snug">
                  05. Performance Impact and Deep Type Limits
                </h2>
                <p className="mb-6 font-serif-medium text-[17px] md:text-[20px] leading-[1.8] text-on-surface/90 font-normal tracking-[-0.003em]">
                  Recursive type parsing in TypeScript can hit compiler recursion limits (currently around 50 iterations). We'll discuss optimal patterns for tail-call recursion optimization to ensure your complex types don't slow down dev server compile speeds.
                </p>
              </section>

              <section id="conclusion" className="scroll-mt-32">
                <h2 className="font-sans font-bold text-2xl md:text-[30px] text-on-surface mt-12 mb-4 tracking-tight leading-snug">
                  06. Synthesizing Type Safety
                </h2>
                <p className="mb-6 font-serif-medium text-[17px] md:text-[20px] leading-[1.8] text-on-surface/90 font-normal tracking-[-0.003em]">
                  By combining Template Literal Types and Tail Call Optimization, engineers can create bulletproof, automated mappings that ensure system boundaries are perfectly validated without manual maintenance.
                </p>
              </section>
            </>
          )}

          {/* Footer Tags Section */}
          <div className="mt-12 pt-8 border-t border-outline-variant/50">
            <div className="flex flex-wrap gap-2.5 items-center">
              <span className="font-sans text-xs font-semibold text-on-surface-variant mr-3">TAGS:</span>
              {post && post.categories ? (
                post.categories.map((cat: any) => (
                  <Link
                    key={cat.title}
                    href={`/search?q=${encodeURIComponent(cat.title)}`}
                    className="font-sans text-xs px-3 py-1.5 rounded-full border border-outline-variant hover:border-primary-fixed-dim hover:text-primary-fixed-dim transition-all"
                  >
                    {cat.title}
                  </Link>
                ))
              ) : (
                ["TypeScript", "Web Dev", "Advanced", "System Design"].map((tag) => (
                  <Link
                    key={tag}
                    href={`/search?q=${encodeURIComponent(tag)}`}
                    className="font-sans text-xs px-3 py-1.5 rounded-full border border-outline-variant hover:border-primary-fixed-dim hover:text-primary-fixed-dim transition-all"
                  >
                    {tag}
                  </Link>
                ))
              )}
            </div>
          </div>

          {/* Medium-style Claps, Comments & Share Bar */}
          <div className="mt-8 flex items-center justify-between py-4 border-t border-b border-outline-variant/50">
            <div className="flex items-center gap-5 text-on-surface-variant">
              <button className="flex items-center gap-1.5 text-sm font-medium hover:text-on-surface transition-colors cursor-pointer">
                <span className="material-symbols-outlined text-xl">thumb_up</span>
                <span className="font-sans text-xs">1.2k</span>
              </button>
              <button className="flex items-center gap-1.5 text-sm font-medium hover:text-on-surface transition-colors cursor-pointer">
                <span className="material-symbols-outlined text-xl">chat_bubble</span>
                <span className="font-sans text-xs">42</span>
              </button>
            </div>
            <div className="flex items-center gap-3">
              <button className="p-1.5 text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer" title="Share">
                <span className="material-symbols-outlined text-xl">share</span>
              </button>
              <button className="p-1.5 text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer" title="Bookmark">
                <span className="material-symbols-outlined text-xl">bookmark</span>
              </button>
            </div>
          </div>
        </article>

        {/* Minimal Sponsored Banner inside centered flow (replacing brutalist sidebar) */}
        <div className="mt-12 p-6 border border-outline-variant/60 rounded bg-surface-container-low text-left">
          <p className="font-label-mono text-[10px] text-primary-fixed-dim mb-2 tracking-[0.2em] font-semibold">SPONSORED</p>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h4 className="font-sans font-bold text-sm text-on-surface">The Complete TS Architect Course</h4>
              <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                Level up from senior to architect with our intensive 12-week program.
              </p>
            </div>
            <button className="px-4 py-2 bg-secondary text-black font-bold text-xs uppercase tracking-wider hover:bg-secondary-container transition-colors cursor-pointer whitespace-nowrap">
              Enroll Now
            </button>
          </div>
        </div>

        {/* Author Bio Section */}
        <section className="mt-16 py-10 border-t border-outline-variant/60">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <img
              className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-full border border-outline-variant/60"
              alt={`Portrait of ${authorName}`}
              src={authorImage}
            />
            <div className="flex-grow text-center sm:text-left">
              <span className="font-sans text-xs font-semibold text-primary-fixed-dim tracking-wider uppercase block mb-1">Written By</span>
              <h3 className="font-sans font-bold text-lg mb-2 text-on-surface">{authorName}</h3>
              <p className="font-serif-medium text-sm md:text-[15px] text-on-surface-variant leading-relaxed max-w-xl mb-4">
                {authorBio}
              </p>
              <div className="flex justify-center sm:justify-start gap-4 text-xs font-sans font-medium">
                {authorTwitter && (
                  <a className="text-on-surface-variant hover:text-primary-fixed-dim transition-colors" href={`https://twitter.com/${authorTwitter}`}>
                    Twitter
                  </a>
                )}
                <a className="text-on-surface-variant hover:text-primary-fixed-dim transition-colors" href="#">
                  GitHub
                </a>
                <a className="text-on-surface-variant hover:text-primary-fixed-dim transition-colors" href="#">
                  Portfolio
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>

      {/* Related Articles Section (Wide Layout below reading core) */}
      <section className="border-t border-outline-variant/60 bg-surface-container-lowest py-16 w-full mt-12">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 text-left gap-4">
            <div>
              <h2 className="font-sans font-bold text-xl md:text-2xl tracking-tight text-on-surface mb-2">More from Tech Edition</h2>
              <p className="text-on-surface-variant text-sm font-sans">Selected technical deep-dives for the expert developer.</p>
            </div>
            <Link href="/articles" className="font-label-mono text-xs px-5 py-2.5 border border-outline-variant hover:bg-primary-fixed-dim hover:text-black transition-all">
              VIEW ALL ARTICLES
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
                  className="group flex flex-col h-full hover:no-underline text-left bg-background border border-outline-variant/50 hover:border-primary-fixed-dim/70 transition-all rounded overflow-hidden"
                >
                  <div className="aspect-video overflow-hidden border-b border-outline-variant/30 p-1 bg-surface-container-low">
                    <img
                      className="w-full h-full object-cover transition-all duration-500"
                      alt={relatedTitle}
                      src={relatedImg}
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <span className="font-sans text-[10px] text-primary-fixed-dim mb-3 tracking-widest uppercase font-semibold">{relatedCategory}</span>
                    <h3 className="font-sans font-bold text-base md:text-lg mb-4 group-hover:text-primary-fixed-dim transition-colors line-clamp-2">
                      {relatedTitle}
                    </h3>
                    <p className="text-on-surface-variant text-xs mb-6 line-clamp-3 leading-relaxed font-serif-medium">
                      {relatedDesc}
                    </p>
                    <div className="mt-auto pt-4 border-t border-outline-variant/30 flex justify-between items-center">
                      <span className="font-label-mono text-[10px] uppercase text-on-surface-variant">{relatedReadTime}</span>
                      <span className="material-symbols-outlined text-primary-fixed-dim group-hover:translate-x-1.5 transition-transform text-sm">
                        arrow_forward
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
