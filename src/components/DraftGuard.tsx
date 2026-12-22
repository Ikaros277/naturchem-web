"use client";

import { useEffect } from "react";

// Only mounted while there are unsent edits. No draft or files are persisted.
export function DraftGuard({ message }: { message: string }) {
  useEffect(() => {
    function warn(event: BeforeUnloadEvent) {
      event.preventDefault();
      event.returnValue = true;
    }

    // Next links can replace the form without a document unload.
    function checkLink(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
          event.shiftKey || event.altKey || !(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;
      const url = new URL(link.href);
      if (url.origin !== location.origin ||
          (url.pathname === location.pathname && url.search === location.search)) return;
      if (!window.confirm(message)) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      // A regular same-origin anchor can trigger beforeunload as well.
      window.removeEventListener("beforeunload", warn);
      timer = window.setTimeout(() => window.addEventListener("beforeunload", warn), 0);
    }

    let timer: number | undefined;
    window.addEventListener("beforeunload", warn);
    document.addEventListener("click", checkLink, true);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("beforeunload", warn);
      document.removeEventListener("click", checkLink, true);
    };
  }, [message]);
  return null;
}
