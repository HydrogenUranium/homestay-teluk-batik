export default function manifest() {
  return {
    name: "Homestay Teluk Batik",
    short_name: "Teluk Batik",
    description: "Two family homestays near Pantai Teluk Batik, Lumut, Perak.",
    start_url: "/",
    display: "standalone",
    background_color: "#FDFCF9",
    theme_color: "#1F5E8E",
    lang: "ms-MY",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
