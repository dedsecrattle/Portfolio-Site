import { ImageResponse } from "next/og";
import { profile, siteUrl } from "@/lib/data";

export const dynamic = "force-static";

export function GET() {
  const sticker = {
    border: "4px solid #101010",
    boxShadow: "8px 8px #101010",
    padding: "10px 22px",
  };
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        background: "#fbf7ec",
        color: "#101010",
        padding: 72,
      }}
    >
      <div style={{ ...sticker, background: "white", fontSize: 31 }}>prabhat@singapore:~$ whoami</div>
      <div style={{ fontSize: 108, marginTop: 42 }}>{profile.name.toUpperCase()}</div>
      <div style={{ ...sticker, background: "#a3e635", fontSize: 43, marginTop: 18 }}>{profile.tagline}</div>
      <div style={{ display: "flex", alignItems: "center", marginTop: 65, fontSize: 32 }}>
        {["#ff90e8", "#7dd3fc", "#fde047"].map((background) => (
          <div
            key={background}
            style={{ width: 23, height: 23, background, border: "3px solid black", marginRight: 14 }}
          />
        ))}
        {new URL(siteUrl).hostname}
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
