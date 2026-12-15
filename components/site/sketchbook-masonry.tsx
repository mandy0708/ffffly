"use client";

import { useMemo, useSyncExternalStore } from "react";
import type { SketchbookMedia } from "@/lib/sketchbook-media";
import { SketchbookMediaCard } from "./sketchbook-media-card";

const GAP_RATIO = 0.02;

const BREAKPOINTS = [
  { query: "(max-width: 720px)", columns: 2 },
  { query: "(max-width: 1080px)", columns: 3 },
];

function getColumnCount() {
  if (typeof window === "undefined") return 4;
  for (const bp of BREAKPOINTS) {
    if (window.matchMedia(bp.query).matches) return bp.columns;
  }
  return 4;
}

function subscribeColumns(update: () => void) {
  const lists = BREAKPOINTS.map(bp => window.matchMedia(bp.query));
  lists.forEach(list => list.addEventListener('change', update));
  return () => lists.forEach(list => list.removeEventListener('change', update));
}

// Greedy "shortest column first" masonry: each image (in upload order) goes
// into whichever column currently has the least accumulated height. Unlike
// CSS multi-column's `balance` fill, this keeps newest items spread across
// the top row instead of letting one tall outlier skew an entire column.
function distributeColumns(images: SketchbookMedia[], columnCount: number) {
  const columns: { image: SketchbookMedia; originalIndex: number }[][] = Array.from(
    { length: columnCount },
    () => [],
  );
  const heights = new Array(columnCount).fill(0);

  images.forEach((image, originalIndex) => {
    let target = 0;
    for (let i = 1; i < columnCount; i++) {
      if (heights[i] < heights[target]) target = i;
    }
    columns[target].push({ image, originalIndex });
    heights[target] += image.height / image.width + GAP_RATIO;
  });

  return columns;
}

export function SketchbookMasonry({ images, onOpen }: { images: SketchbookMedia[]; onOpen: (item: SketchbookMedia) => void }) {
  const columnCount = useSyncExternalStore(subscribeColumns, getColumnCount, () => 4);


  const columns = useMemo(() => distributeColumns(images, columnCount), [images, columnCount]);

  return (
    <div className="sketchbook-masonry">
      {columns.map((column, columnIndex) => (
        <div className="sketchbook-column" key={columnIndex}>
          {column.map(({ image }, index) => (
            <div
              className="sketchbook-item"
              key={image.src}
              style={{
                aspectRatio: `${image.width} / ${image.height}`,
              } as React.CSSProperties}
            >
              <SketchbookMediaCard item={image} eager={index < 3} onOpen={() => onOpen(image)} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
