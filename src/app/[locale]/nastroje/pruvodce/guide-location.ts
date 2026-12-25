import { dateInPrague } from "./prague-date";

// Also follow history restored by Next navigation and the browser back/forward cache.
export function subscribe(refresh: () => void) {
  const recheck = window.setInterval(refresh, 30000);
  window.addEventListener("beforeprint", refresh);
  window.addEventListener("guide:step", refresh);
  window.addEventListener("hashchange", refresh);
  window.addEventListener("popstate", refresh);
  window.addEventListener("pageshow", refresh);
  document.addEventListener("visibilitychange", refresh);
  return () => {
    window.clearInterval(recheck);
    window.removeEventListener("beforeprint", refresh);
    window.removeEventListener("guide:step", refresh);
    window.removeEventListener("hashchange", refresh);
    window.removeEventListener("popstate", refresh);
    window.removeEventListener("pageshow", refresh);
    document.removeEventListener("visibilitychange", refresh);
  };
}

export function getLocation() {
  return dateInPrague() + window.location.hash;
}

export function guideFragment(next: string[], from = "", plan = false, branch = "") {
  const route = plan ? ["2027", ...next] : next;
  const context = from && next.length && next[0] !== "soubeh" ? "~" + from : "";
  return route.join("/") + context + (branch ? "!" + branch : "");
}

export function navigateGuide(next: string[], from = "", plan = false, branch = "", profileName = "") {
  // Native fragment changes create history entries without Next's route state.
  // Use the App Router's patched History API, including when resetting to step one.
  const url = new URL(window.location.href);
  url.hash = guideFragment(next, from, plan, branch);
  window.history.pushState({ guideParent: true, guideProfile: profileName }, "", url);
  window.dispatchEvent(new Event("guide:step"));
}
