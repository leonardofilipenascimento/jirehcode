import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "JirehCode – Desenvolvimento de Sites e Sistemas Web em Salvador";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #080D1A 0%, #0F1629 50%, #080D1A 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Grid pattern */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* Glow top-left */}
        <div
          style={{
            position: "absolute",
            top: -80,
            left: -80,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "rgba(59,130,246,0.15)",
            filter: "blur(80px)",
          }}
        />
        {/* Glow bottom-right */}
        <div
          style={{
            position: "absolute",
            bottom: -80,
            right: -80,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "rgba(139,92,246,0.15)",
            filter: "blur(80px)",
          }}
        />

        {/* Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
            position: "relative",
            padding: "0 80px",
            textAlign: "center",
          }}
        >
          {/* Badge */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              border: "1px solid rgba(59,130,246,0.4)",
              background: "rgba(59,130,246,0.1)",
              color: "#93c5fd",
              fontSize: 18,
              fontWeight: 600,
              padding: "8px 20px",
              borderRadius: 999,
            }}
          >
            Desenvolvimento Web Profissional · Salvador, BA
          </div>

          {/* Title */}
          <div
            style={{
              fontSize: 72,
              fontWeight: 900,
              color: "white",
              lineHeight: 1.1,
            }}
          >
            Jireh
            <span
              style={{
                background: "linear-gradient(90deg, #3b82f6, #8b5cf6)",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}
            >
              Code
            </span>
          </div>

          {/* Subtitle */}
          <div
            style={{
              fontSize: 28,
              color: "#9ca3af",
              maxWidth: 800,
              lineHeight: 1.4,
            }}
          >
            Sites, landing pages e sistemas web sob medida que geram resultados reais para o seu negócio.
          </div>

          {/* CTA pill */}
          <div
            style={{
              marginTop: 8,
              background: "linear-gradient(90deg, #2563eb, #7c3aed)",
              color: "white",
              fontSize: 22,
              fontWeight: 700,
              padding: "14px 36px",
              borderRadius: 14,
            }}
          >
            jirehcode.com.br
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
