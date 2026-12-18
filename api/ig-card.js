export default async function handler(req, res) {
  const title = String(req.query.title || 'Comercio Exterior y Logística').slice(0, 140);
  const site = String(req.query.site || 'https://federico-pacheco-aduana-comex.vercel.app/').slice(0, 60);
  const bgUrl = String(req.query.bg || 'https://raw.githubusercontent.com/fpachecocomex/img-comex/27be8bbe5185ed79bfeb253d8b11eb8f44fb54ac/portada-comex.jpg');

  const safeTitle = title
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  const svg = `
  <svg width="1080" height="1350" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0b0f14" stop-opacity="0.25"/>
        <stop offset="55%" stop-color="#0b0f14" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="#0b0f14" stop-opacity="0.92"/>
      </linearGradient>
    </defs>
    <image href="${bgUrl}" x="0" y="0" width="1080" height="1350" preserveAspectRatio="xMidYMid slice"/>
    <rect x="0" y="0" width="1080" height="1350" fill="url(#grad)"/>
    <rect x="64" y="64" width="170" height="46" fill="#ffffff"/>
    <text x="84" y="95" font-family="Arial, sans-serif" font-size="22" font-weight="700" fill="#0b0f14">COMEX</text>
    <foreignObject x="64" y="860" width="952" height="310">
      <div xmlns="http://www.w3.org/1999/xhtml" style="color:#ffffff;font-family:Arial,sans-serif;font-size:54px;font-weight:700;line-height:1.15;">
        ${safeTitle}
      </div>
    </foreignObject>
    <line x1="64" y1="1215" x2="1016" y2="1215" stroke="#ffffff" stroke-opacity="0.35" stroke-width="2"/>
    <text x="64" y="1272" font-family="Arial, sans-serif" font-size="28" fill="#e5e7eb">Federico Pacheco</text>
    <text x="1016" y="1272" text-anchor="end" font-family="Arial, sans-serif" font-size="28" fill="#e5e7eb">${site}</text>
  </svg>`;

  res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.status(200).send(svg.trim());
}
