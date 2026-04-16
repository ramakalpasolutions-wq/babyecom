// src/app/search/loading.js
export default function SearchLoading() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Skeleton */}
      <div className="bg-gradient-to-r from-pink-50 to-purple-50 border-b border-gray-100 py-8">
        <div className="container mx-auto px-4">
          <div className="h-4 w-48 bg-gray-200 animate-pulse rounded-full mb-4" />
          <div className="h-8 w-80 bg-gray-200 animate-pulse rounded-full mb-4" />
          <div className="h-14 max-w-2xl bg-white animate-pulse rounded-2xl shadow-sm" />
        </div>
      </div>

      {/* Content Skeleton */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <div className="w-64 hidden lg:block flex-shrink-0">
            <div className="bg-white rounded-2xl p-6 space-y-4 shadow-sm">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="space-y-2">
                  <div className="h-4 w-20 bg-gray-200 animate-pulse rounded" />
                  <div className="h-3 bg-gray-100 animate-pulse rounded" />
                  <div className="h-3 bg-gray-100 animate-pulse rounded w-3/4" />
                </div>
              ))}
            </div>
          </div>

          {/* Grid */}
          <div className="flex-1">
            <div className="h-14 bg-white animate-pulse rounded-2xl mb-6" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm">
                  <div className="h-52 bg-gray-200 animate-pulse" />
                  <div className="p-4 space-y-2">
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