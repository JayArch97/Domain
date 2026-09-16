import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("App.tsx"),
  route("homepage", "app/projects/page.tsx"),
  route("blog", "app/blog/page.tsx"),
  route("loneliness", "app/blog/components/loneliness.tsx"),
  route("memories", "app/memories/page.tsx"),
  route("p", "app/blog/components/p.tsx"),
  route("relationships", "app/blog/components/relationships.tsx"),
  route("failure", "app/blog/components/failure.tsx"),
  route("lust", "app/blog/components/lust.tsx"),
  route("prayer", "app/blog/components/prayer.tsx"),
  route("git", "app/github/page.tsx"),
] satisfies RouteConfig;
