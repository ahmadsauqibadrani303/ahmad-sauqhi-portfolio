export interface ToolAssetMeta {
  id: string;
  label: string;
  src: string;
}

export const CORE_TOOL_ASSETS: ToolAssetMeta[] = [
  { id: 'react', label: 'React 19', src: '/assets/tools/react.svg' },
  { id: 'typescript', label: 'TypeScript', src: '/assets/tools/typescript.svg' },
  { id: 'javascript', label: 'JavaScript', src: '/assets/tools/javascript.svg' },
  { id: 'tailwind', label: 'Tailwind CSS', src: '/assets/tools/tailwind.svg' },
  { id: 'vite', label: 'Vite', src: '/assets/tools/vite.svg' },
  { id: 'python', label: 'Python', src: '/assets/tools/python.svg' },
  { id: 'fastapi', label: 'FastAPI', src: '/assets/tools/fastapi.svg' },
  { id: 'postgresql', label: 'PostgreSQL / PostGIS', src: '/assets/tools/postgresql.svg' },
  { id: 'leaflet', label: 'Leaflet', src: '/assets/tools/leaflet.svg' },
  { id: 'scikitlearn', label: 'Scikit-learn', src: '/assets/tools/scikitlearn.svg' },
  { id: 'pandas', label: 'Pandas', src: '/assets/tools/pandas.svg' },
  { id: 'matplotlib', label: 'Matplotlib', src: '/assets/tools/matplotlib.svg' },
  { id: 'cpp', label: 'Embedded C++', src: '/assets/tools/cpp.svg' },
  { id: 'arduino', label: 'Arduino', src: '/assets/tools/arduino.svg' },
  { id: 'git', label: 'Git', src: '/assets/tools/git.svg' },
  { id: 'github', label: 'GitHub', src: '/assets/tools/github.svg' },
  { id: 'vercel', label: 'Vercel', src: '/assets/tools/vercel.svg' },
  { id: 'supabase', label: 'Supabase', src: '/assets/tools/supabase.svg' },
  { id: 'docker', label: 'Docker', src: '/assets/tools/docker.svg' },
  { id: 'sheets', label: 'Excel / Sheets', src: '/assets/tools/sheets.svg' },
  { id: 'antigravity', label: 'Antigravity', src: '/assets/tools/antigravity.svg' },
];

const KEYWORD_MAP: [RegExp, ToolAssetMeta][] = [
  [/react/i, CORE_TOOL_ASSETS[0]],
  [/typescript|\bts\b/i, CORE_TOOL_ASSETS[1]],
  [/javascript/i, CORE_TOOL_ASSETS[2]],
  [/tailwind/i, CORE_TOOL_ASSETS[3]],
  [/vite/i, CORE_TOOL_ASSETS[4]],
  [/python/i, CORE_TOOL_ASSETS[5]],
  [/fastapi/i, CORE_TOOL_ASSETS[6]],
  [/postg|postgis|sql/i, CORE_TOOL_ASSETS[7]],
  [/leaflet|webgis/i, CORE_TOOL_ASSETS[8]],
  [/scikit|k-means|ml\b/i, CORE_TOOL_ASSETS[9]],
  [/pandas/i, CORE_TOOL_ASSETS[10]],
  [/matplotlib/i, CORE_TOOL_ASSETS[11]],
  [/c\+\+/i, CORE_TOOL_ASSETS[12]],
  [/arduino/i, CORE_TOOL_ASSETS[13]],
  [/\bgit\b(?!hub)/i, CORE_TOOL_ASSETS[14]],
  [/github/i, CORE_TOOL_ASSETS[15]],
  [/vercel/i, CORE_TOOL_ASSETS[16]],
  [/supabase/i, CORE_TOOL_ASSETS[17]],
  [/docker/i, CORE_TOOL_ASSETS[18]],
  [/sheet|excel|spreadsheet/i, CORE_TOOL_ASSETS[19]],
  [/antigravity/i, CORE_TOOL_ASSETS[20]],
];

export function matchToolAssets(label: string): ToolAssetMeta[] {
  const found: ToolAssetMeta[] = [];
  for (const [regex, meta] of KEYWORD_MAP) {
    if (regex.test(label) && !found.some((f) => f.id === meta.id)) {
      found.push(meta);
    }
  }
  return found;
}
