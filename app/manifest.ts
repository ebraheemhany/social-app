import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Yalla Book",
    short_name: "Yalla Book",
    description: "Social media platform",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0b63ce",
    icons: [
      {
        src: "/icon/mark.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
