import { defineType, defineArrayMember } from "sanity";

export default defineType({
  title: "Block Content",
  name: "blockContent",
  type: "array",
  of: [
    defineArrayMember({
      title: "Block",
      type: "block",
      styles: [
        { title: "Normal", value: "normal" },
        { title: "H1", value: "h1" },
        { title: "H2", value: "h2" },
        { title: "H3", value: "h3" },
        { title: "H4", value: "h4" },
        { title: "Quote", value: "blockquote" },
      ],
      lists: [
        { title: "Bullet", value: "bullet" },
        { title: "Numbered", value: "number" },
      ],
      marks: {
        decorators: [
          { title: "Strong", value: "strong" },
          { title: "Emphasis", value: "em" },
          { title: "Code", value: "code" },
        ],
        annotations: [
          {
            title: "URL",
            name: "link",
            type: "object",
            fields: [
              {
                title: "URL",
                name: "href",
                type: "url",
              },
            ],
          },
        ],
      },
    }),
    defineArrayMember({
      type: "image",
      options: { hotspot: true },
      fields: [
        {
          name: "alt",
          type: "string",
          title: "Alternative Text",
        },
      ],
    }),
    defineArrayMember({
      title: "Code Editor Block",
      name: "codeBlock",
      type: "object",
      fields: [
        {
          name: "filename",
          title: "Filename",
          type: "string",
          placeholder: "e.g., App.tsx",
        },
        {
          name: "language",
          title: "Programming Language",
          type: "string",
          initialValue: "typescript",
          options: {
            list: [
              { title: "TypeScript", value: "typescript" },
              { title: "JavaScript", value: "javascript" },
              { title: "Go", value: "go" },
              { title: "Rust", value: "rust" },
              { title: "Python", value: "python" },
              { title: "HTML", value: "html" },
              { title: "CSS", value: "css" },
              { title: "Shell/Bash", value: "bash" },
            ],
          },
        },
        {
          name: "code",
          title: "Code Snippet",
          type: "text",
          rows: 10,
        },
        {
          name: "activeTab",
          title: "Active Tab Title",
          type: "string",
          initialValue: "EDITOR",
          placeholder: "e.g., EDITOR, OUTPUT, CONFIG",
        },
      ],
    }),
  ],
});
