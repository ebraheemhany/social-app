import { useEffect, useRef } from "react";

/** Put the returned ref on an element after a list: the next page loads
 *  `margin` pixels before that element comes into view. */
export const useLoadMore = (
  enabled: boolean,
  loadMore: () => void,
  margin = 0,
) => {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled || !endRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && loadMore(),
      { rootMargin: `${margin}px` },
    );
    observer.observe(endRef.current);
    return () => observer.disconnect();
  }, [enabled, loadMore, margin]);

  return endRef;
};
