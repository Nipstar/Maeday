import { guides } from '@/content/guides';
import { ogContentType, ogSize, renderOg } from '@/lib/og';

const guide = guides.find((g) => g.slug === 'emergency-repair-timelines-by-state')!;

export const dynamic = 'force-static';
export const alt = guide.h1;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({ eyebrow: 'Guide', headline: guide.h1 });
}
