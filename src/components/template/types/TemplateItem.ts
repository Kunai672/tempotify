export type TemplateItem = {
  id: string;
  name: string;
  imageUrl: string;
  type: 'artist' | 'track';
  genres?: string[];
  popularity?: number;
  artists?: string[];
  duration?: string;
};