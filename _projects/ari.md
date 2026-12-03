---
layout: project
title: "Ari Korea"
year: 2026
period: "2026 · 확인 코드 v0.4.12"
topic: "AI 시스템"
role: "기사 처리·API·웹 화면 개발"
status: "서비스 코드·가상 데이터 시연"
stack: ["Python·FastAPI", "SentenceTransformers", "scikit-learn", "PostgreSQL·pgvector", "Next.js·TypeScript"]
summary: "기사 군집화, 주장별 출처 대조, 브리프와 후속 보도 타임라인."
description: "보도 간 공통 사실과 차이를 출처별로 확인하는 뉴스 브리핑 서비스."
order: 4
featured: false
author_profile: false
read_time: false
show_date: false
comments: false
share: false
related: false
toc: false
cover: "/assets/images/projects/ari/example-screen.jpg"
related_posts: ["data-processing-basic", "numpy-dimension"]
---

같은 사안의 기사 묶음과 주장별 출처·보도 차이를 제공하는 뉴스 브리핑 서비스. 정치적 편향 감소를 위한 사실·발언·의견 구분, 반박·미확인 항목 기록.

<nav class="case-nav" aria-label="Ari Korea 문서"><a href="#결과-화면">화면</a><a href="#처리-구조">처리 구조</a><a href="#모델과-구현">모델·구현</a><a href="#주장과-출처">주장·출처</a><a href="#결과와-확인-범위">결과</a></nav>

## 결과 화면

<p><a class="case-action" href="{{ '/assets/demos/ari/' | relative_url }}">예시 화면 열기 ↗</a></p>

<iframe class="portfolio-demo-frame" src="{{ '/assets/demos/ari/' | relative_url }}" title="Ari Korea 기사·주장·브리프·타임라인 예시" loading="lazy"></iframe>

보관 코드의 화면 개념 기반 포트폴리오용 예시. 가상의 기사·도시·시점 사용. 실시간 기사 수집·모델 추론 미실행.

<ol class="visual-steps"><li><strong>출처 선택</strong>비교 대상 기사·발표문 선택</li><li><strong>주장 확인</strong>동일 주장의 보도·반박 확인</li><li><strong>브리프 대조</strong>요약 문장과 연결 출처 대조</li><li><strong>변화 확인</strong>최초 보도·후속 확인의 시간순 검토</li></ol>

출처 선택에 따른 주장별 근거 변화 확인. 현재 선택 범위의 브리프 텍스트 저장 지원. 출처 개수와 사실일 확률의 구분.

## 처리 구조

{% include project-diagram.html name="ari-pipeline" title="수집 → 이슈 묶음 → 주장 대조 → 브리프 → 타임라인 → 표시·발행" %}

<div class="case-grid"><section class="case-panel"><h3>이슈</h3><p>같은 시점·사안의 기사 묶음. 제목·요약·출처·발행 시각 유지.</p></section><section class="case-panel"><h3>주장</h3><p>출처와 연결한 개별 문장. 지지 보도·반박 보도의 개별 저장.</p></section><section class="case-panel"><h3>브리프</h3><p>핵심 내용·배경·추가 확인 항목의 요약. 원문 대조 경로 제공.</p></section><section class="case-panel"><h3>스토리</h3><p>동일 사안의 후속 보도 연결 기록. 이슈 간 시간 흐름 유지.</p></section></div>

## 모델과 구현

<div class="manual-table manual-table--wide" markdown="1" tabindex="0" role="region" aria-label="Ari 모델과 구현">

| 단계 | 방법 | 입력 → 출력 | 선택 이유·주의점 |
| --- | --- | --- | --- |
| 수집 | RSS·뉴스 API | 기사 → 제목·요약·출처·시각 | 기사 원문과 수집 메타데이터 구분 |
| 임베딩 | ko-SBERT · 768차원 | 제목+요약 → 정규화 벡터 | 표현이 다른 유사 기사 비교. 사실 여부를 판단하는 모델은 아님. |
| 군집 | 계층적 군집화 · 코사인 거리 · 평균 연결 | 같은 분야의 벡터 → 이슈 후보 | 다른 분야의 과병합을 줄이고 시간 범위를 제한 |
| 주장 추출 | LLM 구조화 출력 | 기사 제목·출처 → 주장·유형·출처 관계 | 출력 형식을 제한. 출처의 실제 내용과 별도 대조 필요. |
| 브리프 | LLM 합성·문장 규칙 | 기사·주장 → 요약·배경·확인 항목 | 원문 중복과 민감성 점검. 표현의 중립성은 별도 검토. |
| 후속 연결 | 임베딩 중심점·핵심어 비교 | 새 이슈+기존 스토리 → 이벤트 | 비슷한 단어를 쓰는 다른 사건의 오연결 주의 |

</div>

설정 기반 LLM 교체. 호출 불가·오류 시 규칙 기반 추출·합성으로 대체. 대체 결과에도 동일한 품질 점검 적용. 대체 경로의 결과 품질 별도 검증 필요.

### 단계 사이에 남기는 데이터

<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="단계별 데이터">

| 객체 | 보관 내용 | 다음 단계의 용도 |
| --- | --- | --- |
| 기사 | 출처 ID·원문 링크·제목·요약·발행 시각 | 군집 근거와 원문 추적 |
| 이슈 | 기사 연결·분야·임베딩 | 같은 사안의 비교 범위 |
| 주장 | 문장·유형·지지 출처·반박 출처 | 사실·발언·의견과 보도 차이 표시 |
| 브리프 | 요약·배경·상태·민감성 | 검토 대상과 공개 결과 구분 |
| 스토리 이벤트 | 연결 이슈·변경 내용·시각 | 후속 보도 타임라인 |
| 발행 기록 | 대상·외부 응답·상태 | 중복 발행과 실패 추적 |

</div>

Python·FastAPI 기반 수집·처리 API. PostgreSQL·pgvector의 기사·연결 정보 저장. Next.js 화면의 이슈·주장·출처·스토리 구분 표시. 발행 모듈의 브리프·스토리 이벤트 외부 게시 형식 변환.

## 주장과 출처

<div class="case-grid"><section class="case-panel"><h3>공통 보도</h3><p>여러 출처의 동일 내용 보도. 통신 기사·발표문의 반복 인용 여부 확인.</p></section><section class="case-panel"><h3>반박·차이</h3><p>동일 수치·일정·행위의 상충 보도. 차이와 출처의 병기.</p></section><section class="case-panel"><h3>발언·의견</h3><p>발언자 기록. 발언 발생 사실과 발언 내용의 참·거짓 구분.</p></section><section class="case-panel"><h3>미확인</h3><p>근거 부족·원문 추가 확인 대상. 확정 요약에서 분리.</p></section></div>

서비스 코드의 출처 성향 분류·보도 분포 표시 구현. 분포의 의미: 수집 보도의 구성. 기사 정확도·정치적 중립성 점수와 구분. 예시 화면의 실제 언론사 성향 판정 미실행.

### 오류와 처리

<div class="manual-table manual-table--wide" markdown="1" tabindex="0" role="region" aria-label="오류 처리와 품질 한계">

| 상황 | 구현된 처리 | 남는 확인 |
| --- | --- | --- |
| LLM 호출 실패 | 규칙 기반 경로로 대체 | 요약 품질 저하·주장 누락 |
| 의견성 기사 | 군집·주장 단계에서 분리하는 필터 | 인용문·사설·보도의 경계 |
| 상반된 보도 | 반박 출처 연결·판정 상한 적용 | 정정 보도와 최신 정보 우선 확인 |
| 원문 표현 반복 | 중복 점검 | 인용의 맥락·출처 표시 |
| 민감한 사안 | 민감성 표시·발행 조건 점검 | 자동 분류 누락·과잉 분류 |
| 후속 보도 재처리 | 이슈별 이벤트 중복 방지 | 다른 사건이 같은 스토리에 섞이는 오류 |

</div>

현재 합성 경로의 자동 검토 상태 게시 동작 확인. 모든 기사의 사람 편집 검토 완료 여부 미확인. 실제 운영 품질 확인에 필요한 원문 대조·정정 대응 기록.

## 결과와 확인 범위

<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="Ari 결과 확인 범위">

| 구분 | 확인한 내용 | 근거 |
| --- | --- | --- |
| 구현 자료 | 수집·군집·주장·브리프·스토리·발행 모듈 | v0.4.12 코드 |
| 화면 자료 | 이슈·출처·주장 분류·타임라인 구성 | 프런트엔드 코드 |
| 새 산출물 | 기사 비교 화면·처리 도표·브리프 저장 | 이 문서의 가상 데이터 예시 |
| 실제 기사 품질 | 정량 결과 미기재 | 최신 원문 대조 평가 기록 미확인 |
| 정치적 중립성 | 달성 여부 미판정 | 독립된 평가 자료 필요 |
| 운영 실적 | 이용자·게시 건수 미기재 | 확정 가능한 운영 기록 미확인 |

</div>

자료 기준: 2026년 9월 보관 코드 v0.4.12. 수집·임베딩·군집·주장 추출·브리프 합성·스토리 연결·발행 모듈과 프런트엔드 구성 대조. 예시 화면·도표 추가: 2026년 12월. 내부 프롬프트·판정 가중치·수집 상세 설정·운영 정보 비공개.
