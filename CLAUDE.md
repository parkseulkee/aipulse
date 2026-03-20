# AI Pulse

AI 트렌드의 흥망성쇠를 시각화하고, 심층 아티클과 도구 비교로 맥락을 제공하는 오픈소스 웹 서비스.

## 프로젝트 구조

```
aipulse/
├── web/                      # Next.js 프론트엔드
│   ├── src/
│   │   ├── app/              # App Router
│   │   ├── components/       # UI 컴포넌트
│   │   └── lib/              # 유틸리티
│   └── public/
│       └── data/             # 정적 JSON (파이프라인 산출물)
├── pipeline/                 # 데이터 파이프라인 (Claude Code 기반)
│   └── skills/               # 수집·분류·브리핑·비교 스킬
├── vault/                    # Obsidian Vault (초안 편집용)
│   ├── drafts/               # 파이프라인이 생성한 초안 (마크다운)
│   ├── published/            # 리뷰 완료 발행 확정본
│   └── keywords.yaml         # 키워드 목록 (자동생성 + 수동편집)
├── data/                     # 파이프라인 중간 산출물
│   ├── raw/                  # 크롤링 원본
│   ├── classified/           # 클러스터링 결과
│   └── briefings/            # 생성된 브리핑
├── schemas/                  # JSON 스키마 정의
└── .claude/
    └── skills/               # Claude Code 스킬
```

## 기술 스택

- **프론트엔드**: Next.js + D3.js + react-markdown + @tailwindcss/typography
- **데이터**: 정적 JSON (Claude Code에서 생성)
- **배포**: Vercel
- **파이프라인**: Claude Code (skill + hook + Agent)
- **편집**: Obsidian Vault

## 아키텍처

- 웹은 정적 사이트에 가까움 (런타임 LLM 연동 없음)
- 분류·브리핑은 Claude Code 로컬에서 주간 실행
- 파이프라인 흐름: 수집 → 분류 → 초안 생성 → 사용자 리뷰 → 정적 JSON 빌드

## 주요 기능 (MVP)

1. **수집** — 긱뉴스 AI 관련 아티클 크롤링
2. **맥락 분류** — LLM 자동 클러스터링 + 수동 편집 가능
3. **브리핑 생성** — 주제별 심층 아티클 (마크다운, Medium 스타일)
4. **도구 비교** — 키워드별 관련 오픈소스/도구 장단점 비교표
5. **타임라인 맵** — 시간축 시각화 (등장/성장/표준화/쇠퇴) + 클릭 시 아티클 패널

## 발행 워크플로우

```
1. /collect    → 긱뉴스에서 최신 AI 기사 수집
2. /classify   → 자동 클러스터링 → vault/keywords.yaml 업데이트
3. [사용자]     → keywords.yaml 확인/편집
4. /briefing   → vault/drafts/에 마크다운 초안 생성
5. [사용자]     → Obsidian에서 초안 리뷰
6. [Claude Code] → 피드백 반영 반복
7. [사용자]     → published/로 이동
8. /build      → published → 정적 JSON → web/public/data/
```

## 컨벤션

- 언어: TypeScript (strict mode)
- 패키지 매니저: pnpm
- 커밋 메시지: 한국어, conventional commits 스타일
- 브랜치: main → feature/*, fix/*

## MVP에서 제외

- X, Reddit 등 추가 소스
- 사용자 개인화
- 실시간 분석
