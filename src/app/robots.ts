import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

/** Named agents inherit the same public routes as the wildcard. Google-Extended is a product token. */
const aiCrawlers = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "Claude-Web",
  "anthropic-ai",
  "Google-Extended",
  "GoogleOther",
  "PerplexityBot",
  "Perplexity-User",
  "Googlebot",
  "bingbot",
  "Applebot",
  "Applebot-Extended",
  "cohere-ai",
  "Bytespider",
  "FacebookBot",
  "Diffbot",
  "Amazonbot",
  "YouBot",
  "CCBot",
  "ImagesiftBot",
  "omgili",
  "Timpibot",
  "Twitterbot",
  "DeepSeekBot",
  "GrokBot",
  "xAI-Grok"
] as const;

/** Supplementary indexes for readers and tools. Public HTML is the primary source. */
const llmDiscoveryPaths = [
  "/llms.txt",
  "/llms-en.txt",
  "/llms-de.txt",
  "/llms-full.txt",
  "/llms-articles.txt",
  "/ai.txt"
] as const;

const disallowedPaths = ["/admin/", "/api/", "/search/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", ...llmDiscoveryPaths],
        disallow: disallowedPaths
      },
      // Match the narrowly scoped quota-protection WAF rule. Search crawlers
      // and user-initiated fetchers remain allowed.
      { userAgent: "Meta-ExternalAgent", disallow: "/" },
      ...aiCrawlers.map((userAgent) => ({
        userAgent,
        allow: ["/", ...llmDiscoveryPaths],
        disallow: disallowedPaths
      }))
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl
  };
}
