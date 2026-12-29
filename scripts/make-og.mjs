// Génère public/og.png (aperçu de partage 1200×630) à partir d'un SVG original.
// Usage : npm run og
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#F8F6F1"/>
  <rect x="0" y="0" width="1200" height="8" fill="#14202E"/>
  <g font-family="Georgia, 'Times New Roman', serif" fill="#14202E">
    <text x="80" y="210" font-size="76" font-weight="700">Yannick Stéphane</text>
    <text x="80" y="296" font-size="76" font-weight="700">Assi</text>
  </g>
  <g font-family="Arial, Helvetica, sans-serif">
    <text x="80" y="368" font-size="30" font-weight="700" fill="#0F766E">Data Science &amp; AI Engineering</text>
    <text x="80" y="560" font-size="22" fill="#4F5A66">Études, résultats et limites · portfolio</text>
  </g>
  <rect x="660" y="96" width="460" height="438" rx="16" fill="#FFFFFF" stroke="#E3DDD0" stroke-width="2"/>
  <g font-family="Arial, Helvetica, sans-serif" fill="#14202E">
    <text x="692" y="150" font-size="22" font-weight="700">Arbre de décision</text>
    <rect x="692" y="172" width="396" height="22" rx="11" fill="#E6EDF4"/>
    <rect x="692" y="172" width="356" height="22" rx="11" fill="#1E40AF"/>
    <text x="692" y="226" font-size="19" fill="#4F5A66">Sessions bien classées ≈ 90 %</text>
    <rect x="692" y="244" width="396" height="22" rx="11" fill="#E6EDF4"/>
    <rect x="692" y="244" width="202" height="22" rx="11" fill="#0F766E"/>
    <text x="692" y="298" font-size="19" fill="#4F5A66">Acheteurs détectés ≈ 51 %</text>
    <text x="692" y="364" font-size="22" font-weight="700">QDA</text>
    <rect x="692" y="386" width="396" height="22" rx="11" fill="#E6EDF4"/>
    <rect x="692" y="386" width="325" height="22" rx="11" fill="#1E40AF"/>
    <text x="692" y="440" font-size="19" fill="#4F5A66">Sessions bien classées ≈ 82 %</text>
    <rect x="692" y="458" width="396" height="22" rx="11" fill="#E6EDF4"/>
    <rect x="692" y="458" width="265" height="22" rx="11" fill="#0F766E"/>
    <text x="692" y="512" font-size="19" fill="#4F5A66">Acheteurs détectés ≈ 67 %</text>
  </g>
</svg>`;

const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
await writeFile(new URL('../public/og.png', import.meta.url), png);
console.log(`og.png écrit (${png.length} octets)`);
