'use client';

export const Skeleton = ({ className = '' }) => (
  <div className={`animate-pulse bg-dark-700 rounded ${className}`} />
);

export const CardSkeleton = () => (
  <div className="glass p-6 rounded-lg">
    <Skeleton className="h-8 mb-4 w-3/4" />
    <Skeleton className="h-4 mb-3 w-full" />
    <Skeleton className="h-4 mb-3 w-5/6" />
    <Skeleton className="h-10 w-1/2 mt-4" />
  </div>
);

export const ListSkeleton = ({ count = 5 }) => (
  <div className="space-y-4">
    {Array.from({ length: count }).map((_, i) => (
      <CardSkeleton key={i} />
    ))}
  </div>
);
