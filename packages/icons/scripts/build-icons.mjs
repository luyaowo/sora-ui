import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkgRoot = path.resolve(__dirname, '..');
const rawDir = path.join(pkgRoot, 'raw-svg');
const outSvgDir = path.join(pkgRoot, 'svg');
const outSrcDir = path.join(pkgRoot, 'src');

fs.mkdirSync(outSvgDir, { recursive: true });
fs.mkdirSync(outSrcDir, { recursive: true });

const manifest = JSON.parse(fs.readFileSync(path.join(rawDir, 'manifest.json'), 'utf8'));

function toPascalCase(slug) {
  return slug
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

const DARK_COLORS = new Set([
  '#18191a',
  '#181c22',
  '#292f38',
  '#200e32',
  '#313233',
  '#000000',
  '#000',
  '#333333',
  '#333',
  '#222222',
  '#222',
  '#1f2329',
  '#1d2129',
  '#262626',
  '#1a1a1a',
  '#626366',
  '#939599',
  '#979797',
]);

function cleanSvg(raw, slug) {
  let s = raw
    .replace(/<\?xml[^>]*\?>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<title>[\s\S]*?<\/title>/gi, '')
    .replace(/<desc>[\s\S]*?<\/desc>/gi, '')
    .trim();

  // Extract viewBox
  const vbMatch = s.match(/viewBox="([^"]+)"/i);
  const viewBox = vbMatch ? vbMatch[1] : '0 0 48 48';

  // Extract inner content of <svg ...>...</svg>
  const innerMatch = s.match(/<svg[^>]*>([\s\S]*?)<\/svg>/i);
  let inner = innerMatch ? innerMatch[1].trim() : '';

  // Remove transparent bounding box rect if it has no fill/stroke
  inner = inner.replace(
    /<rect[^>]*id="透明底图"[^>]*>(?:<\/rect>)?/gi,
    ''
  );

  // Find all referenced IDs (url(#id) or href="#id")
  const referencedIds = new Set();
  for (const m of inner.matchAll(/url\(#([^)]+)\)/g)) referencedIds.add(m[1]);
  for (const m of inner.matchAll(/(?:xlink:)?href="#([^"]+)"/g)) referencedIds.add(m[1]);

  // Namespace referenced IDs so multiple icons on the same page never collide
  for (const refId of referencedIds) {
    const safeId = `exo-${slug}-${refId.replace(/[^a-zA-Z0-9_-]/g, '_')}`;
    const escaped = refId.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    inner = inner
      .replace(new RegExp(`id="${escaped}"`, 'g'), `id="${safeId}"`)
      .replace(new RegExp(`url\\(#${escaped}\\)`, 'g'), `url(#${safeId})`)
      .replace(new RegExp(`href="#${escaped}"`, 'g'), `href="#${safeId}"`);
  }

  // Strip unreferenced id attributes
  inner = inner.replace(/\s+id="([^"]+)"/g, (full, idVal) => {
    return idVal.startsWith(`exo-${slug}-`) ? full : '';
  });

  // Normalize monochrome ink colors to currentColor
  inner = inner.replace(/(fill|stroke)="(#[0-9a-fA-F]{3,6})"/g, (full, attr, hex) => {
    if (DARK_COLORS.has(hex.toLowerCase())) {
      return `${attr}="currentColor"`;
    }
    return full;
  });

  // Compact whitespace
  inner = inner.replace(/\s*\n\s*/g, '').replace(/>\s+</g, '><').trim();

  const standalone = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" fill="none">${inner}</svg>`;
  return { viewBox, inner, standalone };
}

const entries = [];
const usedComponents = new Set();

// Clean output SVG directory so removed icons don't linger
for (const f of fs.readdirSync(outSvgDir)) {
  if (f.endsWith('.svg')) fs.unlinkSync(path.join(outSvgDir, f));
}

const EXCLUDED_EXACT = new Set([
  'finance-security-2',
  'success-abstract',
  'alert-abstract',
  '4',
  'toggle-star-line',
  'point-4',
  'hospital',
  'line-medical-record',
  'line-hospital',
]);

const EXCLUDED_CATEGORIES = new Set(['health', 'point']);

function isExcludedIcon(name, category) {
  if (EXCLUDED_CATEGORIES.has(category)) return true;
  if (EXCLUDED_EXACT.has(name)) return true;
  if (name.startsWith('number-') || name.startsWith('number-fill-')) return true;
  if (name === 'alert-success' || name.startsWith('alert-success-')) return true;
  return false;
}

// Sketch source names are swapped for these two: chevron_left draws ">" and chevron_right draws "<".
const RENAME = { 'chevron-left': 'chevron-right', 'chevron-right': 'chevron-left' };

for (const item of manifest) {
  if (RENAME[item.name]) item.name = RENAME[item.name];
  if (isExcludedIcon(item.name, item.category)) continue;
  const rawFile = path.join(rawDir, `${item.id}.svg`);
  if (!fs.existsSync(rawFile)) continue;

  const raw = fs.readFileSync(rawFile, 'utf8');
  const { viewBox, inner, standalone } = cleanSvg(raw, item.name);
  if (!inner || !/<(path|circle|rect|polygon|polyline|ellipse|line)\b/i.test(inner)) continue;

  fs.writeFileSync(path.join(outSvgDir, `${item.name}.svg`), standalone + '\n', 'utf8');

  let compBase = toPascalCase(item.name);
  if (/^[0-9]/.test(compBase)) compBase = `Icon${compBase}`;
  let componentName = `${compBase}Icon`;
  if (usedComponents.has(componentName)) {
    let idx = 2;
    while (usedComponents.has(`${compBase}${idx}Icon`)) idx++;
    componentName = `${compBase}${idx}Icon`;
  }
  usedComponents.add(componentName);

  entries.push({
    name: item.name,
    componentName,
    category: item.category,
    viewBox,
    inner,
    svg: standalone,
  });
}

// Generate src/icons.tsx
const iconLines = [
  `import { createIcon, type ExoraIconComponent } from './createIcon';`,
  ``,
];
for (const e of entries) {
  iconLines.push(
    `export const ${e.componentName} = createIcon(${JSON.stringify(e.componentName)}, ${JSON.stringify(e.viewBox)}, ${JSON.stringify(e.inner)});`
  );
}
iconLines.push(``);
iconLines.push(`export const iconMap: Record<string, ExoraIconComponent> = {`);
for (const e of entries) {
  iconLines.push(`  ${JSON.stringify(e.name)}: ${e.componentName},`);
}
iconLines.push(`};`);
iconLines.push(``);

fs.writeFileSync(path.join(outSrcDir, 'icons.tsx'), iconLines.join('\n'), 'utf8');

// Generate src/meta.ts
const metaData = entries.map(({ name, componentName, category, svg }) => ({
  name,
  componentName,
  category,
  svg,
}));
const metaContent = `export interface ExoraIconMeta {
  name: string;
  componentName: string;
  category: string;
  svg: string;
}

export const iconMeta: ExoraIconMeta[] = ${JSON.stringify(metaData, null, 2)};
`;
fs.writeFileSync(path.join(outSrcDir, 'meta.ts'), metaContent, 'utf8');

// Generate src/index.ts
const indexContent = `export { createIcon, type ExoraIconProps, type ExoraIconComponent } from './createIcon';
export * from './icons';
export { iconMeta, type ExoraIconMeta } from './meta';
`;
fs.writeFileSync(path.join(outSrcDir, 'index.ts'), indexContent, 'utf8');

console.log(`Built ${entries.length} cleaned SVGs and React icon components.`);
