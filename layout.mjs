import { pathToFileURL } from 'node:url';

const heads = new Map([[2, { min: 30, max: 58, image: 48 }], [4, { min: 50, max: 118, image: 108 }]]);

export function checkLayout(head, stockMm, imageMm) {
  const limits = heads.get(head);
  if (!limits || ![stockMm, imageMm].every(value => Number.isFinite(value) && value > 0)) {
    return { accepted: false, reason: 'Use head 2 or 4 and positive finite millimetres.' };
  }
  const imageDots = Math.ceil(imageMm * 8);
  const maxDots = Math.floor(Math.min(stockMm, limits.image) * 8);
  const accepted = stockMm >= limits.min && stockMm <= limits.max && imageDots <= maxDots;
  return { accepted, stockMm, imageDots, maxDots, head };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  if (args.length !== 3) {
    console.error('Usage: node layout.mjs HEAD_INCH STOCK_MM IMAGE_MM');
    process.exitCode = 2;
  } else {
    const result = checkLayout(...args.map(Number));
    console.log(JSON.stringify(result));
    process.exitCode = result.accepted ? 0 : 2;
  }
}
