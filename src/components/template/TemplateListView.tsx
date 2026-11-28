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
    <div className="mt-8 mb-20 max-w-6xl mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-white/[0.08]">
        <div>
          <h1 className="font-display text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            Select An Aesthetic
          </h1>
          <p className="text-white/60 text-sm mt-1">
            Pick from our curated styles to render your Spotify listening history.
          </p>
        </div>
        <div>
          <button
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#1DB954] text-black font-semibold text-sm tracking-tight transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#1ed760] hover:shadow-[0_0_20px_rgba(29,185,84,0.4)]"
            onClick={() => {
              if (selectedTemplate) {
                handleNext();
              }
            }}
            disabled={!selectedTemplate}
          >
            <span>Continue to Preview</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
        {templates.map((template) => {
          const isSelected =
            selectedTemplate && selectedTemplate.id === template.id;

          return (
            <div
              key={template.id}
              className={`w-full h-full cursor-pointer transition-all duration-200 rounded-2xl p-1.5 ${
                isSelected
                  ? "ring-2 ring-[#1DB954] shadow-[0_0_30px_rgba(29,185,84,0.35)] scale-[1.02]"
                  : "hover:scale-[1.01]"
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
