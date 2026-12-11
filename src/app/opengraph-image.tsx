import { ImageResponse } from "next/og";

export const alt = "ScopePilot AI — win better clients, deliver with confidence";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #0a1020 0%, #161a3a 55%, #241a4d 100%)",
          padding: "72px 76px",
          fontFamily: "sans-serif",
          color: "#f6f7fb",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 56,
              height: 56,
              borderRadius: 16,
              background: "linear-gradient(135deg, #6f5be6 0%, #9b5cf0 100%)",
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            S
          </div>
          <div style={{ fontSize: 30, fontWeight: 600, letterSpacing: -0.4 }}>ScopePilot AI</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 74,
              lineHeight: 1.04,
              fontWeight: 700,
              letterSpacing: -2,
              maxWidth: 940,
            }}
          >
            <div style={{ display: "flex" }}>Win better clients.</div>
            <div style={{ display: "flex" }}>Deliver with confidence.</div>
          </div>
          <div style={{ fontSize: 30, lineHeight: 1.35, color: "#b9c1d4", maxWidth: 900 }}>
            Proposals with a counted scope, a priced table and paid revisions.
          </div>
        </div>

        <div style={{ display: "flex", gap: 14, fontSize: 22, color: "#c8c6e4" }}>
          <div
            style={{
              padding: "10px 18px",
              borderRadius: 999,
              border: "1px solid #2f3a58",
              background: "#111a2c",
            }}
          >
            For web designers
          </div>
          <div
            style={{
              padding: "10px 18px",
              borderRadius: 999,
              border: "1px solid #2f3a58",
              background: "#111a2c",
            }}
          >
            Video editors
          </div>
          <div
            style={{
              padding: "10px 18px",
              borderRadius: 999,
              border: "1px solid #2f3a58",
              background: "#111a2c",
            }}
          >
            Creative studios
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
