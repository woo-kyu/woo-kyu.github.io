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

같은 사안의 기사를 묶고, 주장별 출처와 보도 차이를 보여주는 뉴스 브리핑 서비스. 정치적 편향을 줄이기 위해 사실·발언·의견을 구분하고 반박과 미확인 항목을 남긴다.

<nav class="case-nav" aria-label="Ari Korea 문서"><a href="#결과-화면">화면</a><a href="#처리-구조">처리 구조</a><a href="#모델과-구현">모델·구현</a><a href="#주장과-출처">주장·출처</a><a href="#결과와-확인-범위">결과</a></nav>

## 결과 화면

<p><a class="case-action" href="{{ '/assets/demos/ari/' | relative_url }}">예시 화면 열기 ↗</a></p>

<iframe class="portfolio-demo-frame" src="{{ '/assets/demos/ari/' | relative_url }}" title="Ari Korea 기사·주장·브리프·타임라인 예시" loading="lazy"></iframe>

실제 코드의 화면 개념을 바탕으로 새로 만든 포트폴리오용 예시다. 기사·도시·시점은 모두 가상이다. 실시간 기사 수집이나 모델 추론을 실행하지 않는다.

<ol class="visual-steps"><li><strong>출처 선택</strong>비교할 기사와 발표문을 고른다.</li><li><strong>주장 확인</strong>같은 주장에 대한 보도와 반박을 확인한다.</li><li><strong>브리프 대조</strong>요약 문장 옆의 출처로 돌아간다.</li><li><strong>변화 확인</strong>처음 보도와 후속 확인을 시간순으로 읽는다.</li></ol>

출처를 끄면 주장에 남은 근거가 달라진다. 예시 화면은 이 관계를 직접 확인하고, 현재 선택의 브리프를 텍스트로 저장할 수 있다. 출처 개수를 사실일 확률로 표시하지 않는다.

## 처리 구조

{% include project-diagram.html name="ari-pipeline" title="수집 → 이슈 묶음 → 주장 대조 → 브리프 → 타임라인 → 표시·발행" %}

<div class="case-grid"><section class="case-panel"><h3>이슈</h3><p>같은 시점에 같은 사안을 다루는 기사 묶음. 제목·요약·출처·발행 시각을 유지한다.</p></section><section class="case-panel"><h3>주장</h3><p>출처와 연결한 개별 문장. 지지 보도와 반박 보도를 각각 저장한다.</p></section><section class="case-panel"><h3>브리프</h3><p>핵심 내용, 배경, 추가 확인 항목을 정리한 결과. 원문 대조가 가능해야 한다.</p></section><section class="case-panel"><h3>스토리</h3><p>같은 사안의 후속 보도를 연결한 기록. 이슈가 바뀌어도 시간 흐름을 유지한다.</p></section></div>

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

LLM은 설정으로 교체한다. 호출 불가나 오류에는 규칙 기반 추출·합성으로 대체한다. 대체 결과도 같은 품질 점검을 거친다. 대체 경로의 존재가 결과 품질을 보장하지는 않는다.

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

Python·FastAPI가 수집과 처리 API를 담당한다. PostgreSQL·pgvector에 기사와 연결 정보를 저장한다. Next.js 화면은 이슈·주장·출처·스토리를 나누어 표시한다. 발행 모듈은 브리프와 스토리 이벤트를 외부 게시 형식으로 변환한다.

## 주장과 출처

<div class="case-grid"><section class="case-panel"><h3>공통 보도</h3><p>여러 출처가 같은 내용을 전한다. 같은 통신 기사나 발표문을 반복 인용했는지 확인한다.</p></section><section class="case-panel"><h3>반박·차이</h3><p>같은 수치·일정·행위에 다른 보도가 있다. 차이를 숨기지 않고 출처를 함께 표시한다.</p></section><section class="case-panel"><h3>발언·의견</h3><p>누가 말했는지 남긴다. 발언이 있었다는 사실과 발언 내용의 참·거짓을 구분한다.</p></section><section class="case-panel"><h3>미확인</h3><p>근거가 부족하거나 원문을 더 확인해야 한다. 단정하는 요약 문장에 섞지 않는다.</p></section></div>

서비스 코드에는 출처 성향 분류와 보도 분포 표시가 있다. 분포는 수집한 보도의 구성이다. 기사 정확도나 정치적 중립성 점수로 해석하지 않는다. 예시 화면은 실제 언론사의 성향을 판정하지 않는다.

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

현재 합성 경로에는 자동 검토 상태로 게시하는 동작이 있다. 모든 기사에 사람의 편집 검토가 완료된 서비스로 소개하지 않는다. 실제 운영 품질은 원문 대조와 정정 대응 기록으로 확인해야 한다.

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

자료 기준: 2026년 9월 보관 코드 v0.4.12. 수집·임베딩·군집·주장 추출·브리프 합성·스토리 연결·발행 모듈과 프런트엔드 구성을 대조했다. 예시 화면과 도표는 2026년 12월에 추가했다. 내부 프롬프트, 판정 가중치, 수집 상세 설정과 운영 정보는 공개하지 않는다.
