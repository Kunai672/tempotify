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
    <div>
      <div className="flex justify-between px-4">
        {handleBack && (
          <div className="flex items-center">
            <button className="btn btn-success opacity-0" onClick={handleBack}>
              <ArrowLeft /> Back to track list
            </button>
          </div>
        )}
        <div className="text-center mt-10">
          <h1 className="text-5xl font-bold">Tempotify Templates</h1>
          <p className="py-6">Pick a template below!</p>
        </div>
        <div className="flex items-center">
          <button className="btn btn-success" onClick={handleNext}>
            Create your list <ArrowRight />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-5 w-full items-center justify-center p-8 gap-4">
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
