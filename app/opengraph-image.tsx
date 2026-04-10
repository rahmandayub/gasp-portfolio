import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          backgroundColor: "#FFFDF7",
          border: "24px solid #1A1A1A",
        }}
      >
        <div
          style={{
            fontSize: 96,
            fontWeight: 900,
            fontFamily: "sans-serif",
            color: "#1A1A1A",
          }}
        >
          GASP.
        </div>
        <div
          style={{
            fontSize: 36,
            fontFamily: "sans-serif",
            color: "#1A1A1A",
            marginTop: 16,
          }}
        >
          Full Stack Web Developer
        </div>
      </div>
    ),
    { ...size }
  );
}
