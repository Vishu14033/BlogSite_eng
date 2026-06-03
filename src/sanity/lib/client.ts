import { createClient } from "next-sanity";

export const client = createClient({
  projectId: "h54owfte",
  dataset: "production",
  apiVersion: "2023-05-03",
  useCdn: false, // set to false for real-time updates and preview editing
});
