import React, { forwardRef } from "react";
import BaseTemplate, { BaseTemplateProps } from "../../BaseTemplate";
import SpotifySVG from "@/components/svg/SpotifySVG";
import PastelPinkListItem from "../../shared/PastelPinkListItem";
import PastelPinkCenterItem from "../../shared/PastelPinkCenterItem";
import { modak, poppins, poppins600 } from "@/public/fonts";

interface PastelPinkCardProps extends Omit<BaseTemplateProps, "children"> {}

const PastelPinkCard = forwardRef<HTMLDivElement, PastelPinkCardProps>((props, ref) => {
  const { title, timeRange, items, templateId } = props;

  return (
    <BaseTemplate
      ref={ref}
      title={title}
      timeRange={timeRange}
      items={items}
      templateId={templateId}
      className={`text-black ${modak.className}`}
    >
      {({ title, timeRange, items }: { title: string; timeRange: string; items: any[] }) => (
        <div className="artboard w-[540px] h-[960px] relative text-black">
          <div className="w-full h-full rounded-none bg-[#FFF0CC] relative overflow-hidden">
            <div className="h-full flex flex-col justify-between relative">
              <div
                className="flex flex-col items-center justify-center text-center absolute h-full left-1/2 -translate-x-1/2 z-10 py-8 px-4 w-full"
                style={{ background: "rgba(0, 0, 0, 0.45)" }}
              >
                <div className="relative mb-4 w-full max-w-[490px] px-2">
                  <h3
                    className="w-full text-[3.5rem] text-[#FE2A92] break-words"
                    style={{ lineHeight: "1.05" }}
                  >
                    <span>{title}</span>
                  </h3>
                  <h3
                    className="w-full text-[3.5rem] text-transparent break-words px-2"
                    style={{
                      WebkitTextStroke: "white",
                      WebkitTextStrokeWidth: "2px",
                      position: "absolute",
                      top: "-3px",
                      left: "-4px",
                      lineHeight: "1.05",
                    }}
                  >
                    <span>{title}</span>
                  </h3>
                </div>

                <p className={`text-sm text-center text-white ${poppins600.className} -mt-4 mb-8`}>
                  {timeRange.toUpperCase()}
                </p>

                <div>
                  {items.map((item, index) => (
                    <PastelPinkCenterItem key={item.id || index} item={item} />
                  ))}
                </div>
              </div>

              <div className="relative grow grid grid-cols-3 gap-4 w-[120%] left-[-10%]">
                <div className="grid grid-rows-4 gap-4 h-full relative top-[-10%]">
                  {items
                    .slice(0, 4)
                    .concat(items.slice(0, 1))
                    .map((item, index) => (
                      <PastelPinkListItem
                        key={item.id}
                        item={item}
                        className="bg-[#ff6b8d]"
                      />
                    ))}
                </div>

                <div className="grid grid-rows-4 gap-4 h-full relative top-[-2%]">
                  {items
                    .slice(4, 8)
                    .concat(items.slice(4, 5))
                    .map((item, index) => (
                      <PastelPinkListItem
                        key={item.id}
                        item={item}
                        className="bg-[#4d0488]"
                      />
                    ))}
                </div>

                <div className="grid grid-rows-4 gap-4 h-full relative top-[-10%]">
                  {items
                    .slice(8)
                    .concat(items.slice(0, 2), items.slice(8, 9))
                    .map((item, index) => (
                      <PastelPinkListItem
                        key={item.id}
                        item={item}
                        className="bg-[#ff6b8d]"
                      />
                    ))}
                </div>
              </div>

              <div className="absolute bottom-0 left-0 z-10 w-full flex justify-between items-center pt-3 mt-4 px-4 pb-4">
                <div className="w-1/2">
                  <SpotifySVG fill="#fff" className="w-auto h-5" />
                </div>
                <div>
                  <p className={poppins600.className} style={{ fontSize: "0.75rem", color: "#fff" }}>
                    Tempotify
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </BaseTemplate>
  );
});

PastelPinkCard.displayName = "PastelPinkCard";

export default PastelPinkCard;