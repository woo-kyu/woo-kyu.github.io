---
layout: "project"
title: "Anexton One"
year: 2026
topic: "AI 시스템"
role: "1인 개발 · 제품 설계·백엔드·웹·배포·운영"
status: "개발·파일럿 운영 · 화면은 UI 시안"
stack: ["Python", "FastAPI", "React·TypeScript", "PostgreSQL·Valkey", "RAG"]
summary: "사내 파일 검색, 근거 확인, 문서 작성과 반복 작업 관리."
description: "문서 검색, 근거 기반 응답, 문서 작성과 작업 실행을 위한 AI 시스템."
order: 1
featured: true
author_profile: false
read_time: false
show_date: false
comments: false
share: false
related: false
toc: false
toc_label: "목차"
related_posts: ["data-processing-basic", "numpy-dimension", "vdi-logical-theory-kr"]
period: "2025.06–현재"
cover: "/assets/images/projects/anexton/one-agents.webp"
---

사내 파일을 찾고, 문서에 질문하고, 정해진 양식으로 작업을 요청하는 AI 업무 플랫폼.

<nav class="case-nav" aria-label="One 문서"><a href="#개발-사례">개발 사례</a><a href="#제품-화면">화면</a><a href="#개발-범위">구현 범위</a><a href="#평가-기록">평가</a><a href="#usage-details">사용 흐름</a></nav>

## 개발 사례

{% include casework.html name="one" %}

<p class="career-source">자료: 2026.10 경력기술서·정정 근거표, 2026.12 이력서. 내부 프롬프트·모델 설정·판정 규칙은 공개하지 않는다.</p>

## 제품 화면

{% include portfolio-gallery.html name="one" title="Anexton One 제품 화면" %}

화면은 제품 구성을 설명하기 위한 UI 시안이다. 파일·인물·수치는 예시 데이터다. 아래 평가 기록과 화면 자료의 제작 시점은 다르다.

<div class="case-grid">
  <section class="case-panel"><h3>파일</h3><p>업무 자료를 찾아 작업에 연결한다. 사용자의 파일 접근 범위를 유지한다.</p></section>
  <section class="case-panel"><h3>문서 질의</h3><p>자료에 질문한다. 답변과 근거 문서를 함께 확인한다.</p></section>
  <section class="case-panel"><h3>AI 직원</h3><p>반복할 작업과 입력 자료를 지정한다. 진행 상태와 결과를 확인한다.</p></section>
  <section class="case-panel"><h3>작업 공간</h3><p>파일·질문·일정을 한 화면에서 다룬다. PC 프로그램 작업은 Luvo 문서에서 설명한다.</p></section>
</div>

<details class="case-details" id="usage-details" markdown="1">
<summary>사용 흐름과 화면별 설명</summary>

## 사용 과정

{% include project-diagram.html name="anexton-one" title="자료 선택부터 결과 검토까지" %}

<ol class="visual-steps">
  <li><strong>자료 선택</strong>질문이나 작성에 사용할 파일을 고른다.</li>
  <li><strong>요청 작성</strong>목표, 기간, 항목, 결과 형식을 정한다.</li>
  <li><strong>결과 확인</strong>답변 또는 작성한 파일을 확인한다.</li>
  <li><strong>원문 대조</strong>중요한 값과 빠진 항목을 입력 자료와 비교한다.</li>
</ol>

### 요청할 때 정할 것

<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="작업 요청 항목">

| 항목 | 예 | 확인 이유 |
| --- | --- | --- |
| 자료 | 이번 달 실적 엑셀과 보고서 양식 | 다른 기간의 자료 사용 방지 |
| 목표 | 월간 보고서의 실적 표 작성 | 산출물의 형태 지정 |
| 범위 | 지정한 월·항목만 작성 | 요청하지 않은 변경 방지 |
| 누락 처리 | 값이 없으면 확인 필요로 표시 | 빈 값을 추측해 채우지 않도록 구분 |
| 결과 | 검토할 작업본 | 원본과 작성본 구분 |

</div>

## 업무 예시

다음은 화면의 기능을 이해하기 위한 작업 구성 예다. 고객 자료나 실제 업무 성과를 인용한 사례가 아니다.

### 01 · 문서를 읽고 근거 확인

{% include portfolio-figure.html image="/assets/images/projects/anexton/one-answer.webp" title="답변과 근거 문서를 함께 확인하는 화면 구성." kind="UI 시안 · 예시 데이터" %}

<div class="case-grid">
  <section class="case-panel"><h3>입력</h3><p>업무 파일과 질문. 대상 기간이나 문서를 함께 지정한다.</p></section>
  <section class="case-panel"><h3>결과</h3><p>질문에 대한 답과 확인할 원문. 자료가 부족한 부분은 별도로 확인한다.</p></section>
</div>

<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="문서 질의 결과 확인">

| 확인 지점 | 읽는 방법 |
| --- | --- |
| 대상 문서 | 질문에 지정한 파일·기간인지 확인 |
| 원문 위치 | 답변이 가리키는 문단·표 확인 |
| 수치와 단위 | 합계, 날짜, 단위, 대상 항목 대조 |
| 답변 범위 | 일부 자료를 전체 자료로 표현하지 않았는지 확인 |
| 확인 불가 | 원문에 없는 내용을 단정하지 않았는지 확인 |

</div>

### 02 · 입력 자료로 문서 작성

{% include portfolio-figure.html image="/assets/images/projects/anexton/one-agent-task.webp" title="입력 자료, 작업 순서, 결과 미리보기를 배치한 화면." kind="UI 시안 · 예시 데이터" %}

예: 여러 견적서의 품목·수량·금액을 비교표로 정리한다. 사용자에게 필요한 것은 파일 생성 여부뿐 아니라 비교 기준과 값의 일치다.

<ol class="visual-steps">
  <li><strong>비교 기준</strong>같은 품목·수량·세금 기준을 사용할지 정한다.</li>
  <li><strong>결과 양식</strong>업체·항목·단위·합계가 들어갈 표를 정한다.</li>
  <li><strong>미리보기</strong>작성 범위와 빠진 자료를 확인한다.</li>
  <li><strong>작업본 검토</strong>원본 견적과 표의 값을 대조한다.</li>
</ol>

파일이 만들어졌어도 필요한 칸이 비었거나 값이 다르면 완료로 보지 않는다. 확인하지 못한 항목은 검토 대상으로 남긴다.

### 03 · 반복 작업 관리

{% include portfolio-figure.html image="/assets/images/projects/anexton/one-agents.webp" title="작업 목록에서 요청·연결 자료·실행 상태를 구분한 구성." kind="UI 시안 · 예시 데이터" %}

반복 작업은 이름만 저장해서는 재사용하기 어렵다. 입력 자료, 대상 기간, 결과 형식, 검토 기준이 함께 있어야 한다.

<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="반복 작업 관리">

| 관리 항목 | 사용자가 확인할 내용 |
| --- | --- |
| 작업 정의 | 무엇을 언제 작성하는가 |
| 연결 자료 | 이번 실행에 쓰는 자료가 맞는가 |
| 진행 상태 | 대기·진행·검토 필요 상태를 구분할 수 있는가 |
| 결과 | 어느 파일이 이번 실행의 작업본인가 |
| 다음 실행 | 기간과 자료를 바꿔야 하는가 |

</div>

</details>

## 개발 범위

<div class="case-facts">
  <div><strong>기간</strong><span>2025.06–현재</span></div>
  <div><strong>담당</strong><span>제품 설계, 화면, AI 백엔드, 평가, 배포·운영</span></div>
  <div><strong>기술</strong><span>Python, FastAPI, React·TypeScript, PostgreSQL, 검색·문서 처리</span></div>
</div>

<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="구성별 담당 작업">

| 구성 | 기술 | 담당 작업 |
| --- | --- | --- |
| 웹 | React·TypeScript | 자료 연결, 문서 질의와 작업 상태 화면 |
| 백엔드 | FastAPI·WebSocket | 문서 처리, 작업 요청과 상태·명령 처리 |
| 저장 | PostgreSQL·Valkey | 업무 정보와 작업 상태 관리 |
| 검색·문서 작업 | 권한 반영 검색·문서 처리 | 허용된 근거 연결, 입력 전달과 결과 검증 |
| 설치·운영 | Linux·원격 업데이트 | 신규 설치, 업데이트와 장애 수정 |

</div>

세부 판단 규칙, 내부 통신, 데이터 구조, 모델 설정, 구현 코드는 공개하지 않는다.

## 평가 기록

자료 확인일: **2026-12-02**. 시험 날짜와 범위를 개별 표시했다. 채팅 품질 평가와 소프트웨어 검사는 서로 다른 지표다.

### 일반 질의 · 2026-11-16

{% include portfolio-figure.html image="/assets/images/projects/anexton/one-chat-evaluation.svg" title="일반 질의 80문항 자동 채점. 통과 67, 미통과 13." kind="2026-11-16 · 시험 환경" chart=true %}

<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="채팅 평가 범위">

| 구분 | 기록 |
| --- | --- |
| 표본 | 일반 질의 80문항. 기업 문서 20문항 제외. |
| 기준 | 해당 회차의 공식 정답표와 자동 판정 기준 |
| 결과 | 67/80 통과. 95% Wilson 구간 74.2–90.3%. |
| 확인 항목 | 정답, 근거·인용, 표현 형식. 문항 종류별 적용 기준은 다름. |
| 해석 | 시험 환경의 고정 문항 평가. 전체 제품의 업무 성공률과 구분. |

</div>

웹 자료 질의는 10/15로 다른 묶음보다 낮았다. 총점만 보면 자료 접근과 인용에서 남은 문제를 놓칠 수 있다. 범주별 결과를 함께 확인했다.

### 소프트웨어 검사 · 2026-12-01

<div class="manual-table manual-table--wide" markdown="1" tabindex="0" role="region" aria-label="최근 소프트웨어 검사">

| 범위 | 통과 | 미통과 | 해석 |
| --- | --- | --- | --- |
| 넓은 범위의 검사 묶음 | 73/75 | 2개 묶음 | 검사 묶음 수. 개별 시험 수가 아님. |
| 이후 변경 범위의 검사 묶음 | 37/37 | 0개 묶음 | 검사 범위가 다름. 앞의 전체 범위가 모두 해결됐다는 뜻은 아님. |

</div>

이 수치를 채팅 정답률이나 실제 업무 완료율로 바꾸어 표기하지 않는다. 이번 포트폴리오 작업에서는 모델 호출이나 제품 시험을 새로 실행하지 않았다.

## Luvo와 함께 보는 방법

One 문서는 사내 자료를 찾고 작업을 요청하는 흐름을 설명한다. PC의 프로그램에서 문서를 작성하고 결과를 확인하는 과정은 Luvo 문서에 정리했다.

[Anexton Luvo — 작업 시연과 결과 확인]({{ '/projects/anexton-luvo/' | relative_url }})

## 자료 기준

<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="자료 기준">

| 자료 | 반영 내용 |
| --- | --- |
| 제품 IR·데모 화면 | 기능 구성과 UI 시안 |
| 기술 경력·개발 기록 | 담당 범위와 개발 과제 |
| 2026-11-16 채점 기록 | 일반 질의의 범주별 결과 |
| 2026-12-01 검사 기록 | 최근 코드·화면 검사 상태 |

</div>

원본 로그, 시험 문항, 고객 자료와 내부 설계 문서는 공개 자료에 포함하지 않았다.
