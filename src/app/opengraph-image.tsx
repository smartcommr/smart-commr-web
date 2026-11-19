import { ImageResponse } from "next/og";

export const alt = "SMART CoMM-R: community mobilization, off paper and on the phone";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "linear-gradient(135deg, #21295c 0%, #171b3d 60%, #1c7293 140%)", color: "white", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="72" height="72" viewBox="0 0 32 32">
            <rect width="32" height="32" rx="8" fill="#ffffff" fillOpacity="0.12" />
            <path d="M9 21.5c1.8 1.6 4 2.5 6.6 2.5 4.6 0 8-3.4 8-8s-3.4-8-8-8c-2.5 0-4.7 1-6.4 2.6" fill="none" stroke="#F4A742" strokeWidth="3" strokeLinecap="round" />
            <circle cx="15.6" cy="16" r="2.6" fill="#fff" />
          </svg>
          <div style={{ fontSize: 40, fontWeight: 800 }}>SMART CoMM-R</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>Community mobilization,</div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, color: "#F4A742" }}>on the phone.</div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#c3cae6" }}>Open source · Works offline · Your server, your data</div>
        </div>
      </div>
    ),
    size,
  );
}
