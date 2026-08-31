import { Suspense } from "react";
import type { Metadata } from "next";
import { SearchClient } from "./search-client";

export const metadata: Metadata = {
  title: "Search Services & Areas",
  description: "Search Homzcare services, coverage areas across Dubai, and smart home & maintenance guides.",
};

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="container-x py-16 text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-navy border-t-transparent"></div>
          <p className="mt-4 text-sm text-ink-mute">Loading search results...</p>
        </div>
      }
    >
      <SearchClient />
    </Suspense>
  );
}
