import { groq } from "next-sanity";

// Query all posts
export const allPostsQuery = groq`
  *[_type == "post"] | order(publishedAt desc) {
    title,
    "slug": slug.current,
    publishedAt,
    excerpt,
    readTime,
    viewsCount,
    featured,
    mainImage,
    author-> {
      name,
      role,
      image
    },
    categories[]-> {
      title
    }
  }
`;

// Query single post by slug
export const postBySlugQuery = groq`
  *[_type == "post" && slug.current == $slug][0] {
    title,
    "slug": slug.current,
    publishedAt,
    excerpt,
    readTime,
    viewsCount,
    featured,
    mainImage,
    body,
    author-> {
      name,
      role,
      bio,
      image,
      twitter
    },
    categories[]-> {
      title
    }
  }
`;

// Query related posts (excluding current slug)
export const relatedPostsQuery = groq`
  *[_type == "post" && slug.current != $slug][0...3] {
    title,
    "slug": slug.current,
    publishedAt,
    excerpt,
    readTime,
    viewsCount,
    mainImage,
    categories[]-> {
      title
    }
  }
`;

// Query all categories
export const allCategoriesQuery = groq`
  *[_type == "category"] {
    title,
    description
  }
`;
