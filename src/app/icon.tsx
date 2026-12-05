import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          background: "#ffffff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: 6,
        }}
      >
        <div style={{ height: 2, width: 18, background: "#1a1a1a", marginBottom: 4 }} />
        <div style={{ height: 3, width: 16, background: "#c8102e" }} />
      </div>
    ),
    size,
  );
}
