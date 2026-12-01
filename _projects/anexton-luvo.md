---
layout: "project"
title: "Anexton Luvo"
year: 2026
period: "2026.10–현재"
topic: "AI 시스템"
stack: ["C#", ".NET", "WPF", "WinForms", "Windows UI Automation"]
summary: "PC의 프로그램에서 문서를 작성하고 결과를 확인하는 데스크톱 앱."
description: "별도 Windows 작업 세션에서 앱을 조작하는 데스크톱 실행기."
order: 2
featured: true
author_profile: false
read_time: false
show_date: false
comments: false
share: false
related: false
toc: false
toc_label: "목차"
related_posts: ["linux-process-management", "linux-threading", "data-processing-basic"]
cover: "/assets/images/projects/anexton/luvo-ai-work.webp"
---

PC에 설치된 프로그램으로 파일을 읽고 문서를 작성하는 데스크톱 앱. 작업 화면과 결과 파일을 사용자가 확인한다.

<nav class="case-nav" aria-label="Luvo 문서"><a href="#작업-시연">시연</a><a href="#요청부터-결과까지">작업 과정</a><a href="#결과를-확인하는-기준">결과 확인</a><a href="#개발-범위">개발 범위</a><a href="#최근-시험-기록">시험</a></nav>

## 작업 시연

<video id="luvo-workflow" width="1920" height="1080" controls preload="metadata" playsinline poster="{{ '/assets/images/projects/anexton/luvo-ai-work.webp' | relative_url }}" class="project-video" aria-label="Luvo 문서 작성 시연. 무음. 약 59초.">
  <source src="{{ '/assets/videos/luvo-workflow-demo.mp4' | relative_url }}" type="video/mp4">
  <a href="{{ '/assets/videos/luvo-workflow-demo.mp4' | relative_url }}">영상 파일</a>
</video>
<div class="video-chapters" aria-label="시연 장면"><button type="button" data-video-target="luvo-workflow" data-video-chapter="8">0:08 요청</button><button type="button" data-video-target="luvo-workflow" data-video-chapter="16">0:16 자료</button><button type="button" data-video-target="luvo-workflow" data-video-chapter="32">0:32 AI 작업</button><button type="button" data-video-target="luvo-workflow" data-video-chapter="40">0:40 결과</button><button type="button" data-video-target="luvo-workflow" data-video-chapter="48">0:48 값 대조</button></div>

<div class="case-note">2026-10 촬영 편집본. 무음, 약 59초. 실제 실행 녹화와 재현 장면을 포함한다. 구간별 실행을 편집했으므로 전체 작업 시간을 나타내지 않는다. 최근 시험 기록은 아래에 별도로 표시했다.</div>

### 시연에서 맡긴 일

엑셀의 월별 실적을 읽고 한글 보고서의 지정한 칸에 옮긴다. 작성한 작업본을 원본 엑셀과 비교한다.

<div class="case-facts">
  <div><strong>입력</strong><span>실적 엑셀, 한글 양식, 대상 월과 항목</span></div>
  <div><strong>산출물</strong><span>값을 입력한 한글 보고서 작업본</span></div>
  <div><strong>확인</strong><span>원본 값, 대상 칸, 빈 항목, 저장한 파일</span></div>
</div>

## 요청부터 결과까지

{% include project-diagram.html name="anexton-luvo" title="요청·작업 화면·결과 검토" %}

<div class="demo-frames">
{% include portfolio-figure.html image="/assets/images/projects/anexton/luvo-request.webp" title="01 · 요청. 목표와 대상 항목을 전달." kind="시연 영상 발췌" %}
{% include portfolio-figure.html image="/assets/images/projects/anexton/luvo-inputs.webp" title="02 · 자료. 엑셀과 보고서 양식을 연결." kind="시연 영상 발췌" %}
{% include portfolio-figure.html image="/assets/images/projects/anexton/luvo-user-work.webp" title="03 · 사용자 화면. 별도 촬영한 사용자 작업 장면." kind="시연 영상 발췌" %}
{% include portfolio-figure.html image="/assets/images/projects/anexton/luvo-ai-work.webp" title="04 · 작업 화면. 입력 엑셀을 확인하는 장면." kind="시연 영상 발췌" %}
{% include portfolio-figure.html image="/assets/images/projects/anexton/luvo-result.webp" title="05 · 결과. 한글 양식의 작성 상태 확인." kind="시연 영상 발췌" %}
{% include portfolio-figure.html image="/assets/images/projects/anexton/luvo-readback.webp" title="06 · 대조. 엑셀과 보고서의 값을 비교." kind="시연 영상 발췌" %}
</div>

### 01 · 요청을 정한다

목표 문서와 사용할 자료를 구분한다. 대상 기간, 작성 항목, 남겨 둘 부분을 정한다. 원본과 작업본의 저장 위치도 구분한다.

<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="요청 내용 확인">

| 항목 | 시연의 예 | 필요한 이유 |
| --- | --- | --- |
| 입력 자료 | 월별 실적 엑셀 | 값을 읽을 기준 지정 |
| 목표 양식 | 한글 보고서 | 작성할 문서 지정 |
| 대상 | 요청한 월과 항목 | 다른 기간·칸 변경 방지 |
| 보존 | 요청하지 않은 부분 | 불필요한 변경 방지 |
| 결과 위치 | 검토할 작업본 | 원본과 결과 구분 |

</div>

### 02 · 작업 화면을 확인한다

프로그램을 조작하는 과정을 볼 수 있는 작업 화면을 둔다. 진행 상태, 확인이 필요한 상황, 사용자의 개입 지점을 화면에서 구분하는 것이 개발 과제다.

<div class="case-grid">
  <section class="case-panel"><h3>진행 중</h3><p>현재 작업을 알 수 있어야 한다. 시작한 요청과 화면의 작업 대상이 일치해야 한다.</p></section>
  <section class="case-panel"><h3>확인 필요</h3><p>사용자가 판단할 내용을 보여 준다. 확인하지 않은 일을 완료로 표시하지 않는다.</p></section>
  <section class="case-panel"><h3>중지·직접 처리</h3><p>계속 맡기기 어려우면 사용자가 개입할 수 있어야 한다. 처리하지 못한 부분은 결과에 남긴다.</p></section>
</div>

### 03 · 결과 파일을 확인한다

화면에 문자가 보이는 것과 파일에 값이 저장된 것은 다르다. 보고서를 다시 열어 대상 칸과 값을 확인한다. 합계가 맞아도 월이나 항목이 다르면 잘못된 결과다.

## 결과를 확인하는 기준

<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="결과 확인 기준">

| 확인 항목 | 통과 기준 | 확인이 필요한 예 |
| --- | --- | --- |
| 파일 | 지정한 작업본이 열림 | 다른 이름·위치의 파일 |
| 대상 | 요청한 월·항목과 일치 | 이전 달 값 입력 |
| 값 | 원본 자료와 일치 | 단위 누락, 숫자·합계 불일치 |
| 양식 | 값이 해당 칸에 들어감 | 옆 행이나 제목 칸에 입력 |
| 빈 항목 | 근거 없는 값이 들어가지 않음 | 입력에 없는 이름·수치 추가 |
| 변경 범위 | 요청한 부분만 변경 | 다른 표나 원본을 함께 수정 |

</div>

### 같은 값이라도 확인할 문맥

<ol class="visual-steps">
  <li><strong>기간</strong>같은 항목의 다른 달 값이 아닌지 확인한다.</li>
  <li><strong>단위</strong>명·건·원·천 원 등 단위를 확인한다.</li>
  <li><strong>위치</strong>행·열 제목과 입력 칸을 함께 확인한다.</li>
  <li><strong>저장</strong>저장한 작업본을 다시 열어 확인한다.</li>
</ol>

### 완료 표시를 별도로 검사한 이유

개발 기록에는 입력 호출은 성공했지만 실제 입력 내용이 달랐던 사례가 있다. 따라서 도구의 성공 응답, 화면의 변화, 문서에 남은 결과를 구분해 시험한다. 세부 입력·판정 방식은 공개하지 않는다.

## 적용 범위

<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="적용 범위">

| 항목 | 공개 자료에서 확인되는 범위 |
| --- | --- |
| 운영체제 | Windows 데스크톱 환경 |
| 시연 업무 | 엑셀 자료를 읽고 한글 보고서에 입력 |
| 작업 화면 | 사용자 화면과 AI 작업 화면을 구분하는 구성 |
| 사용자 개입 | 진행 확인, 확인 요청, 중지·직접 처리 흐름 |
| 문서 확인 | 입력 자료와 결과 문서를 대조하는 과정 |
| 제약 | 앱·문서 형식·PC 환경에 따라 별도 확인 필요 |

</div>

모든 프로그램의 동시 조작이나 모든 양식의 처리를 보장하지 않는다. 설치 환경과 앱별 제약을 확인해야 한다. 영상은 특정 촬영 과제의 예다.

## 개발 범위

<div class="case-facts">
  <div><strong>기간</strong><span>2026.10–현재</span></div>
  <div><strong>담당</strong><span>제품 설계, Windows 앱, 작업 화면, 문서 처리, 시험·배포</span></div>
  <div><strong>기술</strong><span>C#, .NET, WPF, WinForms, Windows 앱 연동</span></div>
</div>

### 사용자가 결과를 판단할 수 있는 화면

<div class="case-grid">
  <section class="case-panel"><h3>상태와 실제 작업의 일치</h3><p>화면이 진행 중이라고 해도 실제 앱이 멈췄을 수 있다. 상태 표시와 작업 결과를 따로 검사한다.</p></section>
  <section class="case-panel"><h3>문서의 의미 유지</h3><p>글자를 입력하는 데서 끝내지 않는다. 값·단위·기간·양식의 대응을 확인한다.</p></section>
  <section class="case-panel"><h3>사용자의 판단 지점</h3><p>자료가 부족하거나 실행을 이어갈 수 없으면 확인이 필요한 내용을 표시한다.</p></section>
  <section class="case-panel"><h3>여러 환경에서의 확인</h3><p>코드 검사, 창 시험, 실제 앱 작업을 구분한다. 한 종류의 시험 통과를 전체 완료로 확대하지 않는다.</p></section>
</div>

내부 프로세스 구성, 세션 생성 방식, 도구 선택 규칙, 복구 절차, 통신 규격과 구현 코드는 공개하지 않는다.

## 최근 시험 기록

자료 확인일: **2026-12-02**. 영상의 제작 시점과 시험 시점은 다르다. 아래 수치는 기록된 시험 회차의 결과다.

<div class="validation-stats" aria-label="2026년 12월 2일 주 시험 프로젝트 결과"><div><strong>14,903</strong><span>전체 시험</span></div><div><strong>14,672</strong><span>통과</span></div><div class="validation-stats__issue"><strong>4</strong><span>실패</span></div><div><strong>227</strong><span>건너뜀</span></div></div>

### 2026-12-02 · 자동 시험

<div class="manual-table manual-table--wide" markdown="1" tabindex="0" role="region" aria-label="최근 자동 시험 결과">

| 시험 범위 | 전체 | 통과 | 실패 | 건너뜀 |
| --- | --- | --- | --- | --- |
| 주 시험 프로젝트의 전체 실행 | 14,903 | 14,672 | 4 | 227 |
| 별도 변경 범위 시험 | 724 | 724 | 0 | 0 |
| 별도 공통 회귀 검사 | 679 | 673 | 0 | 6 |

</div>

시험 범위와 입력 버전이 다르며 중복될 수 있다. 행의 수를 합산하지 않는다. 변경 범위의 통과가 전체 실행의 실패 4건을 해결했다는 뜻은 아니다.

자동 시험 수는 실제 문서 작성 성공 건수가 아니다. 건너뛴 창 시험은 통과로 계산하지 않았다. 이번 포트폴리오 작업에서 제품 시험을 새로 실행하지 않았다.

### 2026-11-29 · Windows 화면 시험

<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="Windows 화면 시험 결과">

| 범위 | 결과 |
| --- | --- |
| 기준 목록 | 1,930개 중 1,903 통과, 27 실패, 건너뜀 0 |
| 별도 트레이 시험 | 34개 모두 통과 |
| 환경 | VM, 1920×1080, 배율 100% |
| 실패 원인 기록 | VM에 소스 저장소가 없어 경로를 찾지 못한 검사 27개 |
| 미확인 | 다른 배율, 다중 모니터, 그 밖의 실제 업무 조건 |

</div>

코드 검사의 통과와 실제 앱에서 문서 작성이 끝나는지는 따로 확인해야 한다. 전체 업무 성공률이나 모든 PC의 호환율은 이 자료에서 산출하지 않았다.

## One과의 관계

One은 사내 자료를 찾고 AI 작업을 요청하는 업무 플랫폼이다. Luvo 문서는 PC의 앱에서 수행하는 작업과 결과 확인을 다룬다.

[Anexton One — 제품 화면과 업무 흐름]({{ '/projects/anexton-one/' | relative_url }})

## 자료 기준

<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="자료 기준">

| 자료 | 반영 내용 |
| --- | --- |
| 2026-10 제품 자료·편집 시연 | 사용자 작업 흐름과 화면 |
| 최근 개발 기록 | 개발 범위와 결과 확인 과제 |
| 2026-12-02 자동 시험 기록 | 전체 실행, 변경 범위, 공통 회귀 검사 |
| 2026-11-29 VM 시험 기록 | 화면 시험의 수와 환경 제약 |

</div>

원본 실행 로그, 내부 설계, 시험 코드와 고객 자료는 공개 자료에 포함하지 않았다.
