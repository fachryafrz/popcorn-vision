import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: [
        "/",
        "/privacy",
        "/terms",
        "/changelog",
        "/search",
        "/lists",
      ],
      disallow: [
        "/admin/",
        "/chat/",
        "/api/",
        "/settings/",
        "/movie/",
        "/tv/",
        "/person/",
        "/company/",
        "/collection/",
        "/lists/",
        "/user/",
        "/@",
      ],
    },
  };
}
