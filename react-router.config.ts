import type { Config } from "@react-router/dev/config";
import { projects } from "./app/data/projects";

export default {
  // Pages serves only pre-rendered files. Keep the Node server for other builds.
  ssr: process.env.GITHUB_PAGES !== "true",
  prerender: ["/", ...projects.map(({ slug }) => `/projects/${slug}`)],
} satisfies Config;
