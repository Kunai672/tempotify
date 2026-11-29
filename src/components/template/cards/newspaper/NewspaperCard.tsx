import React, { forwardRef } from "react";
import BaseTemplate, { BaseTemplateProps } from "../../BaseTemplate";
import SpotifySVG from "@/components/svg/SpotifySVG";
import NewspaperListItem from "../../shared/NewspaperListItem";
import { league_spartan, roboto700 } from "@/public/fonts";
import dateFormat from "dateformat";

interface NewspaperCardProps extends Omit<BaseTemplateProps, "children"> {}

const NewspaperCard = forwardRef<HTMLDivElement, NewspaperCardProps>((props, ref) => {
  const { title, timeRange, items, templateId, volNo = 1 } = props;

  // Limit to 9 items to prevent overflow
  const displayItems = items.slice(0, 9);

  return (
    <BaseTemplate
      ref={ref}
      title={title}
      timeRange={timeRange}
      items={displayItems}
      templateId={templateId}
      volNo={volNo}
      className="text-black bg-white"
      style={{ fontFamily: "Arial" }}
    >
      {({ title, timeRange, volNo, items }: { title: string; timeRange: string; volNo: number; items: any[] }) => (
        <div className="w-full h-full rounded-box p-4 bg-white flex flex-col">
          <div className="flex mb-2 justify-between items-center text-xs">
            <p className="uppercase">
              <b className={roboto700.className}>
                {dateFormat(new Date(), "dddd, mmmm, dd, yyyy")}
              </b>
            </p>
            <p className="uppercase">
              <b className={roboto700.className}>{`Vol. ${volNo}`}</b>
            </p>
          </div>
          <div className="my-2">
            <h3 className="w-full text-center text-6xl font-bold leading-none">
              <span className={league_spartan.className}>Tempotify News</span>
            </h3>
          </div>
          <div className="w-full flex justify-between py-3 border-y-2 border-black">
            <p className="text-sm">{timeRange}</p>
            <p className="text-sm">{title}</p>
          </div>

          <div className="my-2">
            <div className="h-max grid grid-cols-2 gap-4">
              <div className="grow overflow-hidden relative h-[300px]">
                <img
                  className="absolute top-0 left-0 w-full h-full object-cover"
                  src="/images/templates/newspaper/music_square_thumb.jpg"
                  alt="Unrecognized Woman Covering Her Face behind Black Vinyl Record"
                />
              </div>
              <div className="h-max grid grid-rows-3 gap-4 w-full">
                {items.slice(0, 3).map((item, index) => (
                  <NewspaperListItem key={item.id || index} item={item} rank={index + 1} />
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div>
                {items.length > 3 && <NewspaperListItem item={items[3]} rank={4} />}
              </div>
              <div>
                {items.length > 4 && <NewspaperListItem item={items[4]} rank={5} />}
              </div>
            </div>
          </div>

          <div className="my-2">
            <div className="grow overflow-hidden w-full h-[6rem] relative h-[150px]">
              <img
                src="/images/templates/newspaper/music_rect_thumb.jpg"
                alt="Strings in piano in light room"
                className="absolute bottom-0 left-0 w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-4 grow">
            {items.length > 5 &&
              items.slice(5).map((item, index) => (
                <div key={item.id}>
                  <NewspaperListItem item={item} rank={index + 6} />
                </div>
              ))}
          </div>

          <div className="w-full flex justify-between items-center border-t-2 border-black pt-3 mt-auto">
            <div className="w-1/2">
              <SpotifySVG fill="#000" className="w-auto h-5" />
            </div>
            <div>
              <p className="font-bold" style={{ fontSize: "0.8rem" }}>
                Tempotify
              </p>
            </div>
          </div>
        </div>
      )}
    </BaseTemplate>
  );
});

NewspaperCard.displayName = "NewspaperCard";

export default NewspaperCard;