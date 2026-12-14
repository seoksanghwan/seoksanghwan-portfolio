import { getCoverImageUrl } from '@/lib/notion';
import { NextRequest, NextResponse } from 'next/server';

// Notion이 반환하는 커버 이미지의 서명 URL은 약 1시간 후 만료된다.
// /projects는 SSR이며, 열린 페이지에서도 커버 서명이 만료될 수 있으므로
// 이미지는 서버에서 최신 URL을 조회해 프록시한다. 응답 캐시는 서명보다 짧게 둔다.
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const pageId = searchParams.get('pageId');
  if (!pageId) {
    return NextResponse.json({ error: 'pageId가 필요합니다.' }, { status: 400 });
  }

  const coverUrl = await getCoverImageUrl(pageId);
  if (!coverUrl) {
    return NextResponse.json({ error: '커버 이미지를 찾을 수 없습니다.' }, { status: 404 });
  }

  const imageRes = await fetch(coverUrl);
  if (!imageRes.ok || !imageRes.body) {
    return NextResponse.json({ error: '이미지를 가져오지 못했습니다.' }, { status: 502 });
  }

  return new NextResponse(imageRes.body, {
    headers: {
      'Content-Type': imageRes.headers.get('content-type') || 'image/jpeg',
      'Cache-Control': 'public, max-age=1800, s-maxage=1800, stale-while-revalidate=86400',
    },
  });
}
