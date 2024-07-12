import React from "react";

interface TemplateCardProps {
  template: {
    title: string;
    desc: string;
    img: {
      src: string;
      alt: string;
    };
    tags: string[];
    id: string;
  };
  className?: string;
}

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
      <div className="card-body">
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
