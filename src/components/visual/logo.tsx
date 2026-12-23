import Image from "next/image";
import { site } from "@/config/site";

/** Official Balaka Express logo. `light` is the version for dark backgrounds. */
export function Logo({ light = false, className = "h-11 md:h-13" }: { light?: boolean; className?: string }) {
  return (
    <Image
      src={light ? "/brand/logo-light.svg" : "/brand/logo.svg"}
      alt={site.name}
      width={416}
      height={214}
      unoptimized
      loading="eager"
      className={`w-auto ${className}`}
    />
  );
}
