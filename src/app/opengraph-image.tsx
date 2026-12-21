import { ImageResponse } from "next/og";
import { hero } from "@/content/hero";
import { site } from "@/content/site";

export const alt = `${site.name}: ${hero.title} ${hero.titleLight}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Link preview image, generated once at build time. */
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        color: "#fff",
        backgroundColor: "#000",
        backgroundImage:
          "linear-gradient(115deg, #000 45%, #2a0b52 75%, #0f5a44 100%)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 40 }}>
        <svg width="48" height="48" viewBox="0 0 24 24">
          <path d="M11 2v13L3 22z" fill="#ca9ff5" />
          <path d="M13 2v13l8 7z" fill="#55e9ab" />
        </svg>
        {site.name}
      </div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 96, lineHeight: 1.1 }}>
        <span>{hero.title}</span>
        <span style={{ color: "#ababba" }}>{hero.titleLight}</span>
      </div>
      <div style={{ display: "flex", fontSize: 26, color: "#ababba" }}>{site.notice}</div>
    </div>,
    size,
  );
}
