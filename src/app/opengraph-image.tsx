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
          background: "linear-gradient(135deg, #101312 0%, #191d1b 55%, #1d211f 100%)",
          padding: "72px 76px",
          fontFamily: "sans-serif",
          color: "#f6f7fb",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              width: 56,
              height: 56,
              borderRadius: 15,
              background: "#24483d",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ display: "flex", height: 26, width: 26, position: "relative" }}>
              <div style={{ position: "absolute", left: 0, top: 0, height: 9, width: 9, borderLeft: "4px solid #ffffff", borderTop: "4px solid #ffffff", borderTopLeftRadius: 3 }} />
              <div style={{ position: "absolute", right: 0, top: 0, height: 9, width: 9, borderRight: "4px solid #ffffff", borderTop: "4px solid #ffffff", borderTopRightRadius: 3 }} />
              <div style={{ position: "absolute", left: 0, bottom: 0, height: 9, width: 9, borderLeft: "4px solid #ffffff", borderBottom: "4px solid #ffffff", borderBottomLeftRadius: 3 }} />
              <div style={{ position: "absolute", right: 0, bottom: 0, height: 9, width: 9, borderRight: "4px solid #ffffff", borderBottom: "4px solid #ffffff", borderBottomRightRadius: 3 }} />
              <div style={{ position: "absolute", left: 10, top: 10, height: 6, width: 6, borderRadius: 999, background: "#ffffff" }} />
            </div>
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
          <div style={{ fontSize: 30, lineHeight: 1.35, color: "#b7bdb9", maxWidth: 900 }}>
            Proposals with a counted scope, a priced table and paid revisions.
          </div>
        </div>

        <div style={{ display: "flex", gap: 14, fontSize: 22, color: "#c9d3cc" }}>
          <div
            style={{
              padding: "10px 18px",
              borderRadius: 999,
              border: "1px solid #2a2f2c",
              background: "#141917",
            }}
          >
            For web designers
          </div>
          <div
            style={{
              padding: "10px 18px",
              borderRadius: 999,
              border: "1px solid #2a2f2c",
              background: "#141917",
            }}
          >
            Video editors
          </div>
          <div
            style={{
              padding: "10px 18px",
              borderRadius: 999,
              border: "1px solid #2a2f2c",
              background: "#141917",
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
