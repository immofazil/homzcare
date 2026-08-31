import { Skeleton } from "@/components/skeleton";

export default function AboutLoading() {
  return (
    <div className="min-h-screen bg-slate-50/50">
      <section className="bg-navy text-white py-16 md:py-24">
        <div className="container-x max-w-4xl mx-auto text-center space-y-4">
          <Skeleton dark className="h-6 w-36 mx-auto rounded-full" />
          <Skeleton dark className="h-10 sm:h-12 w-3/4 mx-auto rounded-xl" />
          <Skeleton dark className="h-5 w-full max-w-xl mx-auto rounded-md" />
        </div>
      </section>

      <section className="container-x py-14 max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 space-y-6">
          <Skeleton className="h-8 w-1/3 rounded-xl" />
          <div className="space-y-3">
            <Skeleton className="h-4 w-full rounded-md" />
            <Skeleton className="h-4 w-full rounded-md" />
            <Skeleton className="h-4 w-4/5 rounded-md" />
          </div>
          <div className="grid sm:grid-cols-3 gap-4 pt-6">
            <Skeleton className="h-32 rounded-2xl" />
            <Skeleton className="h-32 rounded-2xl" />
            <Skeleton className="h-32 rounded-2xl" />
          </div>
        </div>
      </section>
    </div>
  );
}
