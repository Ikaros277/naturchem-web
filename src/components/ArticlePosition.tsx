"use client";

import { useEffect } from "react";

// Links and headings are server-rendered, including when JavaScript is off.
export function ArticlePosition() {
  useEffect(() => {
    const frame = document.getElementById("article-outline");
    const rail = frame?.querySelector("aside");
    if (!rail) return;
    const mobile = rail.querySelector("details");
    const caption = mobile?.querySelector("small");
    const initial = caption?.textContent ?? "";
    const links = Array.from(rail.querySelectorAll<HTMLAnchorElement>("[data-article-outline-link]"));
    const headings = [...new Set(links.map(a => a.hash.slice(1)))].map(id => document.getElementById(id));
    let current = "";
    let request = 0;
    function update() {
      request = 0;
      const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const line = offset + (mobile?.offsetHeight ? 104 : 40);
      let id = "";
      for (const heading of headings) {
        if (!heading) continue;
        if (heading.getBoundingClientRect().top > line) break;
        id = heading.id;
      }
      if (current === id) return;
      current = id;
      if (caption) caption.textContent = initial;
      for (const link of links) {
        if (link.hash.slice(1) !== current) {
          link.removeAttribute("aria-current");
          continue;
        }
        link.setAttribute("aria-current", "location");
        if (caption) caption.textContent = link.textContent;
        const nav = link.closest("nav");
        if (nav && nav.clientHeight && !mobile?.open && !nav.matches(":hover, :focus-within")) {
          const box = nav.getBoundingClientRect(), item = link.getBoundingClientRect();
          if (item.top < box.top) nav.scrollTop -= box.top - item.top + 10;
          if (item.bottom > box.bottom) nav.scrollTop += item.bottom - box.bottom + 10;
        }
      }
    }
    function schedule() {
      if (!request) request = requestAnimationFrame(update);
    }
    function collapse(event: MouseEvent) {
      if (event.target instanceof Element && event.target.closest("[data-article-outline-link]") && mobile) {
        mobile.open = false;
      }
    }
    mobile?.addEventListener("click", collapse);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      cancelAnimationFrame(request);
      mobile?.removeEventListener("click", collapse);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (caption) caption.textContent = initial;
      links.forEach(link => link.removeAttribute("aria-current"));
    };
  }, []);
  return null;
}
