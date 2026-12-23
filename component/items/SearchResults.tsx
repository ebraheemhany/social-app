import { useI18n } from "@/context/LangContext";
import Link from "next/link";
import { Heart, MessageCircle, SearchX } from "lucide-react";
import Avatar from "./Avatar";
import EmptyState from "./EmptyState";
import { textDir } from "@/lib/textDir";

type FoundUser = {
  id: number;
  username: string;
  bio?: string | null;
  avatar_url?: string | null;
  profile_image?: string | null;
};

type FoundPost = {
  id: number;
  content: string | null;
  likes_count: number;
  comments_count: number;
};

type Props = {
  users: FoundUser[];
  posts: FoundPost[];
  loading: boolean;
  query: string;
  saveSearch: (term: string) => void;
};

const SearchResults = ({ users, posts, loading, query, saveSearch }: Props) => {
  const { t } = useI18n();
  if (loading) {
    return (
      <div className="flex flex-col gap-3">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="skeleton h-16 rounded-2xl" />
        ))}
      </div>
    );
  }

  if (!users.length && !posts.length) {
    return (
      <div className="card">
        <EmptyState
          icon={SearchX}
          title={t("No results for “{query}”", { query })}
          hint="Check the spelling, or try a shorter word."
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {users.length > 0 && (
        <section>
          <h2 className="mb-2 font-semibold">{t("People")}</h2>
          <div className="card divide-y divide-line overflow-hidden">
            {users.map((user) => (
              <Link
                key={user.id}
                href={`/OuherProfile/${user.id}`}
                onClick={() => saveSearch(user.username)}
                className="flex items-center gap-3 p-3 transition-colors hover:bg-raised"
              >
                <Avatar
                  src={user.profile_image ?? user.avatar_url}
                  name={user.username}
                  size={42}
                />
                <span className="min-w-0">
                  <span
                    dir="auto"
                    className="block truncate text-start text-sm font-semibold"
                  >
                    {user.username}
                  </span>
                  {user.bio && (
                    <span
                      dir="auto"
                      className="block truncate text-start text-sm text-mute"
                    >
                      {user.bio}
                    </span>
                  )}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {posts.length > 0 && (
        <section>
          <h2 className="mb-2 font-semibold">{t("Posts")}</h2>
          <div className="card divide-y divide-line overflow-hidden">
            {posts.map((post) => (
              <Link
                key={post.id}
                href={`/posts/${post.id}`}
                onClick={() => saveSearch(query)}
                dir={textDir(post.content)}
                className="block p-4 transition-colors hover:bg-raised"
              >
                <p className="line-clamp-3 text-[15px]">
                  {post.content || t("Photo or video")}
                </p>
                <p className="mt-2 flex gap-4 text-xs text-mute tabular-nums">
                  <span className="flex items-center gap-1">
                    <Heart size={14} /> {post.likes_count}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle size={14} /> {post.comments_count}
                  </span>
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default SearchResults;
