/**
 * Incandescent — one-time Cloudflare build preparation.
 * GitHub currently stores content and asset files at repository root.
 * Build command: node incandescent-fix.js && npm run build
 * Supports future Pages CMS edits, uploads and original sun proportions.
 */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const at = p => path.join(root, p);
const mkdir = p => fs.mkdirSync(at(p), { recursive: true });
mkdir('content');
mkdir('public/assets');
mkdir('public/uploads');

for (const name of ['site.json', 'about.json', 'services.json', 'contact.json']) {
  if (!fs.existsSync(at(name))) throw new Error(`Missing ${name} in GitHub root folder.`);
  fs.copyFileSync(at(name), at('content/' + name));
}
for (const name of ['favicon.png', 'sun-emblem.png', 'sun-emblem-mono.png',
                    'incandescent-logo-source-serif.png', 'styles.css', 'site.js']) {
  if (!fs.existsSync(at(name))) throw new Error(`Missing ${name} in GitHub root folder.`);
  fs.copyFileSync(at(name), at('public/assets/' + name));
}

function copyFolder(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const from = path.join(src, entry.name), to = path.join(dst, entry.name);
    if (entry.isDirectory()) copyFolder(from, to);
    else if (entry.isFile()) fs.copyFileSync(from, to);
  }
}
if (fs.existsSync(at('uploads'))) copyFolder(at('uploads'), at('public/uploads'));

// Preserve the logo's real proportions at every size, including mobile.
fs.appendFileSync(at('public/assets/styles.css'), `
/* Incandescent logo sizing fix */
.brand img { width:56px !important; height:auto !important; aspect-ratio:auto !important; object-fit:contain !important; flex:0 0 auto; }
.small-sun img { width:100%; height:auto !important; aspect-ratio:auto !important; object-fit:contain !important; display:block; }
.contact-sun { width:95%; height:auto !important; aspect-ratio:auto !important; object-fit:contain !important; display:block; }
.hero-sun { height:auto !important; aspect-ratio:auto !important; object-fit:contain !important; }
@media (max-width:760px) { .brand img { width:48px !important; } }
`);

// The words "A little fire. A lot of purpose." sit on top of the first logo.
// They're separate HTML, not part of the sun artwork; remove just those words.
const buildFile = at('build.js');
let build = fs.readFileSync(buildFile, 'utf8');
build = build.replace(/<span class="art-note">A little fire\.<br>A lot of purpose\.<\/span>/, '');

// Allow Pages CMS photographs, including jpeg, jpg, png, webp and avif.
build = build.replace('webp|gif|svg)', 'webp|gif|svg|avif)');
fs.writeFileSync(buildFile, build);

// Report missing image files clearly in Cloudflare build logs.
const about = JSON.parse(fs.readFileSync(at('about.json'), 'utf8'));
for (const p of about.projects || []) {
  if (typeof p.image !== 'string' || !p.image.startsWith('/uploads/')) continue;
  const file = at('public' + p.image);
  if (!fs.existsSync(file)) console.warn(`PHOTO MISSING: ${p.title} -> ${p.image}`);
  else console.log(`Photo found: ${p.title}`);
}
console.log('Logo, image uploads and hero text corrections prepared.');
