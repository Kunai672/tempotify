import puppeteer from "puppeteer";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import http from "http";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, "..");

const TEMPLATE_WIDTH = 540;
const TEMPLATE_HEIGHT = 960;

// Start a simple HTTP server for static files
function startStaticServer(): Promise<{ server: http.Server; port: number }> {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const filePath = path.join(PROJECT_ROOT, "public", req.url === "/" ? "/index.html" : req.url!);
      
      fs.readFile(filePath, (err, data) => {
        if (err) {
          res.writeHead(404);
          res.end("Not found");
          return;
        }
        
        const ext = path.extname(filePath).toLowerCase();
        const mimeTypes: Record<string, string> = {
          ".jpg": "image/jpeg",
          ".jpeg": "image/jpeg",
          ".png": "image/png",
          ".svg": "image/svg+xml",
          ".html": "text/html",
          ".css": "text/css",
          ".js": "application/javascript",
        };
        
        res.writeHead(200, { "Content-Type": mimeTypes[ext] || "application/octet-stream" });
        res.end(data);
      });
    });
    
    server.listen(0, () => {
      const port = (server.address() as any).port;
      resolve({ server, port });
    });
  });
}

// Load default data from JSON config
const defaultData = JSON.parse(fs.readFileSync(path.join(__dirname, "default-data.json"), "utf-8"));
const mockItems = defaultData.tracks;
const mockArtistItems = defaultData.artists;

const templates = [
  {
    id: "onyx-1",
    title: "Onyx Glass",
    componentPath: "onyx/OnyxCard",
    outputDir: "onyx",
    useArtists: false,
  },
  {
    id: "newspaper-1",
    title: "Newspaper",
    componentPath: "newspaper/NewspaperCard",
    outputDir: "newspaper",
    useArtists: false,
  },
  {
    id: "polaroid-1",
    title: "Polaroid",
    componentPath: "photography/PhotographyCard",
    outputDir: "photography",
    useArtists: false,
  },
  {
    id: "note-1",
    title: "Note",
    componentPath: "note/NoteCard",
    outputDir: "note",
    useArtists: false,
  },
  {
    id: "pink-1",
    title: "Hot Pink",
    componentPath: "pastel-pink/PastelPinkCard",
    outputDir: "hot-pink",
    useArtists: false,
  },
];

function getTemplateJS(template: typeof templates[0], items: typeof mockItems, port: number): string {
  const itemsJson = JSON.stringify(items);
  const templateId = template.id;
  const templateTitle = template.title;
  const baseUrl = `http://localhost:${port}`;

  const templateRenders: Record<string, string> = {
    "onyx-1": `
      (() => {
        const { createElement } = React;
        const BaseTemplate = ({ title, timeRange, items, templateId, volNo = 1, children, className = "", style }) =>
          createElement("div", {
            className: "artboard w-[540px] h-[960px] relative " + className,
            id: templateId,
            style
          }, createElement("div", { className: "w-full h-full flex flex-col" }, children({ items, title, timeRange, volNo })));

        const SpotifySVG = ({ fill = "#1DB954", className = "" }) =>
          createElement("svg", { className, fill, viewBox: "0 0 24 24", width: "24", height: "24" },
            createElement("path", { d: "M12 0C5.374 0 0 5.373 0 12c0 6.627 5.373 12 12 12s12-5.373 12-12c0-6.627-5.373-12-12-12zm5.521 17.34c-.98.52-1.74.84-2.58.96-.73-.53-1.43-.95-2.2-.95-1.4 0-2.47.96-2.81 2.24 1.84-.13 3.3-1.33 3.73-3.07-.73 1.19-1.76 2.1-3.06 2.49v-2.77c1.83-.73 3.16-2.45 3.16-4.47 0-2.58-1.79-4.24-4.22-4.24-2.3 0-4.02 1.48-4.66 3.52-.18-.5-.58-.9-.93-1.18 2.2-.23 4.36-.5 5.82-.5 3.34 0 6.1 1.8 6.1 5.54 0 3.26-2.1 5.12-5.23 5.74zm-2.35-6.53c0-2.3-1.43-3.72-3.64-3.72-1.88 0-3.3 1.36-3.3 3.06v3.82h3v-2.36z" })
          );

        const ListItem = ({ item, rank }) => {
          const isTrack = item.type === "track";
          const subtitle = isTrack ? (item.artists?.join(", ") || "Unknown Artist") : (item.genres && item.genres.length > 0 ? item.genres.map(g => g.charAt(0).toUpperCase() + g.slice(1)).join(", ") : "Unknown Genre");
          const meta = isTrack ? "Duration: " + item.duration : "Popularity: " + item.popularity;
          return createElement("div", { className: "flex items-center gap-3 py-2 px-3 rounded-lg bg-white/5 border border-white/10 group hover:bg-white/10 transition-colors" },
            createElement("span", { className: "w-8 text-center font-mono text-xs text-white/50" }, "#" + rank),
            createElement("div", { className: "w-10 h-10 rounded overflow-hidden flex-shrink-0" }, item.imageUrl ? createElement("img", { src: item.imageUrl, alt: item.name, className: "w-full h-full object-cover" }) : createElement("div", { className: "w-full h-full bg-white/10" })),
            createElement("div", { className: "flex-1 min-w-0" }, createElement("p", { className: "font-semibold text-white truncate" }, item.name), createElement("p", { className: "text-xs text-white/60 truncate" }, subtitle)),
            createElement("p", { className: "text-xs text-white/40 font-mono whitespace-nowrap" }, meta)
          );
        };

        const TemplateHeader = ({ volNo = 1 }) => createElement("div", { className: "flex justify-between items-center text-xs text-white/50 mb-4" }, createElement("span", null, new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }).toUpperCase()), createElement("span", { className: "font-bold" }, "Vol. " + volNo));

        const TemplateFooter = () => createElement("div", { className: "flex justify-between items-center border-t border-white/10 pt-4 mt-auto" }, createElement("div", null, createElement(SpotifySVG, { fill: "#1DB954", className: "w-6 h-6" })), createElement("p", { className: "font-bold text-xs text-white/50" }, "Tempotify"));

        return createElement(BaseTemplate, { title: "${templateTitle}", timeRange: "Last Year (All Time)", items: ${itemsJson}, templateId: "${templateId}", volNo: 1, className: "text-[#EDEDED] bg-[#0a0a0b] overflow-hidden flex flex-col p-8 select-none", style: { boxShadow: "0 0 50px rgba(0,0,0,0.8)" } }, ({ title, timeRange, volNo, items }) => createElement(React.Fragment, null,
          createElement("div", { className: "pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(29,185,84,0.18)_0%,rgba(10,10,10,0)_70%)] blur-[60px]" }),
          createElement("div", { className: "pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(29,185,84,0.12)_0%,rgba(10,10,10,0)_70%)] blur-[60px]" }),
          createElement(TemplateHeader, { volNo }),
          createElement("div", { className: "relative z-10 mt-6 mb-4" }, createElement("p", { className: "text-xs font-mono text-[#1DB954] uppercase tracking-wider mb-1" }, timeRange), createElement("h2", { className: "text-3xl font-extrabold tracking-tight text-white uppercase" }, title)),
          createElement("div", { className: "relative z-10 flex-1 flex flex-col justify-between py-2 space-y-2" }, items.slice(0, 10).map((item, index) => createElement(ListItem, { key: item.id || index, item, rank: index + 1 }))),
          createElement(TemplateFooter, null)
        ));
      })()
    `,
    "newspaper-1": `
      (() => {
        const { createElement } = React;
        const BaseTemplate = ({ title, timeRange, items, templateId, volNo = 1, children, className = "", style }) =>
          createElement("div", { className: "artboard w-[540px] h-[960px] relative " + className, id: templateId, style }, createElement("div", { className: "w-full h-full flex flex-col" }, children({ items, title, timeRange, volNo })));

        const SpotifySVG = ({ fill = "#1DB954", className = "" }) => createElement("svg", { className, fill, viewBox: "0 0 24 24", width: "24", height: "24" }, createElement("path", { d: "M12 0C5.374 0 0 5.373 0 12c0 6.627 5.373 12 12 12s12-5.373 12-12c0-6.627-5.373-12-12-12zm5.521 17.34c-.98.52-1.74.84-2.58.96-.73-.53-1.43-.95-2.2-.95-1.4 0-2.47.96-2.81 2.24 1.84-.13 3.3-1.33 3.73-3.07-.73 1.19-1.76 2.1-3.06 2.49v-2.77c1.83-.73 3.16-2.45 3.16-4.47 0-2.58-1.79-4.24-4.22-4.24-2.3 0-4.02 1.48-4.66 3.52-.18-.5-.58-.9-.93-1.18 2.2-.23 4.36-.5 5.82-.5 3.34 0 6.1 1.8 6.1 5.54 0 3.26-2.1 5.12-5.23 5.74zm-2.35-6.53c0-2.3-1.43-3.72-3.64-3.72-1.88 0-3.3 1.36-3.3 3.06v3.82h3v-2.36z" }));

        const NewspaperListItem = ({ item, rank }) => {
          const isTrack = item.type === "track";
          const subtitle = isTrack ? (item.artists?.join(" ") || "No artist") : (item.genres && item.genres.length > 0 ? "Genres: " + item.genres.join(", ") : "No genre");
          const meta = isTrack ? "Duration: " + item.duration : "Popularity: " + item.popularity;
          return createElement("div", { className: "min-h-[72px]" }, createElement("div", { className: "flex items-start gap-2" }, createElement("div", { className: "w-12 h-12 flex-shrink-0 overflow-hidden rounded" }, item.imageUrl ? createElement("img", { src: item.imageUrl, alt: item.name + "'s image", className: "w-full h-full object-cover" }) : createElement("div", { className: "w-full h-full bg-gray-300" })), createElement("div", null, createElement("p", { className: "uppercase" }, createElement("b", { className: "roboto-700-italic" }, item.name)), createElement("p", { className: "text-xs" }, subtitle), createElement("p", { className: "text-xs" }, meta))));
        };

        // Limit to 9 items to prevent overflow
        const displayItems = ${itemsJson}.slice(0, 9);

        return createElement(BaseTemplate, { title: "${templateTitle}", timeRange: "Last Year (All Time)", items: displayItems, templateId: "${templateId}", volNo: 1, className: "text-black bg-white", style: { fontFamily: "Arial" } }, ({ title, timeRange, volNo, items }) => createElement("div", { className: "w-full h-full rounded-box p-4 bg-white flex flex-col", style: { backgroundColor: "white" } },
          createElement("div", { className: "flex mb-2 justify-between items-center text-xs" }, createElement("p", { className: "uppercase" }, createElement("b", { className: "roboto-700" }, new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }))), createElement("p", { className: "uppercase" }, createElement("b", { className: "roboto-700" }, "Vol. " + volNo))),
          createElement("div", { className: "my-2" }, createElement("h3", { className: "w-full text-center text-7xl font-bold" }, createElement("span", { className: "league-spartan" }, "Tempotify News"))),
          createElement("div", { className: "w-full flex justify-between py-3 border-y-2 border-black" }, createElement("p", { className: "text-sm" }, timeRange), createElement("p", { className: "text-sm" }, title)),
          createElement("div", { className: "my-2" }, createElement("div", { className: "h-max grid grid-cols-2 gap-4" }, createElement("div", { className: "grow overflow-hidden relative", style: { height: "300px" } }, createElement("img", { className: "absolute top-0 left-0 object-cover w-full h-full", src: "${baseUrl}/images/templates/newspaper/music_square_thumb.jpg", alt: "Cover" })), createElement("div", { className: "h-max grid grid-rows-3 gap-4 w-full" }, items.slice(0, 3).map((item, index) => createElement(NewspaperListItem, { key: item.id || index, item, rank: index + 1 })))), createElement("div", { className: "grid grid-cols-2 gap-4 mt-4" }, createElement("div", null, items.length > 3 && createElement(NewspaperListItem, { item: items[3], rank: 4 })), createElement("div", null, items.length > 4 && createElement(NewspaperListItem, { item: items[4], rank: 5 })))),
          createElement("div", { className: "my-2" }, createElement("div", { className: "grow overflow-hidden w-full h-[6rem] relative", style: { height: "150px" } }, createElement("img", { src: "${baseUrl}/images/templates/newspaper/music_rect_thumb.jpg", alt: "Cover", className: "absolute bottom-0 left-0 object-cover w-full h-full" }))),
          createElement("div", { className: "grid grid-cols-2 gap-4 mt-4 grow" }, items.length > 5 && items.slice(5).map((item, index) => createElement("div", { key: item.id }, createElement(NewspaperListItem, { item, rank: index + 6 })))),
          createElement("div", { className: "w-full flex justify-between items-center border-t-2 border-black pt-3 mt-auto" }, createElement("div", { className: "w-1/2" }, createElement(SpotifySVG, { fill: "#000", className: "w-auto h-5" })), createElement("div", null, createElement("p", { className: "font-bold", style: { fontSize: "0.8rem" } }, "Tempotify")))
        ));
      })()
    `,
    "polaroid-1": `
      (() => {
        const { createElement } = React;
        const BaseTemplate = ({ title, timeRange, items, templateId, volNo = 1, children, className = "", style }) =>
          createElement("div", { className: "artboard w-[540px] h-[960px] relative " + className, id: templateId, style }, createElement("div", { className: "w-full h-full flex flex-col" }, children({ items, title, timeRange, volNo })));

        const PhotographyListItem = ({ item }) => createElement("div", { className: "card rounded-none bg-white border border-gray-300 text-black w-full h-full shadow-xl overflow-hidden p-2 flex flex-col" }, createElement("div", { className: "relative w-full overflow-hidden h-4/5" }, createElement("figure", { className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" }, item.imageUrl ? createElement("img", { src: item.imageUrl, alt: item.name + "'s image", className: "w-40 object-cover aspect-square", style: { maxWidth: "unset" } }) : createElement("div", { className: "bg-black w-40 h-40" }))), createElement("div", { className: "grow flex flex-col justify-center" }, createElement("h4", { className: "text-center text-xl" }, createElement("b", { className: "indie-flower" }, item.name)), item.type === "track" && item.artists && createElement("p", { className: "text-center text-xs" }, createElement("span", { className: "roboto-400" }, item.artists.join(", ") || "No artists"))));

        const SpotifySVG = ({ fill = "#1DB954", className = "" }) => createElement("svg", { className, fill, viewBox: "0 0 24 24", width: "24", height: "24" }, createElement("path", { d: "M12 0C5.374 0 0 5.373 0 12c0 6.627 5.373 12 12 12s12-5.373 12-12c0-6.627-5.373-12-12-12zm5.521 17.34c-.98.52-1.74.84-2.58.96-.73-.53-1.43-.95-2.2-.95-1.4 0-2.47.96-2.81 2.24 1.84-.13 3.3-1.33 3.73-3.07-.73 1.19-1.76 2.1-3.06 2.49v-2.77c1.83-.73 3.16-2.45 3.16-4.47 0-2.58-1.79-4.24-4.22-4.24-2.3 0-4.02 1.48-4.66 3.52-.18-.5-.58-.9-.93-1.18 2.2-.23 4.36-.5 5.82-.5 3.34 0 6.1 1.8 6.1 5.54 0 3.26-2.1 5.12-5.23 5.74zm-2.35-6.53c0-2.3-1.43-3.72-3.64-3.72-1.88 0-3.3 1.36-3.3 3.06v3.82h3v-2.36z" }));

        return createElement(BaseTemplate, { title: "${templateTitle}", timeRange: "Last Year (All Time)", items: ${itemsJson}, templateId: "${templateId}", className: "text-black indie-flower" }, ({ title, timeRange, items }) => createElement("div", { className: "w-full h-full rounded-none p-4 bg-gray-200" }, createElement("div", { className: "h-full flex flex-col justify-between" }, createElement("div", { className: "mt-2 mb-4 flex items-baseline" }, createElement("h3", { className: "w-max text-left text-5xl mr-2" }, createElement("span", null, title + "...")), createElement("p", { className: "text-lg text-right" }, "(", timeRange, ")")), createElement("div", { className: "grid grow grid-cols-3" }, createElement("div", { className: "grid grid-rows-3 gap-1 mr-1" }, items.slice(0, 3).map((item, index) => createElement(PhotographyListItem, { key: item.id || index, item }))), createElement("div", { className: "grid grid-rows-4 gap-1 mr-1" }, items.slice(3, 7).map((item, index) => createElement(PhotographyListItem, { key: item.id || index, item }))), createElement("div", { className: "grid grid-rows-3 gap-1" }, items.slice(7, 10).map((item, index) => createElement(PhotographyListItem, { key: item.id || index, item })))), createElement("div", { className: "w-full flex justify-between items-center border-black pt-3 mt-4" }, createElement("div", { className: "w-1/2" }, createElement(SpotifySVG, { fill: "#000", className: "w-auto h-5" })), createElement("div", null, createElement("p", { className: "font-bold", style: { fontSize: "1rem" } }, "Tempotify"))))));
      })()
    `,
    "note-1": `
      (() => {
        const { createElement } = React;
        const BaseTemplate = ({ title, timeRange, items, templateId, volNo = 1, children, className = "", style }) =>
          createElement("div", { className: "artboard w-[540px] h-[960px] relative " + className, id: templateId, style }, createElement("div", { className: "w-full h-full flex flex-col" }, children({ items, title, timeRange, volNo })));

        const NoteListItem = ({ item }) => {
          const isTrack = item.type === "track";
          const genres = item.genres || [];
          const artists = item.artists || [];
          return createElement("div", { className: "min-h-[72px] flex items-start" }, createElement("div", { style: { marginTop: "0.1rem" }, className: "mr-1" }, createElement("svg", { className: "w-5 h-5 text-[#dfba5e]", fill: "#dfba5e", viewBox: "0 0 24 24" }, createElement("path", { d: "M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" }))), createElement("div", null, createElement("p", { className: "poppins-600 uppercase" }, createElement("b", null, item.name)), isTrack ? createElement("p", { className: "text-xs" }, "Artists: ", Array.from(artists).join(" ") || "No artist") : createElement("p", { className: "text-xs" }, "Genres: ", genres.join(", ") || "No genre"), isTrack ? createElement("p", { className: "text-xs" }, "Duration: ", item.duration) : createElement("p", { className: "text-xs" }, "Popularity: ", item.popularity)));
        };

        const SpotifySVG = ({ fill = "#1DB954", className = "" }) => createElement("svg", { className, fill, viewBox: "0 0 24 24", width: "24", height: "24" }, createElement("path", { d: "M12 0C5.374 0 0 5.373 0 12c0 6.627 5.373 12 12 12s12-5.373 12-12c0-6.627-5.373-12-12-12zm5.521 17.34c-.98.52-1.74.84-2.58.96-.73-.53-1.43-.95-2.2-.95-1.4 0-2.47.96-2.81 2.24 1.84-.13 3.3-1.33 3.73-3.07-.73 1.19-1.76 2.1-3.06 2.49v-2.77c1.83-.73 3.16-2.45 3.16-4.47 0-2.58-1.79-4.24-4.22-4.24-2.3 0-4.02 1.48-4.66 3.52-.18-.5-.58-.9-.93-1.18 2.2-.23 4.36-.5 5.82-.5 3.34 0 6.1 1.8 6.1 5.54 0 3.26-2.1 5.12-5.23 5.74zm-2.35-6.53c0-2.3-1.43-3.72-3.64-3.72-1.88 0-3.3 1.36-3.3 3.06v3.82h3v-2.36z" }));

        return createElement(BaseTemplate, { title: "${templateTitle}", timeRange: "Last Year (All Time)", items: ${itemsJson}, templateId: "${templateId}", volNo: 1, className: "bg-[#fef3c7] text-black", style: { fontFamily: "'Indie Flower', cursive" } }, ({ title, timeRange, volNo, items }) => createElement("div", { className: "w-full h-full rounded-xl p-6 bg-[#fef3c7] relative overflow-hidden" }, createElement("div", { className: "absolute inset-0 opacity-5", style: { backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E')" }}), createElement("div", { className: "relative z-10 flex flex-col h-full" }, createElement("div", { className: "flex justify-between items-start mb-4" }, createElement("div", null, createElement("p", { className: "text-xs text-amber-600 uppercase tracking-wider" }, timeRange), createElement("h2", { className: "text-2xl font-bold" }, title)), createElement("div", { className: "text-right" }, createElement("p", { className: "text-xs text-amber-600" }, "Vol. " + volNo), createElement("p", { className: "text-xs text-amber-600" }, new Date().toLocaleDateString()))), createElement("div", { className: "flex-1 overflow-y-auto space-y-2 pr-2" }, items.slice(0, 10).map((item, index) => createElement(NoteListItem, { key: item.id || index, item }))), createElement("div", { className: "border-t border-amber-300 pt-4 mt-auto" }, createElement("div", { className: "flex justify-between items-center" }, createElement(SpotifySVG, { fill: "#d97706", className: "w-6 h-6" }), createElement("p", { className: "font-bold text-amber-800" }, "Tempotify"))))));
      })()
    `,
    "pink-1": `
      (() => {
        const { createElement } = React;
        const BaseTemplate = ({ title, timeRange, items, templateId, volNo = 1, children, className = "", style }) =>
          createElement("div", { className: "artboard w-[540px] h-[960px] relative " + className, id: templateId, style }, createElement("div", { className: "w-full h-full flex flex-col" }, children({ items, title, timeRange, volNo })));

        const PastelPinkListItem = ({ item }) => createElement("div", { className: "card w-full h-full shadow-xl flex flex-col", style: { aspectRatio: "8 / 9" } }, createElement("div", { className: "relative w-full h-full" }, createElement("figure", { className: "w-full h-full" }, item.imageUrl ? createElement("img", { src: item.imageUrl, alt: item.name + "'s image", className: "w-full h-full object-cover rounded-2xl opacity-70", style: { maxWidth: "unset", aspectRatio: "8 / 9", filter: "grayscale(100%)" } }) : createElement("div", { className: "bg-white w-full h-full object-cover rounded-2xl opacity-70", style: { maxWidth: "unset", aspectRatio: "8 / 9", filter: "grayscale(100%)" } }))));

        const SpotifySVG = ({ fill = "#1DB954", className = "" }) => createElement("svg", { className, fill, viewBox: "0 0 24 24", width: "24", height: "24" }, createElement("path", { d: "M12 0C5.374 0 0 5.373 0 12c0 6.627 5.373 12 12 12s12-5.373 12-12c0-6.627-5.373-12-12-12zm5.521 17.34c-.98.52-1.74.84-2.58.96-.73-.53-1.43-.95-2.2-.95-1.4 0-2.47.96-2.81 2.24 1.84-.13 3.3-1.33 3.73-3.07-.73 1.19-1.76 2.1-3.06 2.49v-2.77c1.83-.73 3.16-2.45 3.16-4.47 0-2.58-1.79-4.24-4.22-4.24-2.3 0-4.02 1.48-4.66 3.52-.18-.5-.58-.9-.93-1.18 2.2-.23 4.36-.5 5.82-.5 3.34 0 6.1 1.8 6.1 5.54 0 3.26-2.1 5.12-5.23 5.74zm-2.35-6.53c0-2.3-1.43-3.72-3.64-3.72-1.88 0-3.3 1.36-3.3 3.06v3.82h3v-2.36z" }));

        return createElement(BaseTemplate, { title: "${templateTitle}", timeRange: "Last Year (All Time)", items: ${itemsJson}, templateId: "${templateId}", volNo: 1, className: "bg-[#ffe4ec] text-[#781e3c]" }, ({ title, timeRange, volNo, items }) => createElement("div", { className: "w-full h-full rounded-3xl p-4 bg-[#ffe4ec] flex flex-col" }, createElement("div", { className: "flex justify-between items-start mb-4" }, createElement("div", null, createElement("p", { className: "text-xs text-[#be185d] uppercase tracking-wider" }, timeRange), createElement("h2", { className: "text-3xl font-bold modak" }, title)), createElement("div", { className: "text-right" }, createElement("p", { className: "text-xs text-[#be185d]" }, "Vol. " + volNo), createElement("p", { className: "text-xs text-[#be185d]" }, new Date().toLocaleDateString()))), createElement("div", { className: "flex-1 grid grid-cols-2 md:grid-cols-5 gap-3" }, items.slice(0, 10).map((item, index) => createElement(PastelPinkListItem, { key: item.id || index, item }))), createElement("div", { className: "flex justify-between items-center border-t border-[#fbcfe8] pt-4 mt-auto" }, createElement(SpotifySVG, { fill: "#be185d", className: "w-6 h-6" }), createElement("p", { className: "font-bold text-[#be185d]" }, "Tempotify"))));
      })()
    `,
  };

  return templateRenders[template.id] || "";
}

async function generateTemplateHTML(template: typeof templates[0], items: typeof mockItems, port: number) {
  const templateJs = getTemplateJS(template, items, port);

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${template.title}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=League+Spartan:wght@700&family=Roboto:wght@400;700&family=Indie+Flower&family=Poppins:wght@400;600&family=Modak&display=swap" rel="stylesheet">
  <style>
    .league-spartan { font-family: 'League Spartan', sans-serif; }
    .roboto-700 { font-family: 'Roboto', sans-serif; font-weight: 700; }
    .roboto-700-italic { font-family: 'Roboto', sans-serif; font-weight: 700; font-style: italic; }
    .roboto-400 { font-family: 'Roboto', sans-serif; font-weight: 400; }
    .indie-flower { font-family: 'Indie Flower', cursive; }
    .poppins { font-family: 'Poppins', sans-serif; }
    .poppins-600 { font-family: 'Poppins', sans-serif; font-weight: 600; }
    .modak { font-family: 'Modak', cursive; }
    .artboard { width: ${TEMPLATE_WIDTH}px; height: ${TEMPLATE_HEIGHT}px; }
  </style>
</head>
<body>
  <div id="template-root"></div>
  <script type="module">
    import React from 'https://esm.sh/react@18.2.0';
    import ReactDOM from 'https://esm.sh/react-dom@18.2.0/client';

    const templateElement = ${templateJs}

    const root = ReactDOM.createRoot(document.getElementById('template-root'));
    root.render(templateElement);
  </script>
</body>
</html>`;
}

async function main() {
  console.log("Starting template screenshot generator...");

  const { server, port } = await startStaticServer();
  console.log(`Static server running on http://localhost:${port}`);

  const chromePath = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
  
  const browser = await puppeteer.launch({
    headless: true,
    executablePath: chromePath,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  try {
    for (const template of templates) {
      console.log(`\nProcessing ${template.title} (${template.id})...`);

      const items = template.useArtists ? mockArtistItems : mockItems;
      const html = await generateTemplateHTML(template, items, port);

      const page = await browser.newPage();
      await page.setViewport({ width: TEMPLATE_WIDTH, height: TEMPLATE_HEIGHT, deviceScaleFactor: 2 });
      await page.setDefaultNavigationTimeout(60000);

      await page.setContent(html, { waitUntil: 'networkidle0', timeout: 60000 });

      // Debug: log console messages
      page.on('console', msg => {
        console.log(`  Console: ${msg.type()} - ${msg.text()}`);
      });
      page.on('pageerror', error => {
        console.log(`  Page Error: ${error.message}`);
      });

      // Debug: log all network requests
      page.on('request', request => {
        console.log(`  Request: ${request.url()}`);
      });
      page.on('response', response => {
        console.log(`  Response: ${response.url()} - ${response.status()}`);
      });

      // Wait for React to render
      await new Promise(resolve => setTimeout(resolve, 5000));

      // Check what's in the DOM
      const domContent = await page.evaluate(() => {
        const root = document.getElementById('template-root');
        return root ? root.innerHTML.substring(0, 5000) : 'NO ROOT';
      });
      console.log(`  DOM content: ${domContent.substring(0, 500)}...`);

      // Debug: save rendered HTML
      const debugHtml = await page.content();
      fs.writeFileSync(path.join('public/images/templates', template.outputDir, 'debug.html'), debugHtml);

      // Wait a bit more for rendering
      await new Promise(resolve => setTimeout(resolve, 3000));

      const outputDir = path.join('public/images/templates', template.outputDir);
      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }

      const outputPath = path.join(outputDir, 'template-image.jpg');
      await page.screenshot({
        path: outputPath,
        type: 'jpeg',
        quality: 90,
        clip: { x: 0, y: 0, width: TEMPLATE_WIDTH, height: TEMPLATE_HEIGHT },
      });

      console.log(`Saved to ${outputPath}`);
      await page.close();
    }
  } finally {
    await browser.close();
    server.close();
  }

  console.log("\nAll screenshots generated!");
}

main().catch(console.error);