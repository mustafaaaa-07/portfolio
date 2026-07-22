"use client";

/* eslint-disable @next/next/no-img-element */

import { useRef } from "react";

interface ExpandableEvidenceProps {
  label: string;
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
  fullSrc?: string;
  fullWidth?: number;
  fullHeight?: number;
}

export function ExpandableEvidence({
  label,
  src,
  alt,
  caption,
  width,
  height,
  fullSrc,
  fullWidth,
  fullHeight,
}: ExpandableEvidenceProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const expandedSrc = fullSrc ?? src;
  const expandedWidth = fullWidth ?? width;
  const expandedHeight = fullHeight ?? height;

  return (
    <figure className="case-evidence">
      <button
        className="case-evidence__trigger"
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-label={`Enlarge ${label}`}
      >
        <span className="case-evidence__media">
          <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
        </span>
        <span className="case-evidence__expand" aria-hidden="true">Enlarge ↗</span>
      </button>
      <figcaption>
        <strong>{label}</strong>
        {caption && <p>{caption}</p>}
      </figcaption>

      <dialog
        className="evidence-lightbox"
        ref={dialogRef}
        aria-label={label}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
      >
        <button className="evidence-lightbox__close" type="button" onClick={() => dialogRef.current?.close()}>
          Close ×
        </button>
        <div className="evidence-lightbox__image">
          <img src={expandedSrc} alt={alt} width={expandedWidth} height={expandedHeight} decoding="async" />
        </div>
      </dialog>
    </figure>
  );
}
