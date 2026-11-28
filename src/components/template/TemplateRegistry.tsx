import React from "react";
import Template from "@/public/ts/types/Template";
import OnyxCard from "./cards/onyx/OnyxCard";
import NewspaperCard from "./cards/newspaper/NewspaperCard";
import PhotographyCard from "./cards/photography/PhotographyCard";
import NoteCard from "./cards/note/NoteCard";
import PastelPinkCard from "./cards/pastel-pink/PastelPinkCard";

export interface TemplateDefinition {
  id: string;
  title: string;
  description: string;
  previewImage: string;
  component: React.ComponentType<any>;
  tags: string[];
}

export const templateRegistry: TemplateDefinition[] = [
  {
    id: "onyx-1",
    title: "Onyx Glass",
    description: "Futuristic dark glassmorphic receipt with electric emerald soundbars.",
    previewImage: "/images/templates/onyx/template-image.jpg",
    component: OnyxCard,
    tags: ["Cyber", "Glass", "Flagship"],
  },
  {
    id: "newspaper-1",
    title: "Newspaper",
    description: "Feature your top artists or tracks on a newspaper-styled template.",
    previewImage: "/images/templates/newspaper/template-image.jpg",
    component: NewspaperCard,
    tags: ["News", "Aesthetic"],
  },
  {
    id: "polaroid-1",
    title: "Polaroid",
    description: "Polaroid wall for your top artists or tracks.",
    previewImage: "/images/templates/photography/template-image.jpg",
    component: PhotographyCard,
    tags: ["Photography", "Aesthetic"],
  },
  {
    id: "note-1",
    title: "Note",
    description: "Apple-like note app aesthetic for your top artists or tracks.",
    previewImage: "/images/templates/note/template-image.jpg",
    component: NoteCard,
    tags: ["Note", "Aesthetic", "Simple"],
  },
  {
    id: "pink-1",
    title: "Hot Pink",
    description: "Hot pink list for your top artists or tracks",
    previewImage: "/images/templates/hot-pink/template-image.jpg",
    component: PastelPinkCard,
    tags: ["Pink", "Aesthetic", "Bubbly"],
  },
];

export function getTemplateById(id: string): TemplateDefinition | undefined {
  return templateRegistry.find((t) => t.id === id);
}

export function getTemplateComponent(id: string): React.ComponentType<any> | undefined {
  return templateRegistry.find((t) => t.id === id)?.component;
}

export function registryToTemplateArray(): Template[] {
  return templateRegistry.map((t) => ({
    id: t.id,
    title: t.title,
    desc: t.description,
    img: {
      src: t.previewImage,
      alt: `${t.title} background`,
    },
    tags: t.tags,
  }));
}