import React from "react";
import Template from "@/public/ts/types/Template";
import OnyxCard from "./cards/onyx/OnyxCard";
import NewspaperCard from "./cards/newspaper/NewspaperCard";
import PhotographyCard from "./cards/photography/PhotographyCard";
import NoteCard from "./cards/note/NoteCard";
import PastelPinkCard from "./cards/pastel-pink/PastelPinkCard";
import MatchaCard from "./cards/matcha/MatchaCard";
import HelloKittyCard from "./cards/hello-kitty/HelloKittyCard";
import KuromiCard from "./cards/kuromi/KuromiCard";
import CinnamorollCard from "./cards/cinnamoroll/CinnamorollCard";
import Gta6Card from "./cards/gta-6/Gta6Card";
import Gta5Card from "./cards/gta-5/Gta5Card";
import StreetCard from "./cards/street/StreetCard";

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
  {
    id: "matcha-1",
    title: "Matcha",
    description: "Zen green tea aesthetic for your top artists or tracks.",
    previewImage: "/images/templates/matcha/template-image.jpg",
    component: MatchaCard,
    tags: ["Green", "Zen", "Aesthetic"],
  },
  {
    id: "hello-kitty-1",
    title: "Hello Kitty",
    description: "Cute pink bow for your top artists or tracks.",
    previewImage: "/images/templates/hello-kitty/template-image.jpg",
    component: HelloKittyCard,
    tags: ["Cute", "Pink", "Sanrio"],
  },
  {
    id: "kuromi-1",
    title: "Kuromi",
    description: "Gothic mischief for your top artists or tracks.",
    previewImage: "/images/templates/kuromi/template-image.jpg",
    component: KuromiCard,
    tags: ["Gothic", "Dark", "Cute"],
  },
  {
    id: "cinnamoroll-1",
    title: "Cinnamoroll",
    description: "Fluffy cloud aesthetic for your top artists or tracks.",
    previewImage: "/images/templates/cinnamoroll/template-image.jpg",
    component: CinnamorollCard,
    tags: ["Fluffy", "Soft", "Cute"],
  },
  {
    id: "gta-6-1",
    title: "GTA 6",
    description: "Neon Vice City chaos for your top artists or tracks.",
    previewImage: "/images/templates/gta-6/template-image.jpg",
    component: Gta6Card,
    tags: ["Neon", "Vice City", "Cyber"],
  },
  {
    id: "gta-5-1",
    title: "GTA 5",
    description: "Grand Theft Auto city vibes for your top artists or tracks.",
    previewImage: "/images/templates/gta-5/template-image.jpg",
    component: Gta5Card,
    tags: ["Open World", "Urban", "Crime"],
  },
  {
    id: "street-1",
    title: "Street",
    description: "Streetwear graffiti vibes for your top artists or tracks.",
    previewImage: "/images/templates/street/template-image.jpg",
    component: StreetCard,
    tags: ["Urban", "Graffiti", "Streetwear"],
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