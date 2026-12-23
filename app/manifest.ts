import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Mati ur Rehman — Senior Frontend Developer & Team Lead",
    short_name: "Mati ur Rehman",
    description: "Portfolio of Mati ur Rehman, senior frontend developer and team lead in Lahore.",
    start_url: "/",
    display: "standalone",
    background_color: "#07060f",
    theme_color: "#07060f",
    icons: [
      { src: "/icon", sizes: "32x32", type: "image/png" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
