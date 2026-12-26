import Link from "next/link";
import Avatar from "./Avatar";

type Props = {
  person: {
    id: number;
    username: string;
    profile_image: string | null;
    bio: string | null;
  };
  onOpen?: () => void;
  children?: React.ReactNode;
};

/** One person in a list, with an action at the end of the row. */
export default function PersonRow({ person, onOpen, children }: Props) {
  return (
    <li className="flex items-center gap-3 p-3 sm:px-4">
      <Link
        href={`/OuherProfile/${person.id}`}
        onClick={onOpen}
        className="flex min-w-0 flex-1 items-center gap-3"
      >
        <Avatar src={person.profile_image} name={person.username} size={50} />
        <span className="min-w-0">
          <span className="block truncate font-semibold">
            <bdi>{person.username}</bdi>
          </span>
          {person.bio && (
            <span className="block truncate text-sm text-mute">
              <bdi>{person.bio}</bdi>
            </span>
          )}
        </span>
      </Link>
      {children}
    </li>
  );
}
