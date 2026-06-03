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
                className="w-full grayscale hover:grayscale-0 transition-all duration-500 aspect-video object-cover"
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
        <h1 className="font-headline-lg text-3xl md:text-4xl text-on-surface mt-12 mb-6 tracking-tight">
          {children}
        </h1>
      ),
      h2: ({ children, value }: any) => {
        const text = value.children?.[0]?.text || "";
        const id = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
        return (
          <h2
            id={id}
            className="font-headline-md text-2xl md:text-3xl text-primary-fixed-dim mt-16 mb-8 border-b border-outline-variant pb-4 uppercase scroll-mt-32"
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
            className="font-headline-md text-xl md:text-2xl text-on-surface mt-12 mb-6 uppercase scroll-mt-32"
          >
            {children}
          </h3>
        );
      },
      h4: ({ children }: any) => (
        <h4 className="font-headline-md text-lg text-on-surface mt-8 mb-4 uppercase">
          {children}
        </h4>
      ),
      blockquote: ({ children }: any) => (
        <blockquote className="border-l-4 border-secondary pl-8 py-4 my-12 bg-surface-container-low italic text-on-surface leading-relaxed">
          {children}
        </blockquote>
      ),
      normal: ({ children }: any) => (
        <p className="mb-8 leading-relaxed font-body-md text-on-surface-variant">
          {children}
        </p>
      ),
    },
    list: {
      bullet: ({ children }: any) => (
        <ul className="list-disc pl-6 mb-8 space-y-2 text-on-surface-variant font-body-md">
          {children}
        </ul>
      ),
      number: ({ children }: any) => (
        <ol className="list-decimal pl-6 mb-8 space-y-2 text-on-surface-variant font-body-md">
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
