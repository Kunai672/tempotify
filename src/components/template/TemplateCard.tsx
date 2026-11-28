import React from "react";
import TemplateCardProps from "../../../public/ts/interfaces/TemplateCardProps";

export default function TemplateCard(props: TemplateCardProps) {
  const { template, className } = props;

  return (
    <div
      className={`rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-md overflow-hidden text-white w-full h-full shadow-lg flex flex-col transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05] ${
        className ? className : ""
      }`}
    >
      <figure className="w-full overflow-hidden object-cover aspect-square relative bg-black/40">
        <img
          src={template.img.src}
          alt={template.img.alt}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </figure>
      <div className="p-4 grow flex flex-col justify-between">
        <div>
          <h2 className="font-bold text-base text-white tracking-tight">
            {template.title}
          </h2>
          <p className="text-xs text-white/60 mt-1 line-clamp-2">{template.desc}</p>
        </div>
        <div className="flex flex-wrap gap-1.5 mt-3 justify-start">
          {template.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-white/70"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
