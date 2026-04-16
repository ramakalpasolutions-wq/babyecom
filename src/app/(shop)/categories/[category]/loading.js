// src/app/(shop)/categories/[category]/loading.js
export default function CategoryLoading() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Skeleton */}
      <div className="h-[400px] bg-gradient-to-r from-pink-200 to-purple-200 animate-pulse relative overflow-hidden">
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
          <div className="w-20 h-20 rounded-full bg-white/30 animate-pulse" />
          <div className="h-10 w-64 bg-white/30 rounded-full animate-pulse" />
          <div className="h-4 w-80 bg-white/20 rounded-full animate-pulse" />
        </div>
      </div>

      {/* Subcategory Pills Skeleton */}
      <div className="bg-white border-b border-gray-100 py-4 px-4">
        <div className="flex gap-3 max-w-7xl mx-auto">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-9 w-24 bg-gray-100 animate-pulse rounded-full flex-shrink-0"
              style={{ animationDelay: `${i * 0.05}s` }}
            />
          ))}
        </div>
      </div>

      {/* Content Skeleton */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Sidebar Skeleton */}
          <div className="w-64 hidden lg:block flex-shrink-0">
            <div className="bg-white rounded-2xl p-6 space-y-6 shadow-sm">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="space-y-3">
                  <div className="h-4 w-24 bg-gray-200 animate-pulse rounded" />
                  {Array.from({ length: 3 }).map((_, j) => (
                    <div key={j} className="h-3 bg-gray-100 animate-pulse rounded" />
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Grid Skeleton */}
          <div className="flex-1">
            {/* Toolbar Skeleton */}
            <div className="h-14 bg-white animate-pulse rounded-2xl mb-6" />

            {/* Product Cards Skeleton */}
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm"
                  style={{ animationDelay: `${i * 0.04}s` }}
                >
                  <div className="h-56 bg-gray-200 animate-pulse" />
                  <div className="p-4 space-y-3">
                    <div className="h-3 bg-gray-200 animate-pulse rounded w-3/4" />
                    <div className="h-3 bg-gray-100 animate-pulse rounded w-1/2" />
                    <div className="h-5 bg-gray-200 animate-pulse rounded w-1/3" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}