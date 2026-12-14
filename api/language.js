const spanish = new Set('AR BO CL CO CR CU DO EC ES GQ GT HN MX NI PA PE PR PY SV UY VE'.split(' '));

export default function language(req, res) {
  const country = req.headers['x-vercel-ip-country'];
  const known = /^[A-Z]{2}$/.test(country) && country !== 'XX';
  res.setHeader('Cache-Control', 'private, no-store');
  res.json({ language: known ? (spanish.has(country) ? 'es' : 'en') : null });
}
