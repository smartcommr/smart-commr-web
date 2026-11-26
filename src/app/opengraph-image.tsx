import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "SMART CoMM-R: community mobilization, off paper and on the phone";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Read at build time so the image stays static.
async function logoDataUrl() {
  "use cache";
  return `data:image/png;base64,${(await readFile(join(process.cwd(), "src/assets/brand/logo-white.png"))).toString("base64")}`;
}

export default async function OpengraphImage() {
  const logo = await logoDataUrl();
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "linear-gradient(135deg, #21295c 0%, #171b3d 60%, #1c7293 140%)", color: "white", fontFamily: "sans-serif" }}>
        <img src={logo} width={400} height={120} alt="" />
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
