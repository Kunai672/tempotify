"use client";
import React from "react";
import { getTemplateComponent } from "@/components/template/TemplateRegistry";
import { TemplateItem } from "@/components/template/types/TemplateItem";

interface PreviewTemplateProps {
  templateId: string;
  title: string;
  items: TemplateItem[];
  timeRange: string;
  volNo: number;
}

export default function PreviewTemplate({ templateId, title, items, timeRange, volNo }: PreviewTemplateProps) {
  const Component = getTemplateComponent(templateId);

  if (!Component) {
    return (
      <div className="artboard w-[540px] h-[960px] bg-red-900 flex items-center justify-center">
        <div className="text-white text-center">Template component not found: {templateId}</div>
      </div>
    );
  }

  return (
    <Component
      id={templateId}
      title={title}
      timeRange={timeRange}
      items={items}
      templateId={templateId}
      volNo={volNo}
    />
  );
}