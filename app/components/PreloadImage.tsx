"use client";

import { preload } from "react-dom";

export default function PreloadImage({ href }: { href: string }) {
  preload(href, { as: "image", fetchPriority: "high" });
  return null;
}
