import { Camera } from "lucide-react";

export function ImagePlaceholder({
  label,
  className = "",
  muted = false,
}: {
  label: string;
  className?: string;
  muted?: boolean;
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed p-6 text-center ${className}`}
      style={{
        background: muted ? "var(--muted)" : "var(--card)",
        borderColor: "var(--border)",
      }}
    >
      <Camera className="h-6 w-6" style={{ color: "var(--muted-foreground)" }} />
      <p className="text-sm font-medium" style={{ color: "var(--muted-foreground)" }}>
        {label}
      </p>
    </div>
  );
}
