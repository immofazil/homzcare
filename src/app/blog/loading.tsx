import { Skeleton, BlogCardSkeleton } from "@/components/skeleton";

export default function BlogIndexLoading() {
  return (
    <div className="min-h-screen bg-slate-50/50">
      {/* Blog Hub Hero Skeleton */}
      <section className="bg-navy text-white py-16 md:py-24">
        <div className="container-x max-w-4xl mx-auto text-center space-y-4">
          <Skeleton dark className="h-10 sm:h-12 w-4/5 mx-auto rounded-xl" />
          <Skeleton dark className="h-5 w-full max-w-2xl mx-auto rounded-md" />
        </div>
      </section>

      {/* Blog Cards Grid Skeleton */}
      <section className="container-x py-14">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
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
