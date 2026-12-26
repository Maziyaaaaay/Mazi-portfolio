import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Same "M" mark as icon.svg, on a full-bleed square for iOS. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#080808",
        }}
      >
        <svg width="180" height="180" viewBox="0 0 64 64">
          <path
            d="M14 48 V18 L26 36 L32 26 L38 36 L50 18 V48"
            fill="none"
            stroke="#C8A96E"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
    size
  );
}
