export const answers = ["google", "seznam", "chatgpt", "ai", "referral", "returning", "other"] as const;
export const channels = ["google", "seznam", "chatgpt", "gemini", "perplexity", "bing", "copilot", "linkedin", "facebook"];

// Call only with statistics consent. Never forward a full URL or arbitrary query string.
export function contactSource(href: string, previous: string) {
  try {
    const source = new URL(href).searchParams.get("utm_source")?.toLowerCase();
    if (source && channels.includes(source)) return source;
    const host = new URL(previous).hostname.toLowerCase();
    for (const [domain, channel] of Object.entries({
      "gemini.google.com": "gemini", "copilot.microsoft.com": "copilot",
      "google.com": "google", "google.cz": "google", "google.de": "google",
      "seznam.cz": "seznam", "chatgpt.com": "chatgpt", "perplexity.ai": "perplexity",
      "bing.com": "bing", "linkedin.com": "linkedin", "facebook.com": "facebook"
    })) if (host === domain || host.endsWith("." + domain)) return channel;
  } catch { /* No external referrer. */ }
  return "unknown";
}
