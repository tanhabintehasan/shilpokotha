import React, { useState } from "react";
export default function ProductZoom({ image }) {
  const [zoom, setZoom] = useState(false);
  return <button type="button" className="block w-full overflow-hidden rounded-lg cursor-zoom-in" aria-label={zoom ? "Zoom out" : "Zoom in"} aria-pressed={zoom} onClick={() => setZoom(!zoom)}><img className={`w-full object-contain transition-transform duration-300 ${zoom ? "scale-150" : ""}`} src={image} alt="Product detail" /></button>;
}
