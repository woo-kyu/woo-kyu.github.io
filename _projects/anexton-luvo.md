---
layout: "project"
title: "Anexton Luvo"
year: 2026
period: "2026.10–현재"
topic: "AI 시스템"
stack: ["C#", ".NET", "WPF", "WinForms", "Windows UI Automation"]
summary: "Windows 세션 분리, 앱 조작, 엑셀·한글 문서 작성과 결과 검증."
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

별도 Windows 작업 세션에서 파일과 프로그램을 조작하는 데스크톱 앱.

## 작업 시연

<video id="luvo-workflow" controls preload="metadata" playsinline poster="{{ '/assets/images/projects/anexton/luvo-ai-work.webp' | relative_url }}" class="project-video" aria-label="Luvo 문서 작성 시연. 무음. 약 59초.">
  <source src="{{ '/assets/videos/luvo-workflow-demo.mp4' | relative_url }}" type="video/mp4">
  <a href="{{ '/assets/videos/luvo-workflow-demo.mp4' | relative_url }}">영상 파일</a>
</video>
<div class="video-chapters" aria-label="시연 장면"><button type="button" data-video-target="luvo-workflow" data-video-chapter="8">0:08 요청</button><button type="button" data-video-target="luvo-workflow" data-video-chapter="16">0:16 자료</button><button type="button" data-video-target="luvo-workflow" data-video-chapter="32">0:32 AI 작업</button><button type="button" data-video-target="luvo-workflow" data-video-chapter="40">0:40 결과</button><button type="button" data-video-target="luvo-workflow" data-video-chapter="48">0:48 값 대조</button></div>

<div class="case-note">2026-10 촬영 편집본. 무음, 약 59초. 실제 실행 녹화와 재현 장면을 포함한다. 구간별 실행과 화면을 편집한 자료이며, 전체 작업 시간이나 연속 성공률을 측정한 영상은 아니다.</div>

<div class="case-facts">
  <div><strong>실행 환경</strong><span>Windows 작업 세션, 설치된 앱, 파일 범위</span></div>
  <div><strong>개발 범위</strong><span>세션·입력, 작업 런타임, 문서 도구, 결과 검증</span></div>
  <div><strong>완료 기준</strong><span>호출 성공과 실제 문서 반영을 구분</span></div>
</div>

<nav class="case-nav" aria-label="Luvo 기술 문서"><a href="#작업-시연">시연</a><a href="#요청부터-결과까지">작업 과정</a><a href="#세션과-역할-구조">실행 구조</a><a href="#관찰실행검증-루프">조작 루프</a><a href="#문서-결과의-검증">결과 검증</a><a href="#실기기-문제-분석">문제 분석</a><a href="#시험과-배포">시험</a></nav>

### 시연 과제

엑셀의 월별 실적을 읽고 한글 보고서 양식에 옮긴다. 요청한 월·항목만 채운다. 결과를 작업본으로 저장하고 입력값과 비교한다.


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 구분 | 내용 |
| --- | --- |
| 입력 | 실적 엑셀, 한글 양식, 사용자 지시 |
| 처리 | 월·항목 대응, 값 읽기, 양식 입력 |
| 결과 | 작성한 한글 작업본 |
| 검사 | 원본 값과 대상 칸, 요청하지 않은 빈 항목 |
| 해석 | 촬영 세트의 예시. 모든 문서·앱의 동작 보장은 아님. |

</div>

## 요청부터 결과까지

<div class="demo-frames">
{% include portfolio-figure.html image="/assets/images/projects/anexton/luvo-request.webp" title="01 · 요청 입력. 작업 목표를 상단 바에 전달." kind="시연 영상 발췌" %}
{% include portfolio-figure.html image="/assets/images/projects/anexton/luvo-inputs.webp" title="02 · 입력 자료 지정. 엑셀과 목표 양식을 연결." kind="시연 영상 발췌" %}
{% include portfolio-figure.html image="/assets/images/projects/anexton/luvo-user-work.webp" title="03 · 사용자 작업 장면. 시연 편집본의 별도 촬영 구간." kind="시연 영상 발췌" %}
{% include portfolio-figure.html image="/assets/images/projects/anexton/luvo-ai-work.webp" title="04 · AI 작업 화면. 입력 엑셀을 확인." kind="시연 영상 발췌" %}
{% include portfolio-figure.html image="/assets/images/projects/anexton/luvo-result.webp" title="05 · 결과 문서. 한글 양식의 작성 상태 확인." kind="시연 영상 발췌" %}
{% include portfolio-figure.html image="/assets/images/projects/anexton/luvo-readback.webp" title="06 · 값 대조. 엑셀 원본과 보고서의 대응 확인." kind="시연 영상 발췌" %}
</div>

### 과업을 정의하는 항목

<div class="case-grid">
  <section class="case-panel"><h3>입력</h3><p>어떤 파일을 읽는가. 어떤 문서가 목표 양식인가. 사용자가 정한 폴더는 어디인가.</p></section>
  <section class="case-panel"><h3>변경 범위</h3><p>어떤 월과 항목을 채우는가. 어떤 칸은 그대로 두는가. 원본을 덮어쓰는가.</p></section>
  <section class="case-panel"><h3>완료 조건</h3><p>저장한 작업본을 열 수 있는가. 값과 대상 칸이 맞는가. 결과를 확인했는가.</p></section>
</div>

## 세션과 역할 구조

{% include project-diagram.html name="anexton-luvo" title="사용자 UI·Manager·작업 세션의 역할" %}

### 화면을 나누는 이유

같은 세션에 모니터만 추가하면 포커스와 입력 대상은 분리되지 않는다. Luvo는 작업 세션을 별도로 준비하고 그 안에서 앱을 조작한다.

<div class="case-grid">
  <section class="case-panel"><h3>사용자 세션</h3><p>사용자의 화면과 입력. 작업 요청, 상태 확인, 중단·인계에 사용한다.</p></section>
  <section class="case-panel"><h3>AI 작업 세션</h3><p>자동화 대상 앱의 화면과 입력. 실행 전 대상 세션과 창을 확인한다.</p></section>
  <section class="case-panel"><h3>공유되는 것과 아닌 것</h3><p>같은 계정의 파일에 접근할 수 있다. 앱 메모리와 미저장 변경은 자동으로 공유되지 않는다.</p></section>
</div>

별도 세션이 모든 앱의 동시 실행을 보장하지는 않는다. 앱의 세션·로그인·동시 실행 제한은 각각 확인해야 한다.

### 실행 파일과 프로세스

하나의 실행 파일이 인자에 따라 역할을 선택한다. 사용자 창, 세션 유지, 도구 실행의 수명주기를 나눈다. 창을 닫는 것과 작업을 종료하는 것을 같은 사건으로 처리하지 않는다.


<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 구성 | 책임 | 분리 이유 |
| --- | --- | --- |
| App | 역할 선택 | 단일 진입점 유지 |
| UI | 요청·설정·상태 | 화면 표시와 실행 루프 분리 |
| Manager | 작업 루프·상태·도구 배차 | 작업의 현재 상태 관리 |
| Host | 세션·보기 창·트레이·단축키 | 사용자 창과 별도 수명주기 |
| Desk | 작업 세션의 도구 실행 | 대상 앱과 같은 세션에서 조작 |
| Setup | 환경 설정·진단 | 준비 상태와 실행 상태 구분 |

</div>

Contracts는 작업·단계·메시지 모델을 정의한다. Runtime은 실행 규칙을 다룬다. Execution은 세션·캡처·입력·UIA·COM 호출을 맡는다. Runtime과 Contracts는 Windows 실행 구현을 직접 참조하지 않는다.

## 관찰·실행·검증 루프

<ol class="visual-steps">
  <li><strong>관찰</strong>현재 세션과 창을 읽는다. 화면과 요소 정보를 얻는다.</li>
  <li><strong>판단</strong>현재 관찰과 도구 목록으로 다음 동작을 정한다.</li>
  <li><strong>대상 확인</strong>관찰 시점, 창, 요소, 실행 범위를 대조한다.</li>
  <li><strong>실행</strong>선택한 경로로 앱을 조작한다.</li>
  <li><strong>되읽기</strong>문서값·화면 상태를 다시 확인한다.</li>
  <li><strong>상태 결정</strong>계속, 재관찰, 사용자 확인, 완료를 구분한다.</li>
</ol>

오래된 요소 번호는 새 화면의 같은 대상을 보장하지 않는다. 실행 직전에 이름·역할·활성 상태·창을 대조한다. 불일치하면 새 관찰을 요청한다.

### 조작 경로 선택

<div class="case-grid">
  <section class="case-panel"><h3>문서·앱 도구</h3><p>셀·범위·문서 구조를 직접 읽는다. 값과 수식을 구분해 검증할 때 사용한다.</p><p>확인: 대상 파일, 시트·범위, 저장된 결과.</p></section>
  <section class="case-panel"><h3>UI Automation</h3><p>앱이 제공한 요소와 동작을 사용한다. 화면 요소의 번호는 현재 관찰에 결속한다.</p><p>확인: 이름·역할·활성 상태·요소 수명.</p></section>
  <section class="case-panel"><h3>좌표 입력</h3><p>구조로 읽기 어려운 화면을 조작한다. 이전 화면의 좌표를 새 화면에 재사용하지 않는다.</p><p>확인: 캡처 시각, 창 위치, 전경, 가림.</p></section>
</div>

구조적 도구가 모든 프로그램에서 동작하지는 않는다. 반대로 좌표 입력을 사용했다는 사실만으로 결과가 확인된 것도 아니다. 경로 선택과 결과 검사를 분리한다.

## 문서 결과의 검증

시연의 목적은 입력 동작 수가 아니라 값이 맞는 문서를 얻는 것이다. 저장 성공과 내용 일치를 별도로 확인한다.

<ol class="visual-steps">
  <li><strong>원본 읽기</strong>값, 단위, 월·항목의 대응을 확보한다.</li>
  <li><strong>대상 확인</strong>입력할 문서와 칸을 특정한다.</li>
  <li><strong>작업본 저장</strong>저장 위치와 원본 변경 여부를 확인한다.</li>
  <li><strong>재열기·대조</strong>실제 저장값을 원본과 비교한다.</li>
</ol>


<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 대상 | 구분할 항목 | 검증 기준 |
| --- | --- | --- |
| Excel | 저장값·표시값·수식 | 요청한 값을 읽었는가 |
| 한글 양식 | 월·행·열·항목 | 대응하는 칸에 입력했는가 |
| 요청 밖 영역 | 빈 칸·기존 값 | 임의로 채우거나 바꾸지 않았는가 |
| 결과 파일 | 생성·저장·재열기 | 실제 작업본을 확인했는가 |
| 실행 상태 | 성공·실패·미확인 | 확인하지 않은 결과를 완료로 처리하지 않았는가 |

</div>

## 중단·인계·재개

<div class="case-grid">
  <section class="case-panel"><h3>사용자 개입</h3><p>자동 입력을 중지한다. 사용자가 바꾼 화면과 문서 상태를 다시 읽는다.</p></section>
  <section class="case-panel"><h3>중요한 변경</h3><p>덮어쓰기 등 되돌리기 어려운 작업은 필요한 확인을 거친다. 엔진의 판단만으로 PC의 범위를 생략하지 않는다.</p></section>
  <section class="case-panel"><h3>재개</h3><p>중단 전 좌표나 요소를 그대로 이어 쓰지 않는다. 현재 상태에서 다음 동작을 결정한다.</p></section>
</div>

## One 엔진과 PC의 계약

엔진은 다음 동작을 판단한다. PC는 실제 세션·파일·화면 상태를 확인하고 실행한다. 전송 결과의 길이와 지원 버전도 협상 대상이다.


<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 경계 | 엔진 | PC |
| --- | --- | --- |
| 작업 | 계획·도구 선택 | 관찰·실행 상태 |
| 파일·화면 | 필요한 자료 요청 | 실제 접근 범위 확인 |
| 실행 | 도구 호출 생성 | 앱 조작·결과 수집 |
| 승인 | 조건 전달 | 현재 승인·인계 상태 판정 |
| 완료 | 결과 해석 | 문서·화면 되읽기 |

</div>

지원 계약이 맞지 않으면 다른 의미로 조용히 실행하지 않는다. 도구 결과가 잘렸다면 절단 상태를 표시한다. 실행 오류와 결과 미확인을 같은 완료 상태로 합치지 않는다.

[Anexton One 기술 문서]({{ '/projects/anexton-one/' | relative_url }})

## 실기기 문제 분석

### 한글 입력: 호출 성공과 본문 불일치

2026-10-28 기록에는 새 메모장에 요청한 문자열과 다른 글자가 남았는데 작업이 완료로 보고된 사례가 있다. 입력 호출의 성공이 앱의 텍스트 반영을 보장하지 않았다.

<div class="case-grid">
  <section class="case-panel"><h3>제품 경로</h3><p>입력 도구는 성공을 반환했다. 실제 본문은 요청 문자열과 달랐다. 결과 검증 없이 완료로 올라갔다.</p></section>
  <section class="case-panel"><h3>대조군</h3><p>Win32 EDIT에서 3문자열·4조건, 12회를 비교했다. 불일치는 0회였다. 새 메모장 경로는 이 대조군과 구분한다.</p></section>
  <section class="case-panel"><h3>검증 기준</h3><p>입력 직후 앱의 실제 값을 읽는다. 문자열 전체를 대조한다. 앱·컨트롤·입력기 조건을 기록한다.</p></section>
</div>

해당 기록은 당시 빌드의 결과다. 새 메모장 대조 시험은 완료되지 않아 원인을 확정하지 않았다. 현재 판의 상태를 그 기록만으로 단정하지 않는다.

### 연결과 작업 실패의 구분

세션 준비, 앱 시작, 도구 실행, 결과 검증은 다른 단계다. 예를 들어 세션 연결 시간 초과는 모델의 문서 작성 정확도와 별도 지표다. 로그와 사용자 상태에서도 실패 단계를 구분해야 한다.

## 시험과 배포


<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 검사 층 | 검사 대상 | 놓치기 쉬운 조건 |
| --- | --- | --- |
| 런타임 | 범위·승인·상태 전이·계약 | 재시작 후 승인 상태 |
| 실행 계층 | 세션·캡처·입력·도구 결과 | 전경 변경·가림·요소 만료 |
| 문서 | 셀·수식·양식 되읽기 | 표시값과 저장값 차이 |
| 실기기 | 입력기·앱·사용자 개입 | 컨트롤별 입력 처리 차이 |
| 통합 | 엔진 요청부터 결과 전달 | 연결은 성공했지만 실제 도구는 미실행 |

</div>

단위 검사는 OS 호출 없이 실행 규칙을 확인한다. 실기기 시험은 실제 앱과 세션 조건을 확인한다. 편집한 시연 영상은 어느 쪽의 통과율도 대신하지 않는다.

## 자료 기준


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 자료 | 사용 범위 |
| --- | --- |
| Luvo IR 기술면, 2026-10 | 별도 화면, 작업 인계, 입력·출력 개념 |
| 2026-10-27 시연 편집본 | 요청·파일 지정·앱 조작·결과 장면 |
| 역할별 코드·엔진 연동 설계 | 프로세스, 의존성, 실행 계약 |
| 실기기 측정·되읽기 검사 | 입력 불일치, 문서 결과 확인 |

</div>

원본 녹화의 구간별 장면과 편집 기록을 대조했다. 이 문서 작성 중 사용자 세션을 조작하거나 새 실기기 성능 시험을 실행하지 않았다.
