import React, { forwardRef } from "react";
import BaseTemplate, { BaseTemplateProps } from "../../BaseTemplate";
import SpotifySVG from "@/components/svg/SpotifySVG";
import PhotographyListItem from "../../shared/PhotographyListItem";
import { indie_flower } from "@/public/fonts";

interface PhotographyCardProps extends Omit<BaseTemplateProps, "children"> {}

const PhotographyCard = forwardRef<HTMLDivElement, PhotographyCardProps>((props, ref) => {
  const { title, timeRange, items, templateId } = props;

  return (
    <BaseTemplate
      ref={ref}
      title={title}
      timeRange={timeRange}
      items={items}
      templateId={templateId}
      className={`text-black ${indie_flower.className}`}
    >
      {({ title, timeRange, items }: { title: string; timeRange: string; items: any[] }) => (
        <div className="w-full h-full rounded-none p-4 bg-gray-200">
          <div className="h-full flex flex-col justify-between">
            <div className="mt-2 mb-4 flex flex-wrap items-baseline gap-x-2">
              <h3 className="text-left text-4xl leading-tight min-w-0">
                <span>{title}...</span>
              </h3>
              <p className="text-base text-right shrink-0">({timeRange})</p>
            </div>

            <div className="grid grow grid-cols-3">
              <div className="grid grid-rows-3 gap-1 mr-1">
                {items.slice(0, 3).map((item, index) => (
                  <PhotographyListItem key={item.id || index} item={item} />
                ))}
              </div>
              <div className="grid grid-rows-4 gap-1 mr-1">
                {items.slice(3, 7).map((item, index) => (
                  <PhotographyListItem key={item.id || index} item={item} />
                ))}
              </div>
              <div className="grid grid-rows-3 gap-1">
                {items.slice(7, 10).map((item, index) => (
                  <PhotographyListItem key={item.id || index} item={item} />
                ))}
              </div>
            </div>

            <div className="w-full flex justify-between items-center border-black pt-3 mt-4">
              <div className="w-1/2">
                <SpotifySVG fill="#000" className="w-auto h-5" />
              </div>
              <div>
                <p className="font-bold" style={{ fontSize: "1rem" }}>
                  Tempotify
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </BaseTemplate>
  );
});

PhotographyCard.displayName = "PhotographyCard";

export default PhotographyCard;