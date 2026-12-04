"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  alt: string;
  expected: string;
  sizes: string;
  className?: string;
  eager?: boolean;
};

export default function AssetImage({ src, alt, expected, sizes, className = "", eager = false }: Props) {
  const ref = useRef<HTMLImageElement>(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const img = ref.current;
    if (img && img.loading !== "lazy" && img.complete && img.naturalWidth === 0) setMissing(true);
  }, []);

  if (missing) {
    return (
      <div className={`absolute inset-0 flex flex-col items-center justify-center gap-2 bg-graphite p-6 text-center ${className}`}>
        <span className="text-label text-steel">Waiting for asset</span>
        <span className="text-spec text-bone">{expected}</span>
      </div>
    );
  }

  return (
    <Image
      ref={ref}
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      draggable={false}
      onError={() => setMissing(true)}
      className={`object-cover select-none ${className}`}
    />
  );
}
