export const PostSkeleton = () => (
  <div className="card p-4" aria-hidden="true">
    <div className="mb-4 flex items-center gap-3">
      <div className="skeleton size-10 rounded-full" />
      <div className="flex-1">
        <div className="skeleton mb-2 h-3.5 w-32" />
        <div className="skeleton h-3 w-16" />
      </div>
    </div>
    <div className="skeleton mb-2 h-3.5" />
    <div className="skeleton mb-4 h-3.5 w-3/4" />
    <div className="skeleton h-64 rounded-xl" />
  </div>
);
