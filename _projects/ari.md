---
layout: "project"
title: "Ari 뉴스 처리 파이프라인"
year: 2026
topic: "AI 시스템"
stack: ["Python", "FastAPI", "TypeScript", "React"]
summary: "기사 수집, 유사 기사 묶음, 주장 추출과 게시를 나눈 뉴스 처리 시스템."
description: "기사 수집, 유사 기사 묶음, 주장 추출과 게시를 나눈 뉴스 처리 시스템."
order: 10
featured: false
author_profile: false
read_time: false
show_date: false
comments: false
share: false
related: false
toc: true
toc_label: "목차"
related_posts: ["clustering", "data-processing-basic"]
---


## 개요


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 항목 | 내용 |
| --- | --- |
| 연도 | 2026년 |
| 목적 | 기사 수집·묶음·정보 추출·게시 |
| 기술 | Python, FastAPI, TypeScript, React |
| 구조 | 수집·분석·작성·게시 모듈 분리 |

</div>

## 처리 구성


<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 순서 | 모듈 | 처리 |
| --- | --- | --- |
| 1 | 수집기·소스 등록부 | RSS·API 기사 수집 |
| 2 | 임베딩·군집 | 유사 기사 묶음 |
| 3 | 주장·사실 추출 | 기사 내 정보 분리 |
| 4 | 분류·중립성 검사 | 작성 입력 점검 |
| 5 | 게시 모듈 | 텍스트·미디어·게시 처리 |
| 6 | API·웹 | 기사·이슈·통계 조회 |

</div>

## 검증 항목


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 항목 | 기준 |
| --- | --- |
| 중복 기사 | 반복 보도와 새 정보 구분 |
| 출처 | 원문·주장·시각 연결 |
| 사실 | 기사 유사도와 사실 검증 구분 |
| 정정 | 기존 타임라인 갱신 |
| 파이프라인 | 수집과 게시 경로 격리 |
| 보관 검사 | 수집·군집·주장 병합·격리·게시 클라이언트 |
| 자료 | 2026년 Ari 모듈·단위·통합 검사 코드 |

</div>
