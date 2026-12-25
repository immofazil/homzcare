"use client";

import { useEffect } from "react";
import type { BlogPost } from "@/lib/blog-posts";
import { articlePassages, findRanges, searchWords } from "@/lib/blog-search";

const HIGHLIGHT_NAME = "blog-search";

/**
 * When an article is opened from a blog search result (?find=word&at=passage),
 * highlights the searched words and scrolls to the chosen passage.
 */
export function ArticleSearchJump({ post }: { post: BlogPost }) {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const words = searchWords(params.get("find") ?? "");
    const root = document.getElementById("blog-article");
    if (words.length === 0 || !root) return;

    const passage = articlePassages(post)[Number(params.get("at") ?? 0)];
    const target = passage?.target ?? passage?.text;
    const element = target
      ? [...root.querySelectorAll<HTMLElement>("h1,h2,h3,p,li,td,summary,figcaption,span")].find(
          (el) => el.textContent?.includes(target)
        )
      : undefined;

    // Highlight without touching the DOM React manages.
    const supportsHighlight = typeof Highlight !== "undefined" && "highlights" in CSS;
    if (supportsHighlight) {
      const ranges: Range[] = [];
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        if (node.parentElement?.closest("[aria-label='Related guides'],button,[role='menu']")) continue;
        for (const [start, end] of findRanges(node.textContent ?? "", words)) {
          const range = document.createRange();
          range.setStart(node, start);
          range.setEnd(node, end);
          ranges.push(range);
        }
      }
      CSS.highlights.set(HIGHLIGHT_NAME, new Highlight(...ranges));
    }

    // Wait for the router's own scroll-to-top before moving to the passage.
    const timer = window.setTimeout(() => {
      if (!element) return;
      const answer = element.closest("details");
      if (answer) answer.open = true;
      element.scrollIntoView({ block: "center", behavior: "instant" });
      element.animate(
        [{ backgroundColor: "rgba(255, 229, 138, 0.55)" }, { backgroundColor: "rgba(255, 229, 138, 0)" }],
        { duration: 2600, easing: "ease-in" }
      );
    }, 150);

    return () => {
      window.clearTimeout(timer);
      if (supportsHighlight) CSS.highlights.delete(HIGHLIGHT_NAME);
    };
  }, [post]);

  return null;
}
