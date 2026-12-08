import { ImageResponse } from "next/og";
import { personalData } from "@/data/personalData";

export const alt = `${personalData.fullName}: Software Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg,#000 55%,#0b3d1f)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 28, color: "#1DB954", letterSpacing: 4 }}>IAMATIK.ME</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.05 }}>{personalData.fullName}</div>
          <div style={{ fontSize: 40, marginTop: 16, color: "#cfcfcf" }}>
            Full-stack Software Engineer · Next.js · NestJS · PostgreSQL
          </div>
        </div>
        <div style={{ display: "flex", gap: 40, fontSize: 30, color: "#1DB954" }}>
          <span>43.7k users</span>
          <span>2,490+ bookings</span>
          <span>৳10M in 2 days</span>
        </div>
      </div>
    ),
    size,
  );
}
