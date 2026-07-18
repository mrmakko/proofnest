import { ImageResponse } from "next/og"

export const alt = "Proofnest - Verify Evidence. Preserve Decisions. Build Trust."
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        background: "#ffffff",
        color: "#09090b",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        border: "18px solid #09090b",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", fontSize: 34, fontWeight: 700 }}>
        <div style={{ width: 36, height: 36, border: "6px solid #09090b", borderRadius: 12, marginRight: 18 }} />
        Proofnest
      </div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 72, fontWeight: 800, letterSpacing: "-3px", lineHeight: 1.05 }}>
        <div>Verify Evidence.</div>
        <div>Preserve Decisions.</div>
        <div>Build Trust.</div>
      </div>
      <div style={{ fontSize: 25, color: "#52525b" }}>Independent, evidence-based verification with tamper-evident decisions</div>
    </div>,
    size,
  )
}
