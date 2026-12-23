import { ImageResponse } from "next/og";

export const alt = "Mati ur Rehman — Senior Frontend Developer & Team Lead";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const tags = ["React", "Next.js", "TypeScript", "Node.js"];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 90px",
          background: "radial-gradient(circle at 85% 15%, #8b6cff55, transparent 55%), radial-gradient(circle at 10% 95%, #22d3ee33, transparent 50%), #07060f",
          color: "#f3f1ff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 40 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(135deg, #8b6cff, #22d3ee)",
              color: "#07060f",
              fontSize: 34,
              fontWeight: 800,
            }}
          >
            MR
          </div>
          <div style={{ fontSize: 30, color: "#a5a0c4" }}>matiurrehman.vercel.app</div>
        </div>
        <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.05 }}>Mati ur Rehman</div>
        <div
          style={{
            fontSize: 44,
            fontWeight: 700,
            marginTop: 14,
            backgroundImage: "linear-gradient(100deg, #8b6cff, #22d3ee)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          Senior Frontend Developer & Team Lead
        </div>
        <div style={{ display: "flex", gap: 14, marginTop: 44 }}>
          {tags.map((t) => (
            <div key={t} style={{ fontSize: 26, padding: "10px 22px", border: "2px solid #27233f", borderRadius: 999, color: "#f3f1ff" }}>
              {t}
            </div>
          ))}
          <div style={{ fontSize: 26, padding: "10px 22px", color: "#a5a0c4" }}>· Lahore, Pakistan</div>
        </div>
      </div>
    ),
    size,
  );
}
