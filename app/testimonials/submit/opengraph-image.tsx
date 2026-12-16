import { ImageResponse } from "next/og";

export const alt =
  "Share your experience working with Lukwago Joel";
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
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(circle at 85% 10%, #f1e8ff 0, transparent 30%), #f7f7f5",
          color: "#111111",
          fontFamily: "Arial, sans-serif",
          padding: 48,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            border: "1px solid #e4e4e1",
            borderRadius: 28,
            background: "#ffffff",
            padding: "48px 56px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: 22,
              fontWeight: 600,
              letterSpacing: "-0.5px",
            }}
          >
            <span>Lukwago Joel</span>
            <span
              style={{
                border: "1px solid #e5e5e5",
                borderRadius: 999,
                color: "#666666",
                fontSize: 16,
                fontWeight: 500,
                padding: "10px 18px",
              }}
            >
              A quick note
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div
              style={{
                color: "#8b5cf6",
                fontSize: 64,
                fontWeight: 700,
                height: 52,
                lineHeight: 1,
              }}
            >
              “
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: 68,
                fontWeight: 700,
                letterSpacing: "-3px",
                lineHeight: 1.05,
              }}
            >
              Share your
              <br />
              experience.
            </div>
            <div
              style={{
                color: "#666666",
                fontSize: 25,
                lineHeight: 1.4,
              }}
            >
              A few words about working together mean a lot.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              color: "#777777",
              fontSize: 18,
            }}
          >
            <span>Open the form to leave a testimonial</span>
            <span style={{ color: "#111111", fontWeight: 600 }}>
              lukwagojoel.com
            </span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
