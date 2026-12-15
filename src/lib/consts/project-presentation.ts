const cards = [
  {
    match: /(?:marvelous designer|마블러스 디자이너).*(?:전면|리뉴얼)/i,
    summary: 'Next.js 16 리뉴얼과 화면별 중복 로직의 공용 모듈 통합.',
    metric: '신규 월 구독 +39%',
    note: '공개 사이트 메인 또는 결제 화면',
  },
  {
    match: /(?:글로벌.*(?:구독|결제)|구독.*(?:파이프라인|결제 시스템))/i,
    summary: '글로벌 구독 결제 연동과 일시정지·연간 전환·카드 갱신 흐름 설계.',
    metric: '구독 취소율 35% → 22%',
    note: '구독 관리 흐름',
  },
  {
    match: /(?:트라이얼|cta|trial).*a\s*\/\s*b|a\s*\/\s*b.*(?:트라이얼|cta|trial)/i,
    summary: '트라이얼 전환율 12% → 18%. 신규 유료 고객 552명, 매출 $128K 증가.',
    metric: '유료 전환율 3.8% → 6.5%',
    note: 'CTA 실험 비교 그래픽',
  },
  {
    match: /보안.*(?:감사|대응|취약점)/i,
    summary: '인증·세션·로그 코드 감사에서 발견한 문제 개선.',
    metric: '보안 취약점 7건 개선',
    note: '인증 흐름 개념도',
  },
  {
    match: /(?:clover|인보이스|invoice).*(?:인보이스|이관|invoice)/i,
    summary: '기존 어드민 운영 기능을 개발하고, 회원·라이선스·조직·인보이스·매출 통계를 새 어드민 CLOVER로 이관.',
    metric: '레거시 어드민 5개 영역 이관',
    note: '레거시 어드민 → CLOVER',
  },
  {
    match: /lambda@edge.*(?:이미지|image)|(?:이미지|image).*lambda@edge|이미지.*리사이징/i,
    summary: '요청 시 이미지 리사이징을 처리하고 CDN으로 전달.',
    metric: '페이지 로딩 40% 개선',
    note: '이미지 전달 흐름도',
  },
] as const;

export function projectPresentation(title: string) {
  const normalized = title.replace(/·/g, ' ').replace(/\s+/g, ' ');
  const index = cards.findIndex(({ match }) => match.test(normalized));
  return index === -1 ? undefined : { ...cards[index], order: index };
}
