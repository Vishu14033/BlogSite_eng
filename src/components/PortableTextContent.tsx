"use client";

import { PortableText } from "@portabletext/react";
import { urlForImage } from "@/sanity/lib/image";

interface PortableTextContentProps {
  value: any;
}

export default function PortableTextContent({ value }: PortableTextContentProps) {
  const components = {
    types: {
      image: ({ value }: any) => {
        const imageUrl = urlForImage(value).url();
        return (
          <figure className="my-12">
            <div className="border border-outline-variant p-2 bg-surface-container-low">
              <img
                src={imageUrl}
                alt={value.alt || "CMS Image"}
                className="w-full transition-all duration-500 aspect-video object-cover"
              />
            </div>
            {value.alt && (
              <figcaption className="mt-4 font-label-mono text-xs text-on-surface-variant text-center">
                {value.alt}
              </figcaption>
            )}
          </figure>
        );
      },
      codeBlock: ({ value }: any) => {
        const { filename, language, code, activeTab } = value;
        return (
          <div className="mb-12 border border-outline-variant bg-[var(--code-block-bg)] overflow-hidden font-sans">
            <div className="flex items-center justify-between px-4 py-2 border-b border-outline-variant bg-surface-container">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
                {filename && (
                  <span className="ml-4 font-label-mono text-xs text-on-surface-variant">
                    {filename}
                  </span>
                )}
              </div>
              {activeTab && (
                <span className="font-label-mono text-[10px] px-2 py-0.5 border border-primary-fixed-dim/20 bg-primary-fixed-dim/5 text-primary-fixed-dim tracking-wider uppercase font-semibold">
                  {activeTab}
                </span>
              )}
            </div>
            <pre className="p-6 font-code-block text-sm overflow-x-auto text-on-surface whitespace-pre">
              <code>{code}</code>
            </pre>
          </div>
        );
      },
    },
    block: {
      h1: ({ children }: any) => (
        <h1 className="font-sans font-bold text-3xl md:text-[36px] text-on-surface mt-14 mb-5 tracking-tight leading-tight">
          {children}
        </h1>
      ),
      h2: ({ children, value }: any) => {
        const text = value.children?.[0]?.text || "";
        const id = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
        return (
          <h2
            id={id}
            className="font-sans font-bold text-2xl md:text-[30px] text-on-surface mt-12 mb-4 tracking-tight leading-snug scroll-mt-32"
          >
            {children}
          </h2>
        );
      },
      h3: ({ children, value }: any) => {
        const text = value.children?.[0]?.text || "";
        const id = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
        return (
          <h3
            id={id}
            className="font-sans font-semibold text-xl md:text-[24px] text-on-surface mt-10 mb-3 tracking-tight leading-snug scroll-mt-32"
          >
            {children}
          </h3>
        );
      },
      h4: ({ children }: any) => (
        <h4 className="font-sans font-semibold text-lg md:text-[20px] text-on-surface mt-8 mb-2 tracking-tight leading-snug">
          {children}
        </h4>
      ),
      blockquote: ({ children }: any) => (
        <blockquote className="border-l-3 border-on-surface dark:border-primary-fixed-dim pl-6 py-1 my-8 font-serif-medium italic text-lg md:text-[22px] text-on-surface-variant/90 leading-relaxed font-normal">
          {children}
        </blockquote>
      ),
      normal: ({ children }: any) => (
        <p className="mb-6 font-serif-medium text-[17px] md:text-[20px] leading-[1.8] text-on-surface/90 font-normal tracking-[-0.003em]">
          {children}
        </p>
      ),
    },
    list: {
      bullet: ({ children }: any) => (
        <ul className="list-disc pl-6 mb-6 space-y-3 font-serif-medium text-[17px] md:text-[20px] leading-[1.8] text-on-surface/90">
          {children}
        </ul>
      ),
      number: ({ children }: any) => (
        <ol className="list-decimal pl-6 mb-6 space-y-3 font-serif-medium text-[17px] md:text-[20px] leading-[1.8] text-on-surface/90">
          {children}
        </ol>
      ),
    },
    marks: {
      strong: ({ children }: any) => <strong className="font-bold text-on-surface">{children}</strong>,
      em: ({ children }: any) => <em className="italic">{children}</em>,
      code: ({ children }: any) => (
        <code className="font-code-block px-2 py-0.5 bg-surface-container-high rounded text-primary-fixed-dim text-sm">
          {children}
        </code>
      ),
      link: ({ children, value }: any) => {
        const rel = !value.href.startsWith("/") ? "noopener noreferrer" : undefined;
        return (
          <a
            href={value.href}
            rel={rel}
            target={rel ? "_blank" : undefined}
            className="text-primary-fixed-dim underline hover:text-primary transition-colors"
          >
            {children}
          </a>
        );
      },
    },
  };

  return <PortableText value={value} components={components} />;
}
