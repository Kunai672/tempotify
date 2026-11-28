# Card Template System Architecture Report

## Overview

Tempotify's card template system enables users to generate shareable JPEG images of their Spotify listening history using multiple aesthetic templates. The system follows a **client-side rendering** architecture with Next.js static export, using `html-to-image` for DOM-to-JPEG conversion.

---

## Current Architecture

### 1. Core Components

| Component | Path | Responsibility |
|-----------|------|----------------|
| `TemplateCard` | `src/components/template/TemplateCard.tsx` | Gallery preview card (unselected state) |
| `TemplateCard_Applied` | `src/components/template/TemplateCard_Applied.tsx` | Compact applied-state preview (legacy) |
| `TemplateListView` | `src/components/template/TemplateListView.tsx` | Template selection grid (Step 1) |
| `TopListView` | `src/components/template/TopListView.tsx` | Preview + configuration panel (Step 2) |
| `TrackCard` | `src/components/template/TrackCard.tsx` | Reusable track display (editor page) |

### 2. Template Implementations (5 Templates)

Each template is a standalone React component with embedded `CardSwitcher` + `ArtistCard`/`TrackCard` sub-components:

| Template | File | Aesthetic | Key Characteristics |
|----------|------|-----------|---------------------|
| **Onyx Glass** | `cards/onyx/OnyxCard.tsx` | Dark glassmorphic receipt | Radial gradients, numbered list, Spotify emerald accents |
| **Newspaper** | `cards/newspaper/NewspaperCard.tsx` | Vintage newsprint | Grid layout, static images, Arial/League Spartan fonts |
| **Polaroid** | `cards/photography/PhotographyCard.tsx` | Instant film stack | 3-column grid, Indie Flower font, centered images |
| **Note** | `cards/note/NoteCard.tsx` | Apple Notes memo | Checklist UI, Poppins font, gold accent (`#dfba5e`) |
| **Hot Pink** | `cards/pastel-pink/PastelPinkCard.tsx` | Y2K bubbly pink | Dual-panel (center list + side grid), Modak font, text-stroke effects |

### 3. Data Flow

```
User Connects Spotify
       ↓
TemplatePage (src/app/template/page.tsx)
  - Manages OAuth, fetches top artists/tracks via Spotify API
  - State: templates[], selectedTemplate, topList, selectedMetric, selectedTimeRange
       ↓
Step 1: TemplateListView → User selects template
       ↓
Step 2: TopListView
  - Renders selected template component via renderTemplateComponent()
  - Generates preview via html-to-image (generatePreview)
  - Exports JPEG via exportToJpeg()
```

### 4. Template Registration

Templates are **hardcoded** in `TemplatePage.tsx:31-82` as a static array. Each entry maps to a template ID that `TopListView.renderTemplateComponent()` switches on (lines 107-171).

### 5. Type Definitions

```typescript
// public/ts/types/Template.ts
type Template = {
  title: string;
  desc: string;
  img: { src: string; alt: string; };
  tags: string[];
  id: string;  // Must match renderTemplateComponent() cases
}
```

---

## Critical Issues

### 1. **Massive Code Duplication Across Templates**

Each template reimplements nearly identical logic:
- `CardSwitcher` function (metric → ArtistCard/TrackCard)
- `ArtistCard` + `TrackCard` components
- Props interface (`titleStr`, `volNo`, `timeRangeStr`, `topList`, `templateId`, `selectedMetric`)
- Data access patterns (`item.name`, `item.imgUrl`, `item.artists`, `item.genres`, `item.popularity`)

**~400 lines duplicated × 5 templates = ~2000 lines of redundant code**

### 2. **No Shared Component Abstraction**

- No base `TemplateCard` component for the render output
- No shared `ListItem` component for artist/track rows
- Each template hardcodes layout structure (grid, flex, columns)

### 3. **Tight Coupling: Template ID ↔ Component Mapping**

`TopListView.renderTemplateComponent()` uses a giant `if/else` chain (lines 115-170) mapping string IDs to components. Adding a template requires modifying **two files**: `TemplatePage.tsx` + `TopListView.tsx`.

### 4. **Inconsistent Data Shape Handling**

- `NoteCard` expects `genres` on artists, `artists` array on tracks
- `OnyxCard` handles both but with different fallback logic
- `PhotographyCard` ignores genres/popularity entirely
- No normalized data contract between API layer and templates

### 5. **Preview/Export Architecture Fragility**

- `generatePreview()` uses `setTimeout(250)` hack to wait for render
- `html-to-image` captures DOM by ID — breaks if template ID changes
- No error boundaries or loading states per-template
- Preview and export use different code paths (generatePreview vs exportToJpeg)

### 6. **TemplateCard_Applied is Dead Code**

Unused component with DaisyUI classes (`card card-compact bg-neutral`) inconsistent with the rest of the design system.

### 7. **Hardcoded Template Images**

Template preview images in `TemplatePage.tsx` use placeholder/logo images, not actual template renders.

---

## Improvement Recommendations

### Phase 1: Shared Abstraction Layer (High Impact)

#### 1.1 Create `BaseTemplate` Component
```tsx
// src/components/template/BaseTemplate.tsx
interface BaseTemplateProps {
  title: string;
  timeRange: string;
  items: TemplateItem[];  // Normalized data
  children: (item: TemplateItem, index: number) => React.ReactNode;
  header?: React.ReactNode;
  footer?: React.ReactNode;
}
```
- Handles artboard sizing (540×960), ID assignment, background
- Provides consistent `CardSwitcher` via render prop
- Templates become layout-only components

#### 1.2 Normalize Data Contract
```tsx
// public/ts/types/TemplateItem.ts
type TemplateItem = {
  id: string;
  name: string;
  imageUrl: string;
  type: 'artist' | 'track';
  // Artist fields
  genres?: string[];
  popularity?: number;
  // Track fields
  artists?: string[];
  duration?: string;
};
```
- Single source of truth in `TemplatePage.ts` after API fetch
- Templates receive consistent `TemplateItem[]`

#### 1.3 Extract Shared Sub-Components
- `RankBadge` — numbered rank (01, 02…)
- `ImageThumbnail` — consistent image loading/fallback
- `MetadataRow` — genre/popularity/duration display
- `TemplateHeader` / `TemplateFooter` — Spotify logo, branding

### Phase 2: Template Registry Pattern (Medium Impact)

#### 2.1 Template Registry
```tsx
// src/components/template/registry.ts
export const templateRegistry: TemplateDefinition[] = [
  {
    id: 'onyx-1',
    title: 'Onyx Glass',
    description: '...',
    previewImage: '/images/templates/onyx/preview.jpg',
    component: OnyxTemplate,
    tags: ['Cyber', 'Glass', 'Flagship'],
  },
  // ...
];
```

#### 2.2 Dynamic Rendering
```tsx
// TopListView.tsx
const TemplateComponent = templateRegistry.find(t => t.id === selectedTemplate.id)?.component;
return <TemplateComponent {...sharedProps} />;
```
- Single source of truth for template metadata
- Adding templates = one registry entry + one component file
- Enables dynamic template gallery (no hardcoded array)

### Phase 3: Preview/Export Robustness (Medium Impact)

#### 3.1 Unified Render Target
- Single offscreen render container (not visible DOM)
- `html-to-image` captures from consistent ref
- Eliminates `setTimeout` race conditions

#### 3.2 Template Preview Generation
- Generate preview images at build time or on-demand
- Store in `public/images/templates/{id}/preview.jpg`
- Template gallery shows actual output, not placeholder

### Phase 4: Template Composition System (Future)

#### 4.1 Slot-Based Layouts
```tsx
interface TemplateLayout {
  header: ReactNode;
  body: ReactNode;  // Receives items[] + renderItem fn
  footer: ReactNode;
  grid?: { columns: number; rows: number; areas: GridArea[] };
}
```
- Templates declare layout structure declaratively
- Shared `LayoutEngine` renders grid/flex/stack
- Enables visual template editor later

#### 4.2 Theme Tokens per Template
```tsx
interface TemplateTheme {
  colors: { bg: string; text: string; accent: string; ... };
  typography: { display: Font; body: Font; mono: Font };
  effects: { glass: boolean; gradients: boolean; ... };
}
```
- Centralizes design decisions
- Easy to create new variants (dark/light mode per template)

---

## File Structure After Refactor

```
src/components/template/
├── BaseTemplate.tsx           # Shared artboard + render logic
├── TemplateRegistry.ts        # Single source of truth
├── TemplateListView.tsx       # Consumes registry
├── TopListView.tsx            # Dynamic component resolution
├── shared/
│   ├── RankBadge.tsx
│   ├── ImageThumbnail.tsx
│   ├── MetadataRow.tsx
│   ├── TemplateHeader.tsx
│   └── TemplateFooter.tsx
├── cards/
│   ├── onyx/OnyxTemplate.tsx      # Layout only (~50 lines)
│   ├── newspaper/NewspaperTemplate.tsx
│   ├── photography/PhotographyTemplate.tsx
│   ├── note/NoteTemplate.tsx
│   └── pastel-pink/PastelPinkTemplate.tsx
└── types/
    ├── Template.ts
    ├── TemplateItem.ts
    └── TemplateDefinition.ts
```

---

## Migration Priority

| Priority | Task | Effort | Risk |
|----------|------|--------|------|
| **P0** | Create `TemplateItem` normalized type + shared `CardSwitcher` | Low | Low |
| **P0** | Extract `BaseTemplate` + shared sub-components | Medium | Low |
| **P1** | Implement `TemplateRegistry` + dynamic rendering | Medium | Medium |
| **P1** | Fix preview/export with offscreen render target | Medium | Medium |
| **P2** | Generate actual template preview images | Low | Low |
| **P3** | Slot-based layout system + theme tokens | High | Medium |

---

## Conclusion

The current system works but violates DRY severely. Each template is a near-complete fork. The registry + base component pattern will reduce template code by ~70%, make adding templates trivial, and fix the fragile preview/export pipeline. Start with Phase 1 (shared abstractions) as it delivers immediate code reduction with minimal risk.