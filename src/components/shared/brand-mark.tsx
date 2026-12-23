import { ScanFace } from "lucide-react";

import { cn } from "@/lib/utils";

function BrandMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "flex size-9 shrink-0 items-center justify-center rounded-lg bg-leaf text-forest",
        className
      )}
    >
      <ScanFace className="size-5" strokeWidth={2} aria-hidden />
    </span>
  );
}

export { BrandMark };
