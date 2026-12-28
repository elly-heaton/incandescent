// Incandescent: dependency-free static website generator.
// Editing content: content/*.json (also editable in Pages CMS).
const fs = require('node:fs');
const path = require('node:path');

const root = __dirname;
const out = path.join(root, 'dist');
// Accept the normal folder layout and a flat GitHub upload.
const contentRoot = fs.existsSync(path.join(root, 'content', 'site.json')) ? path.join(root, 'content') : root;
const read = name => JSON.parse(fs.readFileSync(path.join(contentRoot, name + '.json'), 'utf8'));
const site = read('site');
const about = read('about');
const services = read('services');
const contact = read('contact');
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const para = (t, className='') => String(t ?? '').split(/\n\s*\n/).filter(x=>x.trim()).map(x=>`<p${className?` class="${className}"`:''}>${esc(x.trim()).replace(/\n/g,'<br>')}</p>`).join('\n');
const origin = site.website.replace(/\/$/,'');
const safeImage = v => /^\/(?:uploads|assets)\/[a-zA-Z0-9_./-]+\.(?:png|jpe?g|webp|gif|svg)$/i.test(v ?? '') ? v : '';

function copyRecursive(src, dest) {
  fs.mkdirSync(dest,{recursive:true});
  for (const d of fs.readdirSync(src,{withFileTypes:true})) {
    const from=path.join(src,d.name), to=path.join(dest,d.name);
    if(d.isDirectory()) copyRecursive(from,to); else fs.copyFileSync(from,to);
  }
}
function layout({page,title,description,body}){
  const url = page==='home' ? '/' : `/${page}/`;
  const nav = [{label:'About',url:'/'},{label:'Services',url:'/services/'},{label:'Contact',url:'/contact/'}]
     .map(n=>`<a href="${n.url}" class="nav-link ${n.url===url?'is-current':''}" ${n.url===url?'aria-current="page"':''}>${n.label}</a>`).join('');
  return `<!doctype html>
<html lang="en-GB">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)} · Incandescent</title>
  <meta name="description" content="${esc(description)}">
  <meta name="theme-color" content="#fffaf0">
  <meta property="og:type" content="website"><meta property="og:title" content="${esc(title)} · Incandescent"><meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(origin + url)}"><meta property="og:image" content="${esc(origin)}/assets/incandescent-logo-source-serif.png">
  <link rel="canonical" href="${esc(origin + url)}">
  <link rel="icon" href="/assets/favicon.png" type="image/png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/assets/styles.css">
  <script src="/assets/site.js" defer></script>
</head>
<body class="page-${page}">
<a class="skip-link" href="#main-content">Skip to content</a>
<header class="site-header" id="top">
 <div class="container header-inner">
  <a href="/" class="brand" aria-label="Incandescent, homepage">
   <img src="/assets/sun-emblem.png" width="56" height="32" alt="" aria-hidden="true"><span>Incandescent</span>
  </a>
  <button type="button" class="menu-toggle" aria-label="Open navigation" aria-expanded="false" aria-controls="main-nav"><span></span><span></span><span></span></button>
  <nav class="main-nav" id="main-nav" aria-label="Main navigation">${nav}</nav>
 </div>
</header>
<main id="main-content">${body}</main>
<footer class="site-footer">
 <div class="container footer-grid">
  <div><a class="footer-brand" href="/">Incandescent<span class="period">.</span></a><p>${esc(site.footer_line)}</p></div>
  <div class="footer-links"><a href="/">About</a><a href="/services/">Services</a><a href="/contact/">Contact</a></div>
  <div class="footer-contact"><a href="mailto:${esc(site.email)}">${esc(site.email)}</a><span>${esc(site.coverage)}</span><span>© <span id="year">2027</span> Incandescent</span></div>
 </div>
</footer>
</body></html>`;
}
function ctaBand(){ return `<section class="cta-band"><div class="container cta-inner"><div><span class="eyebrow eyebrow-light">Ready to make something happen?</span><h2>Good ideas deserve to go somewhere.</h2></div><a class="button button-light" href="/contact/">Let’s talk <span aria-hidden="true">↗</span></a></div></section>`; }
function projectCard(p,i){
 const src=safeImage(p.image);
 const visual=src?`<img src="${esc(src)}" alt="${esc(p.title)} project photograph" loading="lazy">`:`<span class="project-number">0${i+1}</span><span class="project-ornament" aria-hidden="true">✳</span>`;
 return `<article class="project-card"><div class="project-visual project-visual-${(i%3)+1}">${visual}</div><div class="project-body"><span class="eyebrow">${esc(p.type)}</span><h3>${esc(p.title)}</h3>${para(p.description)} </div></article>`;
}
const aboutBody = `
<section class="hero"><div class="container hero-grid">
 <div class="hero-copy"><div class="eyebrow with-line">${esc(about.eyebrow)}</div>
 <h1>${esc(about.hero_first)}<br><em>${esc(about.hero_second)}</em></h1>
 <p class="hero-lead">${esc(about.hero_intro)}</p>
 <div class="hero-actions"><a class="button button-dark" href="/services/">What I can help with <span aria-hidden="true">↗</span></a><a class="text-link" href="/contact/">Get in touch <span aria-hidden="true">→</span></a></div>
 <div class="launch-chip">${esc(site.launch_note)}</div>
 </div>
 <div class="hero-art" aria-label="Incandescent sun and flame emblem"><div class="art-circle circle-one"></div><div class="art-circle circle-two"></div><img class="hero-sun" src="/assets/sun-emblem.png" alt="Incandescent sun and flame emblem" width="920" height="462"><span class="art-note">A little fire.<br>A lot of purpose.</span></div>
 </div></section>
<section class="manifesto" aria-label="What drives me"><div class="container manifesto-inner"><span class="eyebrow eyebrow-light">What drives me</span><p>“${esc(about.hero_quote)}”</p></div></section>
<section class="section section-intro"><div class="container two-col"><div class="section-side"><span class="eyebrow">${esc(about.intro_label)}</span><h2>${esc(about.intro_heading)}</h2></div><div class="section-main">${para(about.intro_text,'body-large')}<div class="belief-grid"><div class="belief"><span>01 / Vision</span>${para(about.vision)}</div><div class="belief"><span>02 / Mission</span>${para(about.mission)}</div></div><div class="values-line"><span class="eyebrow">What matters to me</span><p>${about.values.map(v=>esc(v)).join(' <span class="dot-sep" aria-hidden="true">·</span> ')}</p></div></div></div></section>
<section class="section about-section"><div class="container two-col"><div class="section-side"><span class="eyebrow">${esc(about.bio_label)}</span><h2>${esc(about.bio_heading)}</h2><div class="small-sun" aria-hidden="true"><img src="/assets/sun-emblem.png" alt=""></div></div><div class="section-main">${para(about.bio_text,'body-large')}<blockquote class="small-quote">${esc(about.bio_note)}</blockquote></div></div></section>
<section class="section approach-section"><div class="container approach-grid"><div><span class="eyebrow">${esc(about.approach_label)}</span><h2>${esc(about.approach_heading)}</h2></div><div>${para(about.approach_text,'body-large')}</div></div></section>
<section class="section work-section"><div class="container"><div class="section-topline"><div><span class="eyebrow">${esc(about.work_label)}</span><h2>${esc(about.work_heading)}</h2></div><p>${esc(about.work_intro)}</p></div><div class="projects">${about.projects.map(projectCard).join('\n')}</div></div></section>
${ctaBand()}`;

const serviceBody=`<section class="page-hero simple-page-hero"><div class="container"><span class="eyebrow with-line">${esc(services.eyebrow)}</span><h1>${esc(services.heading)}</h1><p class="page-lead">${esc(services.intro)}</p></div></section>
<section class="section service-section"><div class="container"><div class="service-grid">${services.items.map((item,i)=>`<article class="service-card"><span class="service-number">${String(i+1).padStart(2,'0')}</span><h2>${esc(item.title)}</h2>${para(item.description)}</article>`).join('')}</div></div></section>
<section class="section working-section"><div class="container working-grid"><span class="eyebrow">How we can work together</span><div><h2>${esc(services.working_heading)}</h2>${para(services.working_text,'body-large')}<a href="/contact/" class="button button-dark">Start a conversation <span aria-hidden="true">↗</span></a></div></div></section>`;

const contactBody=`<section class="contact-wrap"><div class="container contact-grid"><div class="contact-main"><span class="eyebrow with-line">${esc(contact.eyebrow)}</span><h1>${esc(contact.heading)}</h1><p class="page-lead">${esc(contact.intro)}</p><p class="contact-secondary">${esc(contact.invite)}</p><a href="mailto:${esc(site.email)}" class="email-link">${esc(site.email)}<span aria-hidden="true">↗</span></a></div><aside class="contact-aside"><img src="/assets/sun-emblem.png" alt="" class="contact-sun"/><div class="contact-meta"><span class="eyebrow">Where I work</span><p>${esc(contact.availability)}</p><span class="eyebrow">Find me online</span><a href="${esc(site.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a></div></aside></div></section>`;

fs.rmSync(out,{recursive:true,force:true});
fs.mkdirSync(out,{recursive:true});
// Original release uses public/assets/. If GitHub flattened the folders,
// gather the same assets from the repository root instead.
if (fs.existsSync(path.join(root, 'public'))) {
  copyRecursive(path.join(root, 'public'), out);
} else {
  const assetsDir = path.join(out, 'assets');
  fs.mkdirSync(assetsDir, {recursive:true});
  for (const filename of ['favicon.png', 'incandescent-logo-source-serif.png',
       'site.js', 'styles.css', 'sun-emblem-mono.png', 'sun-emblem.png']) {
    const input = path.join(root, filename);
    if (!fs.existsSync(input)) {
      throw new Error('Missing website asset: ' + filename);
    }
    fs.copyFileSync(input, path.join(assetsDir, filename));
  }
  if (fs.existsSync(path.join(root, 'uploads'))) {
    copyRecursive(path.join(root, 'uploads'), path.join(out, 'uploads'));
  } else {
    fs.mkdirSync(path.join(out, 'uploads'), {recursive:true});
  }
}
for(const [url, name, body, description] of [
  ['/', 'About', aboutBody,site.meta_description],
  ['/services/','Services',serviceBody,services.intro],
  ['/contact/','Contact',contactBody,contact.intro]
]){
 const target=path.join(out,url,'index.html');
 fs.mkdirSync(path.dirname(target),{recursive:true});
 fs.writeFileSync(target,layout({page:url==='/'?'home':url.slice(1,-1),title:name,description,body}),'utf8');
}
fs.writeFileSync(path.join(out,'robots.txt'),`User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
fs.writeFileSync(path.join(out,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['/','/services/','/contact/'].map(x=>`<url><loc>${esc(origin+x)}</loc></url>`).join('')}</urlset>`);
console.log(`Built Incandescent: ${out}`);
