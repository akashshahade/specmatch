"use client";

import * as React from "react";
import { createAvatar } from "@dicebear/core";
import { initials, glass } from "@dicebear/collection";
import { cn } from "@/lib/utils";

type AvatarStyle = "initials" | "glass";

/**
 * DiceBear-backed avatar. Deterministic from `seed`.
 * `initials` = quiet monogram; `glass` = colourful sticker-style bubble.
 */
export function Avatar({
  seed,
  name,
  size = 32,
  variant = "initials",
  className,
}: {
  seed: string;
  name?: string;
  size?: number;
  variant?: AvatarStyle;
  className?: string;
}) {
  const uri = React.useMemo(() => {
    if (variant === "glass") {
      return createAvatar(glass, { seed, radius: 50 }).toDataUri();
    }
    return createAvatar(initials, {
      seed,
      backgroundColor: ["0075de", "213183", "2a9d99", "dd5b00", "6b3fa0"],
      fontWeight: 600,
      radius: 50,
    }).toDataUri();
  }, [seed, variant]);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={uri}
      alt={name ? `${name} avatar` : "avatar"}
      width={size}
      height={size}
      className={cn("rounded-full border border-[var(--color-hairline)] object-cover", className)}
      style={{ width: size, height: size }}
    />
  );
}
