import { Skeleton } from "@/components/skeleton";

export default function AreasLoading() {
  return (
    <div className="min-h-screen bg-slate-50/50">
      <section className="bg-navy text-white py-16">
        <div className="container-x max-w-4xl mx-auto text-center space-y-4">
          <Skeleton dark className="h-6 w-44 mx-auto rounded-full" />
          <Skeleton dark className="h-10 sm:h-12 w-3/4 mx-auto rounded-xl" />
          <Skeleton dark className="h-5 w-full max-w-lg mx-auto rounded-md" />
        </div>
      </section>

      <section className="container-x py-14">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {Array.from({ length: 15 }).map((_, i) => (
            <div key={i} className="h-20 bg-white rounded-2xl border border-slate-200 p-4 flex items-center gap-3">
              <Skeleton className="h-8 w-8 rounded-full shrink-0" />
              <div className="space-y-1.5 flex-1">
                <Skeleton className="h-4 w-full rounded-md" />
                <Skeleton className="h-3 w-3/4 rounded-md" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
