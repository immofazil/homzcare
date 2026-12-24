"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";
import { gsap } from "gsap";
import Image from "next/image";
import { HiOutlineArrowRight } from "react-icons/hi2";
import "./AccordionGallery.css";

export interface AccordionGalleryItem {
  image: string;
  label?: string;
  link?: string;
  alt?: string;
  description?: string;
}

export type AccordionItem = AccordionGalleryItem;

export interface AccordionGalleryProps {
  items?: AccordionGalleryItem[];
  defaultIndex?: number;
  accentColor?: string;
  overlayColor?: string;
  textColor?: string;
  height?: number;
  gap?: number;
  radius?: number;
  expandRatio?: number;
  orientation?: "horizontal" | "vertical";
  duration?: number;
  ease?: string;
  parallax?: number;
  tilt?: number;
  stagger?: number;
  trigger?: "hover" | "click";
  showLabels?: boolean;
  grayscale?: boolean;
  className?: string;
}

const DEFAULT_ITEMS: AccordionGalleryItem[] = [
  { image: "/generated/svc-home-automation.jpg", label: "Smart Home", link: "/services/home-automation" },
  { image: "/generated/svc-ac.jpg", label: "Air Conditioning", link: "/services/ac-energy-management" },
  { image: "/services/plumbing.jpg", label: "Plumbing", link: "/services/maintenance-support" },
  { image: "/services/electrical.jpg", label: "Electrical", link: "/services/maintenance-support" },
  { image: "/services/handyman.jpg", label: "Handyman", link: "/services/maintenance-support" },
];

export function AccordionGallerySkeleton({
  count = 8,
  height = 460,
  gap = 10,
  radius = 16,
}: {
  count?: number;
  height?: number;
  gap?: number;
  radius?: number;
}) {
  return (
    <div
      className="ag-skeleton-gallery"
      style={
        {
          "--ag-gap": `${gap}px`,
          "--ag-radius": `${radius}px`,
          height: `${height}px`,
        } as React.CSSProperties
      }
      aria-hidden="true"
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={`ag-skeleton-item ${i === 0 ? "ag-skeleton-item--active" : ""}`}
        >
          <div className="ag-panel__skeleton">
            <div className="ag-panel__skeleton-shimmer" />
          </div>
        </div>
      ))}
    </div>
  );
}

export const AccordionGallery: React.FC<AccordionGalleryProps> = ({
  items = DEFAULT_ITEMS,
  defaultIndex = 0,
  accentColor = "#2BA84A",
  overlayColor = "#0B1C38",
  textColor = "#ffffff",
  height = 460,
  gap = 10,
  radius = 16,
  expandRatio = 0.44,
  orientation = "horizontal",
  duration = 0.6,
  ease = "power3.out",
  parallax = 0.5,
  tilt = 8,
  stagger = 0.06,
  trigger = "hover",
  showLabels = true,
  grayscale = true,
  className = "",
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLElement | null)[]>([]);
  const mediaRefs = useRef<(HTMLElement | null)[]>([]);
  const textRefs = useRef<(HTMLElement | null)[]>([]);
  const descRefs = useRef<(HTMLElement | null)[]>([]);
  const linkRefs = useRef<(HTMLElement | null)[]>([]);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const mediaSizeRef = useRef(320);

  const vertical = orientation === "vertical";
  const count = items.length;
  const [active, setActive] = useState(Math.min(Math.max(defaultIndex, 0), count - 1));

  const applyLayout = useCallback(
    (animate: boolean) => {
      const panels = panelRefs.current;
      if (!panels.length) return;

      const r = Math.min(Math.max(expandRatio, 0.2), 0.9);
      const grow = count > 1 ? (r * (count - 1)) / (1 - r) : 1;
      const mediaSize = mediaSizeRef.current;

      tlRef.current?.kill();
      const dur = animate ? duration : 0;
      const tl = gsap.timeline({ defaults: { overwrite: "auto" } });

      panels.forEach((panel, i) => {
        if (!panel) return;
        const isActive = i === active;
        const media = mediaRefs.current[i];
        const text = textRefs.current[i];
        const desc = descRefs.current[i];
        const link = linkRefs.current[i];

        const rot = isActive ? 0 : i < active ? tilt : -tilt;
        const rotProp = vertical ? { rotateX: -rot } : { rotateY: rot };

        tl.to(
          panel,
          {
            flexGrow: isActive ? grow : 1,
            "--ag-dim": isActive ? 0 : 0.35,
            ...rotProp,
            duration: dur,
            ease,
          },
          0
        );

        if (media) {
          const drift = Math.max(-1.5, Math.min(1.5, active - i));
          const shift = drift * parallax * mediaSize * 0.06;
          const gray = grayscale ? (isActive ? 0 : 1) : 0;
          tl.to(
            media,
            {
              xPercent: -50,
              yPercent: -50,
              x: vertical ? 0 : isActive ? 0 : shift,
              y: vertical ? (isActive ? 0 : shift) : 0,
              "--ag-gray": gray,
              duration: dur,
              ease,
            },
            0
          );
        }

        if (showLabels && text) {
          const textElements = [text, desc, link].filter(Boolean);
          if (isActive) {
            tl.to(
              textElements,
              {
                opacity: 1,
                x: 0,
                duration: dur,
                ease,
                stagger: animate ? stagger : 0,
              },
              0
            );
          } else {
            tl.to(textElements, { opacity: 0, x: -14, duration: dur * 0.6, ease }, 0);
          }
        }
      });

      tlRef.current = tl;
    },
    [
      active,
      count,
      expandRatio,
      duration,
      ease,
      vertical,
      tilt,
      parallax,
      grayscale,
      showLabels,
      stagger,
    ]
  );

  // Measure container size without tearing down ResizeObserver on every hover
  const applyLayoutRef = useRef(applyLayout);
  useEffect(() => {
    applyLayoutRef.current = applyLayout;
  }, [applyLayout]);

  const hasMeasuredRef = useRef(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      const total = vertical ? rect.height : rect.width;
      const usable = Math.max(total - gap * (count - 1), 120);
      const size = Math.max(140, usable * Math.min(Math.max(expandRatio, 0.2), 0.9) * 1.22);
      mediaSizeRef.current = size;
      el.style.setProperty("--ag-media-size", `${size}px`);
      if (!hasMeasuredRef.current) {
        hasMeasuredRef.current = true;
        applyLayoutRef.current(false);
      } else {
        applyLayoutRef.current(true);
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [gap, count, expandRatio, vertical]);

  useEffect(() => {
    if (!hasMeasuredRef.current) return;
    applyLayout(true);
  }, [applyLayout]);

  useEffect(
    () => () => {
      tlRef.current?.kill();
    },
    []
  );

  const handleEnter = (i: number) => {
    if (trigger === "hover") setActive(i);
  };

  const handleClick = (i: number, e: React.MouseEvent) => {
    if (i !== active) {
      e.preventDefault();
      setActive(i);
    }
  };

  const handleKeyDown = (i: number, e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i + 1) % count);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i - 1 + count) % count);
    }
  };

  return (
    <div
      ref={rootRef}
      className={`accordion-gallery${vertical ? " accordion-gallery--vertical" : ""}${
        className ? ` ${className}` : ""
      }`}
      style={
        {
          "--ag-accent": accentColor,
          "--ag-overlay": overlayColor,
          "--ag-text": textColor,
          "--ag-gap": `${gap}px`,
          "--ag-radius": `${radius}px`,
          height: vertical ? `${Math.round(height * 1.6)}px` : `${height}px`,
        } as React.CSSProperties
      }
      role="list"
      aria-label="Image accordion gallery"
    >
      {items.map((item, i) => {
        const isActive = i === active;
        const Tag = item.link ? "a" : "div";

        return (
          <Tag
            key={i}
            ref={(el: HTMLElement | null) => {
              panelRefs.current[i] = el;
            }}
            className={`ag-panel${isActive ? " ag-panel--active" : ""}`}
            style={{ borderRadius: `${radius}px` }}
            href={item.link || undefined}
            onClick={(e) => handleClick(i, e)}
            onMouseEnter={() => handleEnter(i)}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") handleEnter(i);
            }}
            onFocus={() => setActive(i)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            role="listitem"
            tabIndex={0}
            aria-current={isActive ? "true" : undefined}
            aria-label={item.label}
          >
            <span className="ag-panel__frame">
              {/* Background Fallback Layer in case image is loading or unavailable */}
              <span className="ag-panel__skeleton" aria-hidden="true">
                <span className="ag-panel__skeleton-shimmer" />
              </span>

              {/* Full Panel Media Image (Primary) */}
              <span
                className="ag-panel__media"
                ref={(el: HTMLElement | null) => {
                  mediaRefs.current[i] = el;
                }}
              >
                <Image
                  src={item.image}
                  alt={item.alt || item.label || ""}
                  fill
                  sizes="(max-width: 768px) 100vw, 600px"
                  className="object-cover"
                  loading={i === defaultIndex ? undefined : "eager"}
                  priority={i === defaultIndex}
                  draggable={false}
                />
              </span>
              <span className="ag-panel__overlay" aria-hidden="true" />
            </span>
            {showLabels && (
              <span className="ag-panel__label" aria-hidden="true">
                <span className="ag-panel__content">
                  <span
                    className="ag-panel__text"
                    ref={(el: HTMLElement | null) => {
                      textRefs.current[i] = el;
                    }}
                  >
                    {item.label}
                  </span>
                  {item.description && (
                    <span
                      className="ag-panel__desc"
                      ref={(el: HTMLElement | null) => {
                        descRefs.current[i] = el;
                      }}
                    >
                      {item.description}
                    </span>
                  )}
                  {item.link && (
                    <span
                      className="ag-panel__link-text"
                      ref={(el: HTMLElement | null) => {
                        linkRefs.current[i] = el;
                      }}
                    >
                      <span>Learn more</span>
                      <HiOutlineArrowRight className="h-3.5 w-3.5" />
                    </span>
                  )}
                </span>
              </span>
            )}
          </Tag>
        );
      })}
    </div>
  );
};

export default AccordionGallery;
