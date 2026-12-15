import { getResumePdf } from '@/lib/notion';

export const dynamic = 'force-dynamic';

const robots = { 'X-Robots-Tag': 'noindex, noarchive', 'Cache-Control': 'private, no-store' };

export async function GET() {
  try {
    const pdf = await getResumePdf();
    const filename = encodeURIComponent('석상환_프론트엔드_이력서.pdf');
    return new Response(pdf, {
      headers: {
        ...robots,
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="seoksanghwan-resume.pdf"; filename*=UTF-8''${filename}`,
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch {
    return new Response('이력서를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.', {
      status: 503,
      headers: { ...robots, 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }
}
