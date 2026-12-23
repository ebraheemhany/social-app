import Image from "next/image";
import { Play } from "lucide-react";

type Props = {
  post: {
    content: string | null;
    media_url: string | null;
    media_type: string | null;
  };
};

/** Square preview of a post, used in every post grid. Parent sets the size. */
export default function PostTile({ post }: Props) {
  if (post.media_url && post.media_type === "image") {
    return (
      <Image
        src={post.media_url}
        alt={post.content || "Post image"}
        fill
        sizes="(max-width: 768px) 33vw, 240px"
        className="object-cover"
      />
    );
  }

  if (post.media_url && post.media_type === "video") {
    return (
      <>
        <video
          src={post.media_url}
          preload="metadata"
          muted
          className="h-full w-full object-cover"
        />
        <Play
          size={18}
          className="absolute top-2 left-2 fill-white text-white drop-shadow"
        />
      </>
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center bg-surface p-3">
      <p dir="auto" className="line-clamp-4 text-center text-sm text-ink">
        {post.content}
      </p>
    </div>
  );
}
