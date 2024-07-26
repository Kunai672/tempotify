import { ArrowLeft, ArrowRight } from "lucide-react";
import TemplateCard from "./TemplateCard";

interface TemplateListViewProps {
  templates: any[];
  handleNext: () => void;
  handleBack?: () => void;
  onSelectTemplate: (template: any) => void;
  selectedTemplate: any;
}

export default function TemplateListView(props: TemplateListViewProps) {
  const {
    templates,
    handleNext,
    handleBack,
    onSelectTemplate,
    selectedTemplate,
  } = props;

  return (
    <div className="mt-10 mb-20">
      <div className="relative">
        <div className="text-center">
          <h1 className="text-5xl font-bold">Tempotify Templates</h1>
          <p className="py-6">Pick a template below!</p>
        </div>
        <div className="static w-full justify-end mt-4 lg:mt-0 lg:absolute lg:w-max top-1/3 right-4 -translate-y-1/2 flex items-center">
          <button
            className="btn btn-success disabled:cursor-not-allowed"
            onClick={() => {
              if (selectedTemplate) {
                handleNext();
              }
            }}
            disabled={!!!selectedTemplate}
          >
            Create your list <ArrowRight />
          </button>
        </div>
      </div>
      <div className="max-w-96 md:max-w-[unset] w-full mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 items-center justify-center p-8 gap-4">
        {templates.map((template) => {
          const isSelected =
            selectedTemplate && selectedTemplate.id === template.id;

          return (
            <div
              key={template.id}
              className={`w-full h-full hover:scale-105 cursor-pointer transition-all ease-in border-2 p-1 rounded-box ${
                isSelected ? " border-primary" : "border-transparent"
              }`}
              onClick={() => onSelectTemplate(template)}
            >
              <TemplateCard template={template} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
