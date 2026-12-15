'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Modal } from '@/components/common/Modal';

const cases = [
  {
    title: 'Marvelous Designer 웹사이트 전면 리뉴얼',
    role: '클라이언트 개발 주도 · 프론트엔드 2인 팀',
    summary: '반복되던 결제·라이선스·폼 로직을 공용 모듈로 통합',
    metric: '+39%',
    metricLabel: '신규 월 구독',
    note: '2026년 8~11월 · 전년 동기 대비',
    period: '2026.04 – 2026.10',
    problem: '화면마다 로직이 복사돼 있어 한 곳을 고쳐도 다른 화면에서 수정이 누락됐습니다.',
    solution: '동료와 FSD 기반 모노레포를 설계했습니다. 쿠폰 등록·라이선스 동기화·폼 검증은 공용 모듈에 모으고, API 응답은 Zod로 검증했습니다.',
    extra: '',
  },
  {
    title: '글로벌 결제·구독 파이프라인',
    role: '결제·구독 화면 프론트엔드 담당',
    summary: '일시정지·연간 전환·카드 갱신을 구독 관리에서 직접 처리하도록 설계',
    metric: '35% → 22%',
    metricLabel: '구독 취소율',
    note: 'CX팀 집계',
    period: '2020.04 – 2025.09',
    problem: '구독을 잠깐 멈추거나 연간 결제로 바꾸려는 사용자도 마땅한 선택지가 없어 취소하곤 했습니다.',
    solution: '구독 일시정지·재개, 월간에서 연간 선결제로 전환, 카드 갱신 흐름을 설계했습니다. 결제 화면에는 Stripe·PayPal·Alipay 연동과 3DS 인증을 반영했습니다.',
    extra: '트라이얼 CTA A/B 테스트: 유료 전환율 3.8% → 6.5%, 매출 $128K 증가 (CX팀 집계)',
  },
] as const;

export function FeaturedCases() {
  const [selected, setSelected] = useState<(typeof cases)[number] | null>(null);
  return (
    <>
      <div className="section-heading">
        <h2>대표 사례</h2>
        <Link className="small-button" href="/career">전체 경력 보기 ↗</Link>
      </div>
      <div className="case-grid">
        {cases.map((item) => (
          <article className="case-card" key={item.title}>
            <h3>{item.title}</h3>
            <p className="case-period">{item.period}</p>
            <p className="case-role"><span className="case-role-label">MY ROLE</span>{item.role}</p>
            <p className="case-summary">{item.summary}</p>
            <div className="case-stat">
              <strong>{item.metric}</strong>
              <div>{item.metricLabel}<small>{item.note}</small></div>
            </div>
            <button type="button" className="small-button is-selected" aria-label={`${item.title} 사례 보기`} onClick={() => setSelected(item)}>사례 보기</button>
          </article>
        ))}
      </div>
      {selected && (
        <Modal onClose={() => setSelected(null)} labelId="case-title" className="case-dialog editorial-drawer">
          <div className="section-heading">
            <p className="case-summary">대표 사례 · {selected.period}</p>
            <button type="button" className="small-button" onClick={() => setSelected(null)}>닫기</button>
          </div>
          <h2 id="case-title">{selected.title}</h2>
          <p className="case-role">{selected.role}</p>
          <div className="case-detail">
            <h3>문제</h3><p>{selected.problem}</p>
            <h3>내가 한 판단과 구현</h3><p>{selected.solution}</p>
          </div>
          <div className="case-result"><strong>{selected.metricLabel} {selected.metric}</strong><small>{selected.note}</small></div>
          {selected.extra && <p className="case-summary">{selected.extra}</p>}
        </Modal>
      )}
    </>
  );
}
