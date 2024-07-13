import React from "react";
import TemplateCardProps from "../../../public/ts/interfaces/TemplateCardProps";

export default function TemplateCard(props: TemplateCardProps) {
  const { template, className } = props;

  return (
    <div
      className={`card card-compact bg-neutral text-neutral-content w-96 shadow-xl ${
        className ? className : ""
      }`}
    >
      <figure>
        <img
          src={template.img.src}
          alt={template.img.alt}
          className="object-cover aspect-square"
        />
      </figure>
    </div>
  );
}
