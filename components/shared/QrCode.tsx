import QRCode from "qrcode";
import { cn } from "@/lib/cn";

/** QR kod kao vektor (SVG) – oštar u svakoj veličini i u štampi. */
export async function QrCode({
  value,
  size = 24,
  color = "#1a251d",
  className,
}: {
  value: string;
  size?: number;
  color?: string;
  className?: string;
}) {
  const svg = await QRCode.toString(value, {
    type: "svg",
    margin: 0,
    errorCorrectionLevel: "M",
    color: { dark: color, light: "#0000" },
  });
  return (
    <div
      className={cn("[&>svg]:h-full [&>svg]:w-full", className)}
      style={{ width: `${size}mm`, height: `${size}mm` }}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
