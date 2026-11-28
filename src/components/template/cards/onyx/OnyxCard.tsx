import React, { forwardRef } from "react";
import BaseTemplate, { BaseTemplateProps } from "../../BaseTemplate";
import TemplateHeader from "../../shared/TemplateHeader";
import TemplateFooter from "../../shared/TemplateFooter";
import ListItem from "../../shared/ListItem";

interface OnyxCardProps extends Omit<BaseTemplateProps, "children"> {}

const OnyxCard = forwardRef<HTMLDivElement, OnyxCardProps>((props, ref) => {
  const { title, timeRange, items, templateId, volNo = 1 } = props;

  return (
    <BaseTemplate
      ref={ref}
      title={title}
      timeRange={timeRange}
      items={items}
      templateId={templateId}
      volNo={volNo}
      className="text-[#EDEDED] bg-[#0a0a0b] overflow-hidden flex flex-col p-8 select-none"
      style={{
        boxShadow: "0 0 50px rgba(0,0,0,0.8)",
      }}
    >
      {({ title, timeRange, volNo, items }: { title: string; timeRange: string; volNo: number; items: any[] }) => (
        <>
          {/* Background ambient radial gradients */}
          <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(29,185,84,0.18)_0%,rgba(10,10,10,0)_70%)] blur-[60px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(29,185,84,0.12)_0%,rgba(10,10,10,0)_70%)] blur-[60px]" />

          {/* Top Header Row */}
          <TemplateHeader volNo={volNo} />

          {/* Main Title Banner */}
          <div className="relative z-10 mt-6 mb-4">
            <p className="text-xs font-mono text-[#1DB954] uppercase tracking-wider mb-1">
              {timeRange}
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-white uppercase">
              {title}
            </h2>
          </div>

          {/* Track / Artist List (Top 10) */}
          <div className="relative z-10 flex-1 flex flex-col justify-between py-2 space-y-2">
            {items.slice(0, 10).map((item, index) => (
              <ListItem key={item.id || index} item={item} rank={index + 1} />
            ))}
          </div>

          {/* Footer */}
          <TemplateFooter />
        </>
      )}
    </BaseTemplate>
  );
});

OnyxCard.displayName = "OnyxCard";

export default OnyxCard;