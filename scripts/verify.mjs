#!/usr/bin/env node
import { readFileSync, existsSync, statSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const verticals = [
  {
    name: 'medtech',
    htmlRel: 'index.html',
    videoSrc: 'assets/videos/medtech-sample-01.mp4',
    vttSrc: 'assets/videos/medtech-sample-01.en.vtt',
    minAssets: 12,
  },
  {
    name: 'semiconductors',
    htmlRel: 'semiconductors/index.html',
    videoSrc: 'assets/videos/semiconductors-sample-01.mp4',
    vttSrc: 'assets/videos/semiconductors-sample-01.en.vtt',
    minAssets: 20,
  },
];

const errors = [];
const passes = [];

function check(condition, okMsg, failMsg) {
  if (condition) {
    passes.push(okMsg);
  } else {
    errors.push(failMsg);
  }
}

for (const v of verticals) {
  const htmlPath = resolve(root, v.htmlRel);
  const baseDir = dirname(htmlPath);
  const tag = `[${v.name}]`;

  check(existsSync(htmlPath), `${tag} ${v.htmlRel} exists`, `${tag} Missing ${v.htmlRel}`);
  if (!existsSync(htmlPath)) continue;

  const html = readFileSync(htmlPath, 'utf8');

  // 1. Document, SEO & GEO metadata
  check(/^<!DOCTYPE html>/i.test(html.trim()), `${tag} Valid HTML5 doctype`, `${tag} Missing <!DOCTYPE html>`);
  check(/<title>[^<]+Dhee Studio<\/title>/i.test(html), `${tag} Standardized Dhee Studio <title> present`, `${tag} Missing standardized Dhee Studio <title>`);
  check(/<meta[^>]+name="description"[^>]+content="[^"]{40,}"/i.test(html), `${tag} Meta description present`, `${tag} Missing meta description`);
  check(/<link[^>]+rel="canonical"[^>]+href="https:\/\/[^"]+"/i.test(html), `${tag} Canonical link present`, `${tag} Missing canonical link`);
  check(/<meta[^>]+property="og:image"[^>]+content="https:\/\/[^"]+\.(?:jpg|png)"/i.test(html), `${tag} Raster og:image present`, `${tag} Missing raster og:image`);
  check(/<meta[^>]+name="viewport"/i.test(html), `${tag} Responsive viewport meta present`, `${tag} Missing viewport meta`);
  check(/<link[^>]+rel="icon"[^>]+href="(?:\.\.\/)?assets\/dhee-logo\.png"/i.test(html), `${tag} Favicon wired to Dhee Studio logo`, `${tag} Missing Dhee Studio logo favicon`);
  const h1Count = (html.match(/<h1\b/gi) || []).length;
  check(h1Count === 1, `${tag} Single semantic <h1> heading`, `${tag} Expected 1 <h1>, found ${h1Count}`);

  // 1b. Schema.org JSON-LD validation
  const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/i);
  check(Boolean(ldMatch), `${tag} Schema.org JSON-LD script present`, `${tag} Missing application/ld+json block`);
  if (ldMatch) {
    try {
      const ld = JSON.parse(ldMatch[1]);
      const types = new Set((ld['@graph'] || []).map((n) => n['@type']));
      for (const reqType of ['Organization', 'Service', 'BreadcrumbList', 'VideoObject', 'FAQPage']) {
        check(types.has(reqType), `${tag} JSON-LD includes ${reqType}`, `${tag} JSON-LD missing ${reqType}`);
      }
    } catch (err) {
      check(false, '', `${tag} Invalid JSON-LD syntax: ${err.message}`);
    }
  }

  // 2. Cleanliness & Studio Positioning
  check(!/images\.tryjuice\.ai/i.test(html), `${tag} Zero external tryjuice image URLs`, `${tag} Found unbundled images.tryjuice.ai URL`);
  check(!/cdn-cgi|email-protection/i.test(html), `${tag} Zero Cloudflare /cdn-cgi/ email artifacts`, `${tag} Found leftover /cdn-cgi/ artifact`);
  check(/<table class="positioning-table">/i.test(html), `${tag} 3-way Studio Positioning table present`, `${tag} Missing 3-way positioning table`);

  // 3. CTAs & dhee.studio links
  check(/mailto:Gayathri@Dhee\.Studio/.test(html), `${tag} Dhee Studio email CTA wired`, `${tag} Missing mailto:Gayathri@Dhee.Studio`);
  check(html.includes(`https://calendly.com/dhee-ai/30min?industry=${v.name}`), `${tag} Calendly attribution CTA wired (?industry=${v.name})`, `${tag} Missing Calendly attribution URL for ${v.name}`);
  check(/href="https:\/\/dhee\.studio\/"/.test(html), `${tag} Links back to https://dhee.studio/`, `${tag} Missing link to https://dhee.studio/`);

  // 4. Embedded HTML5 video & captions
  check(html.includes(`src="${v.videoSrc}"`), `${tag} Embedded HTML5 <video> wired (${v.videoSrc})`, `${tag} Missing video ${v.videoSrc}`);
  check(html.includes(`src="${v.vttSrc}"`), `${tag} WebVTT captions wired (${v.vttSrc})`, `${tag} Missing captions ${v.vttSrc}`);

  // 5. Local asset integrity
  const assetMatches = [...html.matchAll(/(?:src|href|poster)="((?:\.\.\/)?assets\/[^"]+)"/g)].map((m) => m[1]);
  const uniqueAssets = [...new Set(assetMatches)];
  check(uniqueAssets.length >= v.minAssets, `${tag} Found ${uniqueAssets.length} unique local assets`, `${tag} Expected >= ${v.minAssets} local assets, found ${uniqueAssets.length}`);

  for (const relPath of uniqueAssets) {
    const absPath = resolve(baseDir, relPath);
    const ok = existsSync(absPath) && statSync(absPath).size > 0;
    check(ok, `${tag} Asset verified: ${relPath} (${ok ? statSync(absPath).size : 0} bytes)`, `${tag} Missing or empty asset: ${relPath}`);
  }

  // 6. Inline JS syntax validation (ignore JSON-LD script blocks)
  const scripts = [...html.matchAll(/<script(?![^>]*application\/ld\+json)[^>]*>([\s\S]*?)<\/script>/gi)];
  check(scripts.length > 0, `${tag} Found ${scripts.length} inline script block(s)`, `${tag} Missing inline <script>`);
  scripts.forEach((match, idx) => {
    const code = match[1].trim();
    if (!code) return;
    try {
      new vm.Script(code, { filename: `${v.htmlRel}#script-${idx + 1}` });
      passes.push(`${tag} Inline script #${idx + 1} passed JS syntax check`);
    } catch (err) {
      errors.push(`${tag} Inline script #${idx + 1} syntax error: ${err.message}`);
    }
  });
}

// Shared docs preview checks
for (const previewRel of ['docs/preview.png', 'docs/preview-semiconductors.png']) {
  const abs = resolve(root, previewRel);
  const ok = existsSync(abs) && statSync(abs).size > 0;
  check(ok, `[docs] Preview screenshot verified: ${previewRel}`, `[docs] Missing ${previewRel}`);
}

for (const msg of passes) {
  console.log(`  ✓ ${msg}`);
}
if (errors.length > 0) {
  console.error('\nVerification failed:');
  for (const err of errors) {
    console.error(`  ✗ ${err}`);
  }
  process.exit(1);
}

console.log(`\nAll ${passes.length} checks passed across ${verticals.length} verticals.`);
