import { ImageResponse } from "next/og";

export const alt = "Olimjon Murtazoyev, Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          color: "#f9fafb",
          backgroundColor: "#1d4ed8",
        }}
      >
        <div style={{ width: 96, height: 8, borderRadius: 4, backgroundColor: "#ffffff" }} />
        <div style={{ marginTop: 40, fontSize: 88 }}>Olimjon Murtazoyev</div>
        <div style={{ marginTop: 12, fontSize: 48, color: "#dbeafe" }}>Full-Stack Developer</div>
        <div style={{ marginTop: 40, fontSize: 32, color: "#dbeafe" }}>
          Node.js · React / Next.js · PostgreSQL
        </div>
      </div>
    ),
    size
  );
}
