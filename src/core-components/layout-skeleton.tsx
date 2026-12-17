import Skeleton from "../components/skeleton";

export default function LayoutSkeleton() {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <div className="flex w-full flex-col gap-6 bg-gray-700 p-5 md:w-[min(100%,26rem)] md:shrink-0 md:p-6">
        <Skeleton rounded="sm" className="h-10 w-36" />
        <div className="flex flex-col gap-2">
          <Skeleton rounded="sm" className="h-6 w-48" />
          <Skeleton rounded="sm" className="h-10 w-full" />
        </div>
        <div className="flex flex-col gap-3">
          <Skeleton rounded="sm" className="h-5 w-24" />
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: 4 }, (_, index) => (
              <Skeleton
                key={`morning-${index}`}
                rounded="sm"
                className="h-10 w-[78.5px]"
              />
            ))}
          </div>
          <Skeleton rounded="sm" className="h-5 w-20" />
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: 6 }, (_, index) => (
              <Skeleton
                key={`afternoon-${index}`}
                rounded="sm"
                className="h-10 w-[78.5px]"
              />
            ))}
          </div>
          <Skeleton rounded="sm" className="h-5 w-16" />
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: 3 }, (_, index) => (
              <Skeleton
                key={`night-${index}`}
                rounded="sm"
                className="h-10 w-[78.5px]"
              />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <Skeleton rounded="sm" className="h-5 w-20" />
          <Skeleton rounded="sm" className="h-10 w-full" />
        </div>
        <Skeleton rounded="lg" className="h-14 w-full" />
      </div>

      <div className="flex min-h-0 w-full flex-1 flex-col gap-6 bg-gray-800 p-5 md:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col gap-2">
            <Skeleton rounded="sm" className="h-6 w-32" />
            <Skeleton rounded="sm" className="h-4 w-64" />
          </div>
          <Skeleton rounded="sm" className="h-10 w-56" />
        </div>

        {Array.from({ length: 3 }, (_, index) => (
          <div
            key={`period-${index}`}
            className="flex flex-col overflow-hidden rounded-lg border border-solid border-gray-600"
          >
            <div className="flex items-center justify-between gap-3 border-b border-solid border-gray-600 px-4 py-3">
              <Skeleton rounded="sm" className="h-5 w-24" />
              <Skeleton rounded="sm" className="h-4 w-16" />
            </div>
            <div className="flex flex-col gap-3 px-4 py-3">
              <Skeleton rounded="sm" className="h-5 w-48" />
              <Skeleton rounded="sm" className="h-5 w-40" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
