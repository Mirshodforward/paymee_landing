import type { ReactNode } from "react";
import { Picture } from "@/components/ui/picture";
import { frameImage } from "@/lib/phone-images";

/** iPhone 18 Pro Max korpusi. Ichidagi narsa ekran o'rnida ko'rinadi. */
export function PhoneFrame({ children, sizes = "330px" }: { children: ReactNode; sizes?: string }) {
  return (
    <div className="tel">
      <div className="tel-screen">{children}</div>
      <Picture {...frameImage} alt="" sizes={sizes} className="tel-frame" />
    </div>
  );
}
