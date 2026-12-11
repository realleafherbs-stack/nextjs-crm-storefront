"use client";

import { getImageProps } from "next/image";
import type { ComponentPropsWithoutRef } from "react";

type Props = Omit<ComponentPropsWithoutRef<"img">, "src" | "alt" | "sizes"> & { src: string; alt: string; sizes: string };

export default function OptimizedImg({ src, alt, sizes, ...rest }: Props) {
  let eligible = src.startsWith("/") && !src.startsWith("//");
  if (!eligible) {
    try {
      const url = new URL(src);
      eligible = url.protocol === "https:" && (url.hostname.endsWith(".ducks.co.il") || url.hostname === "app.payper.co.il");
    } catch { /* Leave unsupported sources unchanged. */ }
  }
  if (!eligible) return <img src={src} alt={alt} sizes={sizes} {...rest} />;
  const { props } = getImageProps({ src, alt, width: 1600, height: 1600, sizes, quality: 75 });
  return <img {...rest} alt={alt} src={props.src} srcSet={props.srcSet} sizes={props.sizes} />;
}
