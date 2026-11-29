"use client";
import React, { useEffect, useRef, useState } from "react";
import { getTemplateComponent } from "./TemplateRegistry";
import { TemplateItem } from "./types/TemplateItem";

export const SAMPLE_PREVIEW_ITEMS: TemplateItem[] = [
  {
    id: "sample-1",
    name: "Blinding Lights",
    imageUrl: "https://i.scdn.co/image/ab67616d0000b2738863bc11d2aa12b54f5aeb36",
    type: "track",
    artists: ["The Weeknd"],
    duration: "3:20",
  },
  {
    id: "sample-2",
    name: "As It Was",
    imageUrl: "https://i.scdn.co/image/ab67616d0000b27382ce362511fb3d9dda6578ee",
    type: "track",
    artists: ["Harry Styles"],
    duration: "2:47",
  },
  {
    id: "sample-3",
    name: "Bad Guy",
    imageUrl: "https://i.scdn.co/image/ab67616d0000b27350a3147b4edd7701a876c6ce",
    type: "track",
    artists: ["Billie Eilish"],
    duration: "3:14",
  },
  {
    id: "sample-4",
    name: "Levitating",
    imageUrl: "https://i.scdn.co/image/ab67616d0000b2734aa538a481e67131c214135a",
    type: "track",
    artists: ["Dua Lipa"],
    duration: "3:23",
  },
  {
    id: "sample-5",
    name: "Heat Waves",
    imageUrl: "https://i.scdn.co/image/ab67616d0000b273ab9d1ae18b640b7b0ce390d4",
    type: "track",
    artists: ["Glass Animals"],
    duration: "3:58",
  },
  {
    id: "sample-6",
    name: "Anti-Hero",
    imageUrl: "https://i.scdn.co/image/ab67616d0000b273bb54dde68cd23e2a268ae0f5",
    type: "track",
    artists: ["Taylor Swift"],
    duration: "3:20",
  },
  {
    id: "sample-7",
    name: "Shape of You",
    imageUrl: "https://i.scdn.co/image/ab67616d0000b273ba5db46f4b838ef6027e6f96",
    type: "track",
    artists: ["Ed Sheeran"],
    duration: "3:53",
  },
  {
    id: "sample-8",
    name: "Someone Like You",
    imageUrl: "https://i.scdn.co/image/ab67616d0000b2737e7e5dd9d1ab19fcded8a17f",
    type: "track",
    artists: ["Adele"],
    duration: "4:45",
  },
  {
    id: "sample-9",
    name: "Stay",
    imageUrl: "https://i.scdn.co/image/ab67616d0000b273aed1660585c1e3c9ffb50b6a",
    type: "track",
    artists: ["The Kid LAROI", "Justin Bieber"],
    duration: "2:21",
  },
  {
    id: "sample-10",
    name: "Industry Baby",
    imageUrl: "https://i.scdn.co/image/ab67616d0000b273eab40fc794b88b9d1e012578",
    type: "track",
    artists: ["Lil Nas X", "Jack Harlow"],
    duration: "3:32",
  },
];

interface ScaledTemplatePreviewProps {
  templateId: string;
  title?: string;
  timeRange?: string;
  items?: TemplateItem[];
  className?: string;
}

export default function ScaledTemplatePreview({
  templateId,
  title = "My Top 10 Tracks",
  timeRange = "Last Year",
  items = SAMPLE_PREVIEW_ITEMS,
  className = "",
}: ScaledTemplatePreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(width / 540);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const TemplateComponent = getTemplateComponent(templateId);
  if (!TemplateComponent) return null;

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden select-none ${className}`}
    >
      <div
        className="origin-top-left pointer-events-none"
        style={{
          width: 540,
          height: 960,
          transform: `scale(${scale})`,
        }}
      >
        <TemplateComponent
          title={title}
          timeRange={timeRange}
          items={items}
          templateId={`preview-${templateId}`}
          volNo={1}
        />
      </div>
    </div>
  );
}
