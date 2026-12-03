---
layout: "project"
title: "Anexton Luvo"
year: 2026
period: "2026.10–현재"
topic: "AI 시스템"
role: "Windows 앱·작업 화면·문서 처리·시험·배포"
status: "개발 · 편집 시연과 자동 시험 기록"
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

PC에 설치된 프로그램을 통한 파일 읽기·문서 작성용 데스크톱 앱. 사용자의 작업 화면·결과 파일 확인.

<nav class="case-nav" aria-label="Luvo 문서"><a href="#개발-사례">개발 사례</a><a href="#작업-시연">시연</a><a href="#요청부터-결과까지">작업 과정</a><a href="#개발-범위">개발 범위</a><a href="#최근-시험-기록">시험</a></nav>

## 개발 사례

{% include casework.html name="luvo" %}

## 작업 시연

<video id="luvo-workflow" width="1920" height="1080" controls preload="metadata" playsinline poster="{{ '/assets/images/projects/anexton/luvo-ai-work.webp' | relative_url }}" class="project-video" aria-label="Luvo 문서 작성 시연. 무음. 약 59초.">
  <source src="{{ '/assets/videos/luvo-workflow-demo.mp4' | relative_url }}" type="video/mp4">
  <a href="{{ '/assets/videos/luvo-workflow-demo.mp4' | relative_url }}">영상 파일</a>
</video>
<div class="video-chapters" aria-label="시연 장면"><button type="button" data-video-target="luvo-workflow" data-video-chapter="8">0:08 요청</button><button type="button" data-video-target="luvo-workflow" data-video-chapter="16">0:16 자료</button><button type="button" data-video-target="luvo-workflow" data-video-chapter="32">0:32 AI 작업</button><button type="button" data-video-target="luvo-workflow" data-video-chapter="40">0:40 결과</button><button type="button" data-video-target="luvo-workflow" data-video-chapter="48">0:48 값 대조</button></div>

<div class="case-note">2026-10 촬영 편집본. 무음, 약 59초. 실제 실행 녹화·재현 장면 포함. 구간별 편집 영상으로 전체 작업 시간과 구분. 최근 시험 기록은 하단 참조.</div>

### 시연에서 맡긴 일

엑셀 월별 실적의 한글 보고서 지정 칸 입력. 작성한 작업본과 원본 엑셀의 값 대조.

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

### 01 · 요청 정의

목표 문서·입력 자료 구분. 대상 기간·작성 항목·보존 범위 지정. 원본·작업본의 저장 위치 구분.

<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="요청 내용 확인">

| 항목 | 시연의 예 | 필요한 이유 |
| --- | --- | --- |
| 입력 자료 | 월별 실적 엑셀 | 값을 읽을 기준 지정 |
| 목표 양식 | 한글 보고서 | 작성할 문서 지정 |
| 대상 | 요청한 월과 항목 | 다른 기간·칸 변경 방지 |
| 보존 | 요청하지 않은 부분 | 불필요한 변경 방지 |
| 결과 위치 | 검토할 작업본 | 원본과 결과 구분 |

</div>

### 02 · 작업 화면 확인

프로그램 조작 과정을 표시하는 작업 화면. 개발 과제: 진행 상태·확인 필요 상황·사용자 개입 지점의 구분.

<div class="case-grid">
  <section class="case-panel"><h3>진행 중</h3><p>현재 작업 표시. 시작 요청과 화면 작업 대상의 일치 확인.</p></section>
  <section class="case-panel"><h3>확인 필요</h3><p>사용자 판단 항목 표시. 미확인 작업의 완료 표시 금지.</p></section>
  <section class="case-panel"><h3>중지·직접 처리</h3><p>사용자 개입 지점 제공. 미처리 항목의 결과 기록.</p></section>
</div>

### 03 · 결과 파일 확인

화면 표시와 파일 저장 상태의 개별 확인. 보고서 재열기 후 대상 칸·값 대조. 합계 일치 시에도 월·항목 불일치는 오류 판정.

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
  <li><strong>기간</strong>요청한 월과 입력 값의 대상 월 대조</li>
  <li><strong>단위</strong>명·건·원·천 원 등 단위 확인</li>
  <li><strong>위치</strong>행·열 제목과 입력 칸 대조</li>
  <li><strong>저장</strong>저장한 작업본 재열기·확인</li>
</ol>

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

앱 동시 조작·양식 처리의 적용 범위 제한. 설치 환경·앱별 제약 확인 필요. 영상 범위: 특정 촬영 과제의 예시.

## 개발 범위

<div class="case-facts">
  <div><strong>기간</strong><span>2026.10–현재</span></div>
  <div><strong>담당</strong><span>제품 설계, Windows 앱, 작업 화면, 문서 처리, 시험·배포</span></div>
  <div><strong>기술</strong><span>C#, .NET, WPF, WinForms, Windows 앱 연동</span></div>
</div>

### 사용자가 결과를 판단할 수 있는 화면

<div class="case-grid">
  <section class="case-panel"><h3>상태와 실제 작업의 일치</h3><p>진행 표시 중 앱 정지 가능성 확인. 상태 표시와 작업 결과의 개별 검사.</p></section>
  <section class="case-panel"><h3>문서의 의미 유지</h3><p>입력 문자와 원본 자료의 대조. 값·단위·기간·양식의 대응 확인.</p></section>
  <section class="case-panel"><h3>사용자의 판단 지점</h3><p>자료 부족·실행 중단 시 사용자 확인 항목 표시.</p></section>
  <section class="case-panel"><h3>여러 환경에서의 확인</h3><p>코드 검사·창 시험·실제 앱 작업의 구분. 시험별 통과 범위의 개별 기록.</p></section>
</div>

내부 프로세스 구성·세션 생성 방식·도구 선택 규칙·복구 절차·통신 규격·구현 코드 비공개.

## 최근 시험 기록

자료 확인일: **2026-12-02**. 영상 제작 시점과 시험 시점 별도. 아래 수치는 기록된 시험 회차의 결과.

<div class="validation-stats" aria-label="2026년 12월 2일 주 시험 프로젝트 결과"><div><strong>14,903</strong><span>전체 시험</span></div><div><strong>14,672</strong><span>통과</span></div><div class="validation-stats__issue"><strong>4</strong><span>실패</span></div><div><strong>227</strong><span>건너뜀</span></div></div>

### 2026-12-02 · 자동 시험

<div class="manual-table manual-table--wide" markdown="1" tabindex="0" role="region" aria-label="최근 자동 시험 결과">

| 시험 범위 | 전체 | 통과 | 실패 | 건너뜀 |
| --- | --- | --- | --- | --- |
| 주 시험 프로젝트의 전체 실행 | 14,903 | 14,672 | 4 | 227 |
| 별도 변경 범위 시험 | 724 | 724 | 0 | 0 |
| 별도 공통 회귀 검사 | 679 | 673 | 0 | 6 |

</div>

시험별 범위·입력 버전 차이와 중복 가능성으로 행별 수치 합산 제외. 변경 범위 통과 후에도 전체 실행의 실패 4건 해결 여부 미확인.

자동 시험 수와 실제 문서 작성 성공 건수의 구분. 건너뛴 창 시험의 통과 집계 제외. 포트폴리오 작성 중 제품 시험 미실행.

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

코드 검사 통과와 실제 앱의 문서 작성 완료 여부 개별 확인 필요. 전체 업무 성공률·PC 호환율 미산출.

## One과의 관계

One: 사내 자료 검색·AI 작업 요청용 업무 플랫폼. Luvo: PC 앱의 작업 실행·결과 확인용 데스크톱 앱.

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

원본 실행 로그·내부 설계·시험 코드·고객 자료 비공개.
