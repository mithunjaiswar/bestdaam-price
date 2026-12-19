"use client";

import { useEffect, useRef, useState } from "react";

export default function ProductImage({ src, alt, className = "", loading = "lazy", ...props }) {
  const [failed, setFailed] = useState(false);
  const imageRef = useRef(null);

  useEffect(() => {
    const image = imageRef.current;
    if (image?.complete && image.naturalWidth === 0) setFailed(true);
  }, [src]);

  if (!src || failed) {
    return <div className={`product-image-fallback ${className}`} role="img" aria-label={`${alt || "Product"} image unavailable`} {...props}>
      <span aria-hidden="true">PV</span>
      <small>Image unavailable</small>
    </div>;
  }

  return <img ref={imageRef} src={src} alt={alt || ""} className={className} loading={loading} onError={() => setFailed(true)} {...props} />;
}
