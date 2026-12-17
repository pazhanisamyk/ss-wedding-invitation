
"use client";

import React, { useState } from "react";
import Image from "next/image";

interface ImagePlaceholderProps {
  label: string;
  src?: string;
  className?: string;
  variant?: "dark" | "light" | "transparent";
  showLabel?: boolean;
  objectFit?: "cover" | "contain";
  priority?: boolean;
}

export function ImagePlaceholder({
  label,
  src,
  className = "",
  variant = "light",
  showLabel = false,
  objectFit = "cover",
  priority = false,
}: ImagePlaceholderProps) {
  const [imageError, setImageError] = useState(false);

  const variantStyles = {
    dark: "bg-[#1B1917]",
    light: "bg-[#E7E1D6]",
    transparent: "bg-transparent",
  }[variant];

  const showImage = src && !imageError;

  return (
    <div
      role={showImage ? undefined : "img"}
      aria-label={showImage ? undefined : label}
      data-image-placeholder={label}
      className={`relative overflow-hidden select-none ${variantStyles} ${className}`}
    >
      {showImage && (
        <Image
          src={src}
          alt={label}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, 400px"
          onError={() => setImageError(true)}
          className={`${objectFit === "cover"
              ? "object-cover"
              : "object-contain"
            }`}
        />
      )}

      {!showImage && showLabel && (
        <div className="absolute inset-0 flex items-center justify-center p-4 text-center">
          <span
            className={`font-ui text-[10px] uppercase tracking-[0.2em] ${variant === "dark"
                ? "text-white/25"
                : "text-[#7A7267]/60"
              }`}
          >
            {label}
          </span>
        </div>
      )}
    </div>
  );
}
