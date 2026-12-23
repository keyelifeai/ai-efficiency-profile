# 2026 AI 年度效率档案 · AI Efficiency Profile (Offline Web Edition)

**Live Demo (Zero Login, Zero Tracking):** https://keyelifeai.github.io/ai-efficiency-profile/

A pure offline, zero-dependency single-page app that turns your 2026 AI usage habits into a 5-axis radar chart, an efficiency archetype, fun highlight/debuff tags, and a downloadable `1080×1440` PNG archive poster — all computed locally in your browser.

纯静态、零依赖、零后端的 2026 年度 AI 效率自测工具：勾选 4 组年度使用习惯，3 秒本地算出五维雷达图、年度称号、彩蛋标签与 2027 行动建议，支持一键下载 `1080×1440` 高清 PNG 海报与复制晒分文案。

## Architecture Highlights / 工程特性

- **Strict offline privacy (`connect-src 'none'`)**: Zero API calls, zero CDN scripts, zero analytics, zero cookies. All computations run in-browser.
- **Deterministic seeded scoring (FNV-1a + xorshift)**: Concatenates `nick|tools|spend|scene|moment|reroll`, hashes with FNV-1a (`2166136261` / `16777619`), and feeds a 4-line xorshift PRNG. Same inputs always produce identical scores; clicking "换一组标签" increments `reroll` to re-seed tags.
- **Dual rendering (Inline SVG + Offscreen Canvas)**: Interactive 5-axis radar renders with inline `<svg>`; poster export draws a crisp `1080×1440` (3:4) PNG onto an offscreen `<canvas>` and downloads directly via `Blob` URL (`<a download>` fallback).
- **ES2017-safe vanilla JS**: No build step, no bundler, no frameworks — 4 static files (`index.html`, `style.css`, `app.js`, `icon.png`).

## Local Usage / 本地运行

Open `index.html` directly in any modern browser, or serve statically:

```bash
python3 -m http.server 8080
```

## License

MIT © 2026 Keye (`keyelifeai`)
