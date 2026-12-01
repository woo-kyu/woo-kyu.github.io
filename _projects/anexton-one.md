---
layout: "project"
title: "Anexton One"
year: 2026
topic: "AI 시스템"
stack: ["Python", "FastAPI", "React·TypeScript", "PostgreSQL·Valkey", "RAG"]
summary: "파일 권한을 유지하는 RAG, 문서 작성 에이전트, 평가·배포 시스템."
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

사내 파일, 문서 검색, 문서 작성 에이전트, 실행 환경을 연결한 AI 플랫폼.

## 제품 화면

{% include portfolio-gallery.html name="one" title="Anexton One 데모 UI" %}

화면은 IR·데모 자료의 UI 시안이다. 표시된 파일·인물·수치는 예시다. 실행 검증은 아래 평가 기록에서 구분한다.

<div class="case-grid">
  <section class="case-panel"><h3>파일과 권한</h3><p>공유 폴더, 사용자·그룹 권한, 변경 감지, 파일 색인을 관리한다.</p></section>
  <section class="case-panel"><h3>문서 질의</h3><p>읽을 수 있는 문서를 검색한다. 답변과 원문 위치를 연결한다.</p></section>
  <section class="case-panel"><h3>AI 직원</h3><p>입력 자료와 양식을 지정한다. 작성 후 결과 파일의 값을 검사한다.</p></section>
  <section class="case-panel"><h3>작업 환경</h3><p>웹 작업 공간과 프로그램 실행 환경을 구분한다. 결과는 확인 후 전달한다.</p></section>
</div>

<div class="case-facts">
  <div><strong>개발 범위</strong><span>플랫폼 구조, AI 백엔드, 검색, 평가, 배포</span></div>
  <div><strong>시스템 범위</strong><span>파일 호스트, 웹 작업 공간, 추론·실행 계층</span></div>
  <div><strong>핵심 과제</strong><span>파일 권한 유지, 근거 전달, 산출물 검증</span></div>
</div>

<nav class="case-nav" aria-label="One 기술 문서"><a href="#제품-화면">화면</a><a href="#플랫폼-구조">구조</a><a href="#권한-결속-검색">검색</a><a href="#추론-경로와-데이터-경계">추론</a><a href="#문서-작성-에이전트">에이전트</a><a href="#평가-구성과-결과">평가</a><a href="#장애-분석과-복구">장애 대응</a></nav>

## 플랫폼 구조

{% include project-diagram.html name="anexton-one" title="파일 호스트·공통 런타임·추론 계층" %}

파일 저장 위치, 모델 처리 위치, 작업 실행 위치를 별도로 관리한다. 로컬 검색을 사용해도 추론까지 로컬에서 끝난다는 뜻은 아니다.


<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 계층 | 주요 구성 | 담당 기능 |
| --- | --- | --- |
| 파일 호스트 | 파일 공유, 권한, Host Agent | 원본 접근, 변경 감시, 파싱, 색인 |
| 웹 작업 공간 | React·TypeScript | 검색, AI 직원, 파일·일정·메일 화면 |
| 중앙 제어 | FastAPI, PostgreSQL, Valkey | 작업 조정, 상태, 요청 한도, 감사 기록 |
| 추론 | 로컬 모델, 자체 GPU, 외부 API | 허용된 경로의 모델 처리 |
| 실행 | Agent Runtime, 격리된 작업 단위 | 도구 실행과 산출물 수집 |
| 공통 계약 | 스키마, 포트, 문서 구조 | 경계별 의미와 데이터 형식 일치 |

</div>

### 공통 런타임의 의존성

Agent Runtime은 호스트와 중앙에서 모두 사용한다. 파일 읽기, 모델 호출, 문서 파싱은 포트로 주입한다. 런타임이 특정 환경의 구현을 직접 가져오지 않도록 검사한다.

<ol class="visual-steps">
  <li><strong>계약 정의</strong>작업·입력·도구·결과를 공통 모델로 정의한다.</li>
  <li><strong>환경별 조립</strong>호스트 또는 중앙의 구현을 포트에 연결한다.</li>
  <li><strong>경계 검사</strong>import 방향과 공통 코드의 환경 의존성을 검사한다.</li>
  <li><strong>호환 경로 검사</strong>이전 경로를 유지할 때 같은 모듈 객체를 가리키는지 확인한다.</li>
</ol>

## 권한 결속 검색

권한은 검색 결과를 화면에서 숨기는 기능에 그치지 않는다. 모델에 전달할 근거 후보를 만들 때부터 적용한다.

<ol class="visual-steps">
  <li><strong>파일 확인</strong>파일의 현재 권한과 읽기 그룹을 확인한다.</li>
  <li><strong>구조 추출</strong>문단·표·셀과 원문 위치를 추출한다.</li>
  <li><strong>청크 생성</strong>토큰 길이로 분할하고 원문·권한 정보를 연결한다.</li>
  <li><strong>후보 필터</strong>요청자가 읽을 수 없는 청크를 후보에서 제외한다.</li>
  <li><strong>근거 선택</strong>필터를 통과한 후보에서 질의에 필요한 근거를 고른다.</li>
  <li><strong>응답 연결</strong>답변의 수치·내용을 원문 위치와 연결한다.</li>
</ol>

### 문서 구조와 원문 위치

같은 표가 형식별로 다른 문자열로 풀리면 행·열 관계가 사라진다. 검색 근거와 작성 결과를 대조하려면 본문뿐 아니라 문서 구조도 유지해야 한다.


<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 보존 항목 | 사용 목적 | 누락 시 문제 |
| --- | --- | --- |
| 파일·원문 위치 | 인용과 다시 읽기 | 같은 파일의 다른 문단을 혼동 |
| 표의 행·열 | 값과 항목의 연결 | 단위·열 제목이 다른 값과 결합 |
| 청크의 읽기 그룹 | 요청자별 검색 | 권한 밖 내용이 문맥에 포함 |
| 변경 상태 | 색인·캐시 갱신 | 이전 권한·이전 문서 재사용 |

</div>

### 사례: 입력 길이 때문에 달라진 임베딩

동일 모델·동일 차원이어도 입력이 다르면 검색 표현은 달라진다. 보관 기록에서는 로컬 입력 한도를 넘긴 청크가 조용히 잘리는 문제가 확인되었다.

<div class="case-grid">
  <section class="case-panel"><h4>원인</h4><p>문자 수로 길이를 추정했다. 로컬과 중앙의 입력 한도가 달랐다. 머리말을 붙인 전체 입력의 길이를 보장하지 못했다.</p></section>
  <section class="case-panel"><h4>수정 기준</h4><p>실제 토크나이저로 측정한다. 머리말·특수 토큰을 예산에 포함한다. 색인기가 만드는 모든 입력을 검사한다.</p></section>
</div>

## 추론 경로와 데이터 경계

<div class="case-grid">
  <section class="case-panel"><h3>L1 · 장비 내부</h3><p>장비 안의 모델 경로. 원본 파일 위치와 별도로 실제 추론 위치를 기록한다.</p></section>
  <section class="case-panel"><h3>L2 · 자체 GPU</h3><p>자체 추론 서버 경로. 호스트의 원본과 모델에 전달되는 문맥을 구분한다.</p></section>
  <section class="case-panel"><h3>L3 · 외부 API</h3><p>동의와 민감도 조건을 통과한 요청만 사용한다. 판정 실패 시 외부 전송을 차단한다.</p></section>
</div>

<ol class="visual-steps">
  <li><strong>조직 모드</strong>사용 가능한 경로의 초기 범위를 정한다.</li>
  <li><strong>전송 동의</strong>허용되지 않은 외부 경로를 제외한다.</li>
  <li><strong>근거 민감도</strong>현재 질문에 쓰는 근거로 경로를 다시 좁힌다.</li>
  <li><strong>난이도·결과 검사</strong>어려운 작업, 입력 한도 초과, 검증 실패에 승격 규칙을 적용한다.</li>
</ol>

승격은 이미 허용된 경로 안에서 수행한다. 난이도가 높다는 이유로 전송 제한을 넓히지 않는다. 답변에는 실제 처리 위치를 기록한다.

## 문서 작성 에이전트

{% include portfolio-figure.html image="/assets/images/projects/anexton/one-agent-task.webp" title="입력 자료·작업 순서·결과 미리보기의 배치." kind="UI 시안 · 예시 데이터" %}

작업을 정의할 때 입력 자료, 목표 양식, 변경할 범위, 완료 조건을 구분한다. 실행 상태와 결과 파일의 품질은 별도로 판정한다.

### 기준선에서 확인한 문제

2026년 10월 자료의 기준선에서는 122회 모두 완료 상태를 보고했지만, 그대로 제출할 수 있는 결과는 0건이었다. 모델에 전달된 입력은 파일 경로와 200자 검색 조각 5개였다. 필요한 파일 본문이 전달되지 않았다.

<div class="case-grid">
  <section class="case-panel"><h3>기존 전달</h3><dl><dt>모델 입력</dt><dd>경로와 짧은 검색 조각</dd><dt>누락</dt><dd>전체 금액·날짜·이름·양식 조건</dd><dt>판정 문제</dt><dd>실행 종료를 완료로 처리</dd></dl></section>
  <section class="case-panel"><h3>개선 경로</h3><dl><dt>입력</dt><dd>선택한 파일의 본문 직접 읽기</dd><dt>검사</dt><dd>금액·날짜·고유명사를 입력과 대조</dd><dt>재실패</dt><dd>상위 모델 재작성 후 검토 필요 초안으로 전달</dd></dl></section>
</div>

### 결과 파일의 완료 조건


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 검사 | 확인 내용 |
| --- | --- |
| 요청 이행 | 요구한 문서·항목을 작성했는가 |
| 변경 범위 | 요청하지 않은 부분을 바꾸지 않았는가 |
| 누락 | 숨기거나 빠뜨린 항목이 없는가 |
| 근거 | 입력에 없는 수치·날짜·이름을 추가하지 않았는가 |
| 파일 | 생성물을 다시 열어 실제 값을 읽을 수 있는가 |

</div>

## 평가 구성과 결과

### 시나리오와 판정기

{% include portfolio-figure.html image="/assets/images/projects/anexton/one-evaluation-corpus.svg" title="정의된 고유 시나리오 4,195건. 회차별 실행 수와 구분." kind="평가 기록 재도식화" chart=true %}

실제 비교 회차는 고정된 107건 또는 310건으로 수행했다. 시나리오 정의 수를 누적 실행 횟수나 통과 건수로 사용하지 않는다.

<ol class="visual-steps">
  <li><strong>입력 고정</strong>시나리오, 계정, 동시 실행 조건을 맞춘다.</li>
  <li><strong>판정기 고정</strong>실행 전 버전·해시를 기록한다. 실행 후 변경 여부를 확인한다.</li>
  <li><strong>기준선 반복</strong>기준선 두 번으로 지표의 변동 폭을 확인한다.</li>
  <li><strong>환경 분리</strong>로그로 확인한 환경 장애는 재실행한다.</li>
  <li><strong>실패 분류</strong>결과 파일을 읽고 원인별로 분류한다.</li>
</ol>

판정기는 제품 자체 검사와 독립된 코드로 구성했다. 보정용 회귀 사례 33건과 오류를 심은 변이 25건을 대조한 기록이 있다.

### 추론 경로 비교

{% include portfolio-figure.html image="/assets/images/projects/anexton/one-routing-results.svg" title="C4 회차: 시도 310건, 경로별 1회. 근거 없는 값이 포함된 산출물 수." kind="2026-10 평가 기록" chart=true %}

- 자체 GPU 단독: 18건. 전달된 산출물은 74건.
- 외부 모델 우선: 3건. 전달된 산출물은 47건.
- 하이브리드: 2건. 전달된 산출물은 52건.

전달 수가 다르므로 실패 산출물 수만으로 전체 품질을 판정하지 않는다. 2건과 3건의 차이는 단일 실행 결과다. 통계적 우열로 해석하지 않는다. L1 경로는 이 비교에 포함하지 않았다.

[도표 수치 CSV]({{ '/assets/data/one-routing-evaluation.csv' | relative_url }})

### 긴 대화의 근거 보존

{% include portfolio-figure.html image="/assets/images/projects/anexton/one-context-results.svg" title="M5 회차: 동일 토큰 예산에서 제거 순서 비교." kind="2026-10 평가 기록" chart=true %}

근거를 먼저 버리면 현재 질문에 필요한 사실이 사라진다. 오래된 이력부터 제거하는 방식으로 변경했다. 대화를 줄인 18문항에서 정답은 7건에서 12건으로 증가했다. 근거 없는 답은 4건에서 0건으로 감소했다.

다만 첫 턴 사실 회상은 3/6에서 0/6으로 감소했다. 현재 질문의 근거 보존과 오래된 정보 회상은 함께 평가해야 한다. 전체 36문항의 정답은 25건에서 30건이었다.

[도표 수치 CSV]({{ '/assets/data/one-context-evaluation.csv' | relative_url }})

### 회귀 원인의 분리

107개 시나리오 회차에서는 근거 없는 값 245칸 중 147칸이 표 구분 줄을 결과로 기록한 한 종류의 결함에서 발생했다. 같은 회차의 필수 필드는 2,059개였다. 증상 수와 원인 수를 구분해 수정 범위를 정했다.

## 장애 분석과 복구

<div class="case-grid">
  <section class="case-panel"><h3>로그 포맷 오류</h3><dl><dt>증상</dt><dd>백그라운드 작업 실패</dd><dt>원인</dt><dd>포맷 전에 마스킹해 플레이스홀더 손상</dd><dt>조치</dt><dd>포맷 후 마스킹. 로그 예외가 호출 코드를 중단하지 않도록 분리.</dd><dt>재발 방지</dt><dd>동일 패턴 검사, 서식별 회귀, stderr 확인</dd></dl></section>
  <section class="case-panel"><h3>업데이트 후 실행 실패</h3><dl><dt>증상</dt><dd>작업 전용 계정의 Python 실행 불가</dd><dt>원인</dt><dd>런타임 생성 권한이 전용 계정의 실행을 차단</dd><dt>조치</dt><dd>생성 권한 수정. 기존 장비 복구 경로 추가.</dd><dt>재발 방지</dt><dd>신규 생성과 기존 런타임 재사용을 각각 시험</dd></dl></section>
  <section class="case-panel"><h3>경보 전달 단절</h3><dl><dt>증상</dt><dd>경보 미발송이 지속됨</dd><dt>원인</dt><dd>배포 중 경보 설정 누락</dd><dt>조치</dt><dd>설정 생성과 전달 경로 점검 추가</dd><dt>재발 방지</dt><dd>경보 파이프라인 자체를 감시하는 Watchdog 추가</dd></dl></section>
</div>

복구는 코드 수정에서 끝내지 않는다. 설치 이미지, 업데이트 경로, 기존 환경 복구, 회귀 검사를 함께 반영한다.

## Luvo와의 연동

One은 자료·근거·모델 판단을 담당한다. Luvo는 PC의 파일·화면·앱 실행을 담당한다. 엔진이 도구 호출을 만들었다는 이유로 PC의 범위 확인을 생략하지 않는다.


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 계약 항목 | 확인 기준 |
| --- | --- |
| 버전·기능 | 지원 범위와 도구 선언 일치 |
| 입력 | 파일 참조, 화면 사용, 전송 조건 확인 |
| 결과 크기 | 협상된 한도와 절단 여부 표시 |
| 실행 상태 | 성공·실패·결과 미확인 구분 |
| 완료 | 결과 파일·실행 상태를 다시 대조 |

</div>

[Anexton Luvo 기술 문서]({{ '/projects/anexton-luvo/' | relative_url }})

## 자료 기준


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 자료 | 사용 범위 |
| --- | --- |
| One IR·데모 자료, 2026-10 | 제품 구성과 UI 시안 |
| Fieldguide 기술 면접 자료·근거표, 2026-10 | C4·M5, 평가 집합, 원인 분석 |
| 기술 경력·포트폴리오 자료 | 개발 범위와 장애 처리 기록 |
| 실행 단위 지도·AI 표준·검사 코드 | 경계, 검색, 토큰 예산, 공통 런타임 |

</div>

기존 기록을 대조해 작성했다. UI 시안은 실행 결과가 아니다. 평가 수치는 해당 회차의 기록이며, 이번 문서 작업에서 모델 평가나 운영 시험을 다시 실행하지 않았다.
