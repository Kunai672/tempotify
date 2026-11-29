import { getTemplateById, registryToTemplateArray } from "@/components/template/TemplateRegistry";
import PreviewTemplate from "./PreviewTemplate";

export async function generateStaticParams() {
  const templates = registryToTemplateArray();
  return templates.map((t) => ({ templateId: t.id }));
}

const defaultTracks = [
  { id: "1", name: "Blinding Lights", imageUrl: "https://i.scdn.co/image/ab67616d0000b2738863bc11d2aa12b54f5aeb36", type: "track" as const, artists: ["The Weeknd"], duration: "3:20" },
  { id: "2", name: "Shape of You", imageUrl: "https://i.scdn.co/image/ab67616d0000b273ba5db46f4b838ef6027e6f96", type: "track" as const, artists: ["Ed Sheeran"], duration: "3:53" },
  { id: "3", name: "Someone Like You", imageUrl: "https://i.scdn.co/image/ab67616d0000b2737e7e5dd9d1ab19fcded8a17f", type: "track" as const, artists: ["Adele"], duration: "4:45" },
  { id: "4", name: "Bad Guy", imageUrl: "https://i.scdn.co/image/ab67616d0000b27350a3147b4edd7701a876c6ce", type: "track" as const, artists: ["Billie Eilish"], duration: "3:14" },
  { id: "5", name: "As It Was", imageUrl: "https://i.scdn.co/image/ab67616d0000b27382ce362511fb3d9dda6578ee", type: "track" as const, artists: ["Harry Styles"], duration: "2:47" },
  { id: "6", name: "Levitating", imageUrl: "https://i.scdn.co/image/ab67616d0000b2734aa538a481e67131c214135a", type: "track" as const, artists: ["Dua Lipa"], duration: "3:23" },
  { id: "7", name: "Stay", imageUrl: "https://i.scdn.co/image/ab67616d0000b273aed1660585c1e3c9ffb50b6a", type: "track" as const, artists: ["The Kid LAROI", "Justin Bieber"], duration: "2:21" },
  { id: "8", name: "Heat Waves", imageUrl: "https://i.scdn.co/image/ab67616d0000b273ab9d1ae18b640b7b0ce390d4", type: "track" as const, artists: ["Glass Animals"], duration: "3:58" },
  { id: "9", name: "Industry Baby", imageUrl: "https://i.scdn.co/image/ab67616d0000b273eab40fc794b88b9d1e012578", type: "track" as const, artists: ["Lil Nas X", "Jack Harlow"], duration: "3:32" },
  { id: "10", name: "Anti-Hero", imageUrl: "https://i.scdn.co/image/ab67616d0000b273bb54dde68cd23e2a268ae0f5", type: "track" as const, artists: ["Taylor Swift"], duration: "3:20" },
];

export default async function PreviewPage({ params }: { params: Promise<{ templateId: string }> }) {
  const resolvedParams = await params;
  const template = getTemplateById(resolvedParams.templateId);

  if (!template) {
    return (
      <div className="artboard w-[540px] h-[960px] bg-red-900 flex items-center justify-center">
        <div className="text-white text-center">Template not found: {resolvedParams.templateId}</div>
      </div>
    );
  }

  return (
    <PreviewTemplate
      templateId={template.id}
      title={template.title}
      items={defaultTracks}
      timeRange="Last Year (All Time)"
      volNo={1}
    />
  );
}