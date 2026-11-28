import React, { forwardRef } from "react";
import { TemplateItem } from "./types/TemplateItem";

export interface BaseTemplateProps {
  title: string;
  timeRange: string;
  items: TemplateItem[];
  templateId: string;
  volNo?: number;
  children: (props: {
    items: TemplateItem[];
    title: string;
    timeRange: string;
    volNo: number;
  }) => React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

const BaseTemplate = forwardRef<HTMLDivElement, BaseTemplateProps>(
  (
    {
      title,
      timeRange,
      items,
      templateId,
      volNo = 1,
      children,
      className = "",
      style,
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={`artboard w-[540px] h-[960px] relative ${className}`}
        id={templateId}
        style={style}
      >
        <div className="w-full h-full flex flex-col">
          {children({ items, title, timeRange, volNo })}
        </div>
      </div>
    );
  }
);

BaseTemplate.displayName = "BaseTemplate";

export default BaseTemplate;