import React from "react";
import TemplateCardProps from "../../../public/ts/interfaces/TemplateCardProps";

export default function TemplateCard(props: TemplateCardProps) {
  const { template, className } = props;

  return (
    <div
      className={`card card-compact bg-neutral text-neutral-content w-full h-full shadow-xl flex flex-col ${
        className ? className : ""
      }`}
    >
      <figure className="w-full overflow-hidden object-cover aspect-square relative">
        <img
          src={template.img.src}
          alt={template.img.alt}
          className="absolute top-0 left-0"
        />
      </figure>
      <div className="card-body grow">
        <h2 className="card-title">
          {template.title}
          {/* <div className="badge badge-secondary">NEW</div> */}
        </h2>
        <p>{template.desc}</p>
        <div className="card-actions justify-end">
          {template.tags.map((tag, index) => {
            return (
              <div key={tag} className="badge badge-outline">
                {tag}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
