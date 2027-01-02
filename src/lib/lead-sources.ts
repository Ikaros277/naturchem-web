export const answers = ["google", "seznam", "chatgpt", "gemini", "claude", "grok", "perplexity", "copilot", "ai", "referral", "returning", "other"] as const;
export const channels = ["google", "seznam", "chatgpt", "gemini", "perplexity", "bing", "copilot", "claude", "grok", "deepseek", "mistral", "you", "linkedin", "facebook"];

// Call only with statistics consent. Never forward a full URL or arbitrary query string.
export function contactSource(href: string, previous: string) {
  try {
    const source = new URL(href).searchParams.get("utm_source")?.toLowerCase();
    if (source && channels.includes(source)) return source;
    const domains = {
      "claude.ai": "claude", "grok.com": "grok", "chat.deepseek.com": "deepseek",
      "chat.mistral.ai": "mistral", "you.com": "you", "chat.openai.com": "chatgpt",
      "gemini.google.com": "gemini", "copilot.microsoft.com": "copilot",
      "google.com": "google", "google.cz": "google", "google.de": "google",
      "seznam.cz": "seznam", "chatgpt.com": "chatgpt", "perplexity.ai": "perplexity",
      "bing.com": "bing", "linkedin.com": "linkedin", "facebook.com": "facebook"
    };
    if (source && Object.hasOwn(domains, source)) return domains[source as keyof typeof domains];
    const referrer = new URL(previous);
    if (!["http:", "https:"].includes(referrer.protocol)) return "unknown";
    for (const [domain, channel] of Object.entries(domains)) {
      if (referrer.hostname === domain || referrer.hostname.endsWith("." + domain)) return channel;
    }
  } catch { /* No external referrer. */ }
  return "unknown";
}
