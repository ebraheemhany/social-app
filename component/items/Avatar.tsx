import Image from "next/image";

type Props = {
  src?: string | null;
  name?: string | null;
  /** Rendered size in pixels */
  size?: number;
  className?: string;
};

// Initials get a stable colour per person, so people without a photo stay recognisable.
const tints = ["#0a72cc", "#0f7a6c", "#b04a2f", "#7a5312", "#3d5a99", "#96406b"];

const tintFor = (name: string) =>
  tints[[...name].reduce((sum, c) => sum + c.charCodeAt(0), 0) % tints.length];

export default function Avatar({ src, name, size = 40, className = "" }: Props) {
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-semibold text-white ${className}`}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.4,
        background: tintFor(name ?? "?"),
      }}
    >
      {src ? (
        <Image
          src={src}
          alt=""
          fill
          sizes={`${size}px`}
          className="object-cover"
        />
      ) : (
        (name?.trim().charAt(0).toUpperCase() ?? "?")
      )}
    </span>
  );
}
