import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#ffffff",
          color: "#1a1a1a",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 4, color: "#5c5c5c" }}>PEARL STREET PROOF ROOM</div>
        <div style={{ fontSize: 84, marginTop: 16 }}>Sentence Rule</div>
        <div style={{ width: 180, height: 6, background: "#c8102e", marginTop: 18 }} />
        <div style={{ fontSize: 32, marginTop: 28, maxWidth: 860 }}>
          Two rules. A closing mark, and no two spaces in a row.
        </div>
      </div>
    ),
    size,
  );
}
