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

export default TemplateCardProps;
