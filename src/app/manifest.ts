import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Khôi Minh Eye Clinic",
    short_name: "Khôi Minh",
    description: "Chăm sóc mắt tận tâm tại Hà Nội.",
    start_url: "/",
    display: "standalone",
    background_color: "#F4F6F5",
    theme_color: "#082526",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
