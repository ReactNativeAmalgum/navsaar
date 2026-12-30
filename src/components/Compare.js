"use client";

import { useState } from "react";
import Image from "next/image";

export default function Compare({ before, after }) {
  const [pos, setPos] = useState(50);
  return (
    <figure className="compare" style={{ "--pos": `${pos}%` }}>
      <div className="compare-frame">
        <Image src={after} alt="Finished render of the café" fill sizes="(max-width: 900px) 100vw, 1200px" />
        <div className="compare-top">
          <Image src={before} alt="Plain 3D model of the same café" fill sizes="(max-width: 900px) 100vw, 1200px" />
        </div>
        <span className="compare-line" aria-hidden="true" />
        <input
          type="range"
          min="0"
          max="100"
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Drag to compare the 3D model with the render"
        />
      </div>
      <figcaption>
        <span>3D model</span>
        <span>Render</span>
      </figcaption>
    </figure>
  );
}
