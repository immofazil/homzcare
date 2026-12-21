import { Skeleton, BlogCardSkeleton } from "@/components/skeleton";

export default function BlogIndexLoading() {
  return (
    <div className="min-h-screen bg-transparent">
      {/* Blog Hub Hero Skeleton */}
      <section className="bg-navy text-white py-16 sm:py-20 md:py-24">
        <div className="container-x max-w-3xl space-y-4">
          <Skeleton dark className="h-4 w-32 rounded-sm" />
          <Skeleton dark className="h-10 sm:h-12 w-48 rounded-xl" />
          <Skeleton dark className="h-5 w-full max-w-xl rounded-md" />
        </div>
      </section>

      {/* Blog Cards Grid Skeleton */}
      <section className="container-x py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <BlogCardSkeleton />
          <BlogCardSkeleton />
          <BlogCardSkeleton />
          <BlogCardSkeleton />
          <BlogCardSkeleton />
          <BlogCardSkeleton />
        </div>
      </section>
    </div>
  );
}
