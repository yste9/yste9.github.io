// Génère public/og-v2.png (aperçu de partage 1200×630) à partir d'un SVG original.
// Usage : npm run og            -> écrit public/og-v2.png
//         node scripts/make-og.mjs verification/og-proposition.png   -> écrit ailleurs
// Les plateformes recadrent et réduisent l'image : texte gros, contenu dans la zone centrale.
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#F8F6F1"/>
  <rect x="0" y="0" width="1200" height="12" fill="#14202E"/>

  <g font-family="Georgia, 'Times New Roman', serif" fill="#14202E" font-weight="700">
    <text x="90" y="200" font-size="92">Yannick</text>
    <text x="90" y="296" font-size="92">Stéphane</text>
    <text x="90" y="392" font-size="92">Assi</text>
  </g>
  <rect x="90" y="432" width="64" height="6" rx="3" fill="#0F766E"/>
  <g font-family="Arial, Helvetica, sans-serif">
    <text x="90" y="492" font-size="38" font-weight="700" fill="#0F766E">Data Science</text>
    <text x="90" y="540" font-size="38" font-weight="700" fill="#0F766E">&amp; AI Engineering</text>
  </g>

  <rect x="650" y="110" width="460" height="410" rx="20" fill="#FFFFFF" stroke="#E3DDD0" stroke-width="3"/>
  <g font-family="Arial, Helvetica, sans-serif" fill="#14202E">
    <text x="690" y="178" font-size="28" font-weight="700" fill="#4F5A66">Un modèle, deux lectures</text>
    <text x="690" y="262" font-size="64" font-weight="700">≈ 90 %</text>
    <text x="690" y="302" font-size="30" fill="#4F5A66">sessions bien classées</text>
    <rect x="690" y="322" width="380" height="20" rx="10" fill="#E8E3D8"/>
    <rect x="690" y="322" width="342" height="20" rx="10" fill="#1E40AF"/>
    <text x="690" y="424" font-size="64" font-weight="700">≈ 51 %</text>
    <text x="690" y="464" font-size="30" fill="#4F5A66">acheteurs détectés</text>
    <rect x="690" y="478" width="380" height="20" rx="10" fill="#E8E3D8"/>
    <rect x="690" y="478" width="194" height="20" rx="10" fill="#0F766E"/>
  </g>
</svg>`;

const out = process.argv[2] ? resolve(process.argv[2]) : new URL('../public/og-v2.png', import.meta.url);
const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
await writeFile(out, png);
console.log(`image écrite (${png.length} octets)`);
