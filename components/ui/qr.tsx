import type { QrCode } from "@/lib/qr-codes";

/** Oq kafelda QR kod. Atrofidagi 4 modullik bo'sh joy skaner uchun shart. */
export function Qr({ code, label, className }: { code: QrCode; label: string; className?: string }) {
  const n = code.size + 8;
  return (
    <svg
      className={`qr${className ? ` ${className}` : ""}`}
      viewBox={`0 0 ${n} ${n}`}
      role="img"
      aria-label={label}
      shapeRendering="crispEdges"
    >
      <rect width={n} height={n} rx={3} fill="#fff" shapeRendering="auto" />
      <path d={code.path} transform="translate(4 4)" fill="#070b1e" />
    </svg>
  );
}
