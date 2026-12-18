import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
import fs from "node:fs";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const avatarData = fs.readFileSync(path.join(root, "public/images/profilepic.webp")).toString("base64");
const avatarUrl = `data:image/webp;base64,${avatarData}`;
const outPath = path.join(root, "public/og.png");

const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1200px; height: 630px; overflow: hidden;
    background: #0b0d12;
    color: #f1f5f9;
    font-family: "Segoe UI", "Helvetica Neue", Arial, sans-serif;
    position: relative;
  }
  .grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(to right, rgba(255,255,255,0.055) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255,255,255,0.055) 1px, transparent 1px);
    background-size: 56px 56px;
    mask-image: radial-gradient(ellipse 85% 75% at 45% 35%, #000 25%, transparent 78%);
  }
  .blob { position: absolute; border-radius: 999px; filter: blur(100px); }
  .blob-a { width: 480px; height: 480px; background: #7c3aed; opacity: 0.34; top: -180px; right: -100px; }
  .blob-b { width: 380px; height: 380px; background: #3b82f6; opacity: 0.25; bottom: -190px; left: -80px; }
  .content {
    position: relative; z-index: 2;
    width: 100%; height: 100%;
    padding: 62px 68px;
    display: flex; flex-direction: column; justify-content: space-between;
  }
  .pill {
    display: inline-flex; align-items: center; gap: 10px;
    border: 1px solid rgba(255,255,255,0.14);
    background: rgba(255,255,255,0.04);
    border-radius: 999px;
    padding: 9px 16px;
    font-size: 15px; font-weight: 600; color: #cbd5e1;
    width: fit-content;
  }
  .dot { width: 9px; height: 9px; border-radius: 999px; background: #34d399; box-shadow: 0 0 0 5px rgba(52,211,153,0.16); }
  .main { display: flex; align-items: center; justify-content: space-between; gap: 48px; }
  .eyebrow { font-family: Consolas, monospace; font-size: 15px; letter-spacing: 0.24em; text-transform: uppercase; color: #8b93a7; margin-bottom: 14px; }
  h1 { font-size: 76px; line-height: 0.98; letter-spacing: -0.035em; font-weight: 800; color: #f8fafc; }
  .role {
    margin-top: 14px; font-size: 34px; font-weight: 800; letter-spacing: -0.02em;
    background: linear-gradient(100deg, #c084fc, #60a5fa 55%, #c084fc);
    -webkit-background-clip: text; background-clip: text; color: transparent;
  }
  .pitch { margin-top: 20px; max-width: 620px; font-size: 19px; line-height: 1.5; color: #94a3b8; }
  .avatar-wrap { position: relative; flex-shrink: 0; width: 248px; height: 248px; }
  .avatar-ring {
    position: absolute; inset: -10px; border-radius: 40px;
    background: linear-gradient(135deg, rgba(168,85,247,0.65), rgba(96,165,250,0.35), transparent 70%);
    filter: blur(0.5px);
  }
  .avatar {
    position: relative; width: 248px; height: 248px; border-radius: 34px;
    object-fit: cover; border: 1px solid rgba(255,255,255,0.18);
    box-shadow: 0 30px 80px -20px rgba(0,0,0,0.7);
  }
  .footer { display: flex; align-items: center; justify-content: space-between; gap: 24px; }
  .url { font-family: Consolas, monospace; font-size: 17px; color: #cbd5e1; }
  .url strong { color: #fff; }
  .chips { display: flex; gap: 10px; }
  .chip {
    font-family: Consolas, monospace; font-size: 13px; font-weight: 600; color: #cbd5e1;
    border: 1px solid rgba(255,255,255,0.14); background: rgba(255,255,255,0.04);
    border-radius: 10px; padding: 7px 12px;
  }
</style>
</head>
<body>
  <div class="grid"></div>
  <div class="blob blob-a"></div>
  <div class="blob blob-b"></div>
  <div class="content">
    <div class="pill"><span class="dot"></span> Open to full-stack roles · Dhaka, BD (UTC+6)</div>
    <div class="main">
      <div>
        <div class="eyebrow">Portfolio · preeta.dev</div>
        <h1>Anannya Preeta</h1>
        <div class="role">Full-Stack Engineer &amp; Interface Designer</div>
        <p class="pitch">Enterprise web applications end to end — .NET and React, from API and data layer to interfaces people can feel.</p>
      </div>
      <div class="avatar-wrap">
        <div class="avatar-ring"></div>
        <img class="avatar" src="${avatarUrl}" alt="" />
      </div>
    </div>
    <div class="footer">
      <div class="url"><strong>preeta.dev</strong> · portfolio &amp; writing</div>
      <div class="chips">
        <span class="chip">.NET · ASP.NET Core</span>
        <span class="chip">React · TypeScript</span>
        <span class="chip">Rust CLI</span>
      </div>
    </div>
  </div>
</body>
</html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: "load" });
await page.screenshot({ path: outPath, type: "png" });
await browser.close();
console.log(`OG image written to ${outPath}`);

