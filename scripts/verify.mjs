#!/usr/bin/env node
import { readFileSync, existsSync, statSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const htmlPath = resolve(root, 'index.html');

const errors = [];
const passes = [];

function check(condition, okMsg, failMsg) {
  if (condition) {
    passes.push(okMsg);
  } else {
    errors.push(failMsg);
  }
}

check(existsSync(htmlPath), 'index.html exists', 'Missing index.html');
const html = readFileSync(htmlPath, 'utf8');

// 1. Document & metadata checks
check(/^<!DOCTYPE html>/i.test(html.trim()), 'Valid HTML5 doctype', 'Missing <!DOCTYPE html>');
check(/<title>[^<]+<\/title>/i.test(html), 'Document <title> present', 'Missing <title>');
check(/<meta[^>]+name="viewport"/i.test(html), 'Responsive viewport meta present', 'Missing viewport meta');
check(/<link[^>]+rel="icon"[^>]+href="assets\/dhee-logo\.png"/i.test(html), 'Favicon wired to DHEE logo', 'Missing DHEE logo favicon');
const h1Count = (html.match(/<h1\b/gi) || []).length;
check(h1Count === 1, 'Single semantic <h1> heading', `Expected exactly 1 <h1>, found ${h1Count}`);

// 2. Cleanliness checks (no external image links or Cloudflare email artifacts)
check(!/images\.tryjuice\.ai/i.test(html), 'Zero external tryjuice image URLs (all assets local)', 'Found unbundled images.tryjuice.ai URL');
check(!/cdn-cgi|email-protection/i.test(html), 'Zero Cloudflare /cdn-cgi/ email-obfuscation artifacts', 'Found leftover /cdn-cgi/ artifact');

// 3. CTA & contact links
check(/mailto:Gayathri@Dhee\.Studio/.test(html), 'DHEE email CTA wired (Gayathri@Dhee.Studio)', 'Missing mailto:Gayathri@Dhee.Studio');
check(/calendar\.google\.com\/calendar\/u\/0\/appointments\/schedules\//.test(html), 'DHEE booking calendar link present', 'Missing Google Calendar booking link');

// 4. Local asset integrity check (src, href, and video poster)
const assetMatches = [...html.matchAll(/(?:src|href|poster)="(assets\/[^"]+)"/g)].map((m) => m[1]);
const uniqueAssets = [...new Set(assetMatches)];
check(uniqueAssets.length >= 12, `Found ${uniqueAssets.length} unique local assets referenced`, `Expected >= 12 local assets (logo, 9 images, mp4, vtt), found ${uniqueAssets.length}`);
check(/<video[^>]+id="sampleVideo"[^>]+src="assets\/videos\/medtech-sample-01\.mp4"/i.test(html), 'Embedded HTML5 <video> sample film present', 'Missing embedded <video> sample film');
check(/<track[^>]+src="assets\/videos\/medtech-sample-01\.en\.vtt"/i.test(html), 'WebVTT captions track wired', 'Missing WebVTT captions track');

for (const relPath of uniqueAssets) {
  const absPath = resolve(root, relPath);
  const ok = existsSync(absPath) && statSync(absPath).size > 0;
  check(ok, `Local asset verified: ${relPath} (${ok ? statSync(absPath).size : 0} bytes)`, `Missing or empty local asset: ${relPath}`);
}

// 5. README preview screenshot check
const previewPath = resolve(root, 'docs/preview.png');
check(existsSync(previewPath) && statSync(previewPath).size > 0, 'README preview screenshot exists (docs/preview.png)', 'Missing docs/preview.png');

// 6. Inline <script> JS syntax validation
const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
check(scripts.length > 0, `Found ${scripts.length} inline script block(s)`, 'Expected at least 1 inline <script> block');
scripts.forEach((match, idx) => {
  const code = match[1].trim();
  if (!code) return;
  try {
    new vm.Script(code, { filename: `index.html#script-${idx + 1}` });
    passes.push(`Inline script #${idx + 1} passed JS syntax check`);
  } catch (err) {
    errors.push(`Inline script #${idx + 1} syntax error: ${err.message}`);
  }
});

// Report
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

console.log(`\nAll ${passes.length} checks passed.`);
