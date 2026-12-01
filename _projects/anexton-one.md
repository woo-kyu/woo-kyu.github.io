---
layout: "project"
title: "Anexton One"
year: 2026
topic: "AI 시스템"
stack: ["Python", "FastAPI", "React", "PostgreSQL", "ONNX Runtime"]
summary: "문서 검색, 근거 기반 응답, 문서 작성과 작업 실행을 위한 AI 시스템."
description: "문서 검색, 근거 기반 응답, 문서 작성과 작업 실행을 위한 AI 시스템."
order: 1
featured: true
author_profile: false
read_time: false
show_date: false
comments: false
share: false
related: false
toc: true
toc_label: "목차"
related_posts: ["data-processing-basic", "numpy-dimension", "vdi-logical-theory-kr"]
---


## 개요

문서 검색·근거 기반 응답·문서 생성·작업 실행 시스템.


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 항목 | 내용 |
| --- | --- |
| 기록 연도 | 2026년 |
| 입력 | 파일, 질문, 작업 요청 |
| 처리 | 구조 추출, 검색, 모델 판단, 도구 실행 |
| 출력 | 응답, 인용, 문서, 실행 결과 |
| 주요 설계 | 실행 경계, 공통 런타임, 결과 검증 |
| 기술 | Python, FastAPI, React, PostgreSQL, ONNX Runtime |

</div>

## 구성도

{% include project-diagram.html name="anexton-one" title="Anexton One 처리 구조" %}

## 실행 단위


<div class="manual-table manual-table--wide" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 단위 | 위치 | 책임 | 경계 |
| --- | --- | --- | --- |
| Host Agent | 파일 호스트 | 감시·파싱·색인·권한 | 원본 파일 접근 |
| Local RAG | 호스트 | 임베딩·검색 | 로컬 검색 결과 |
| Control Plane | 중앙 | 작업 조정·모델 호출 | 요청·결과 관리 |
| Agent Runtime | 호스트 또는 중앙 | 공통 작업 루프 | 실행별 포트 주입 |
| Inference Manager | 추론 서버 | 모델 요청 처리 | 추론 입력·출력 |
| Shared | 각 단위 | 순수 공통 코드 | 배포 단위 import 금지 |

</div>

### 의존성 규칙


<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 규칙 | 구현 방식 | 검사 |
| --- | --- | --- |
| 공통 런타임의 환경 독립 | 파일·모델·문서 기능을 포트로 주입 | 런타임 포트 회귀 |
| 역방향 의존성 차단 | 단위별 import 허용 목록 | import 경계 회귀 |
| 기존 위반의 확대 금지 | 유예 목록 고정 | 새 위반·남은 유예 대조 |
| 호환 경로의 상태 일치 | 동일 모듈 객체 별칭 | 모듈 동일성 검사 |

</div>

## 문서 처리 절차


<div class="manual-table manual-table--wide" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 순서 | 입력 | 작업 | 출력 |
| --- | --- | --- | --- |
| 1 | 파일 변경 | 식별 정보·권한 읽기 | 파일 메타데이터 |
| 2 | 파일 | 형식별 파싱 | 본문·표·문단 구조 |
| 3 | 구조 정보 | 토큰 길이별 분할 | 청크·원문 위치 |
| 4 | 청크 | 권한 연결 | 검색 가능한 근거 |
| 5 | 근거 | 임베딩 생성 | 검색 색인 |
| 6 | 질문 | 검색·근거 선택 | 응답용 문맥 |

</div>

표·문단의 구조와 원문 위치를 유지한다. 파일명만으로 근거 위치를 대신하지 않는다.

## 검색과 처리 경계


<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 확인 대상 | 요구 조건 | 실패 조건 |
| --- | --- | --- |
| 파일 권한 | 후보·인용·도구 결과에 동일 적용 | 권한 없는 파일이 문맥에 포함됨 |
| 권한 변경 | 색인·캐시 갱신 | 이전 권한으로 검색됨 |
| 검색 범위 | 질의 범위와 근거 범위 일치 | 일부 검색을 전체 검색으로 표현 |
| 추론 위치 | 요청 정책과 실제 처리 위치 일치 | 로컬 검색을 로컬 추론으로 오인 |
| 근거 없음 | 결과 부족 상태 표시 | 근거가 있는 것처럼 응답 |
| 캐시 | 사용자·권한·문서 변경 반영 | 다른 경계의 결과 재사용 |

</div>

## 문제 분석: 임베딩 입력 절단


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 구분 | 내용 |
| --- | --- |
| 현상 | 같은 모델을 사용한 두 경로의 벡터 불일치 |
| 직접 원인 | 로컬 입력 한도 초과. 본문 일부 절단. |
| 유발 조건 | 문자 수 기반 청크 추정, 경로별 입력 한도 차이 |
| 영향 | 같은 문서의 검색 표현 불일치 |
| 원인 분리 | 풀링 방식과 입력 절단을 별도 대조 |

</div>

### 수정 기준


<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 순서 | 조치 | 완료 조건 |
| --- | --- | --- |
| 1 | 실제 모델 토크나이저로 측정 | 추정 문자 수 미사용 |
| 2 | 머리말·특수 토큰 포함 | 전체 입력이 한도 이내 |
| 3 | 분할 전에 머리말 예산 확보 | 본문 뒤 임의 절단 없음 |
| 4 | 색인 입력 전수 회귀 검사 | 생성 입력의 한도 초과 없음 |
| 5 | 경로별 전처리 대조 | 모델·차원·입력 규칙 일치 |

</div>

같은 모델 이름과 벡터 차원만으로 호환성을 판정하지 않는다.

## 응답·문서 검증


<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 단계 | 검사 항목 | 완료 판정 |
| --- | --- | --- |
| 입력 | 형식·구조·누락 필드 | 파싱 결과 확인 |
| 검색 | 권한·근거 위치·범위 | 참조 가능한 근거 확보 |
| 응답 | 인용·수치·계산값 | 근거와 값의 일치 |
| 생성 | 출력 스키마·필수 필드 | 요구 구조 충족 |
| 산출물 | 파일 열기·표·셀·문단 | 실제 저장값 되읽기 |
| 완료 | 요청과 결과 비교 | 미확인 항목 구분 |

</div>

인용 표시와 사실 대조는 별도 검사다. 파일 생성과 문서 내용 검증도 별도 검사다.

## Luvo 연동


<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 책임 | One | Luvo |
| --- | --- | --- |
| 다음 단계 판단 | 담당 | 관찰 제공 |
| PC 파일·화면 접근 | 요청 | 실제 범위 확인 |
| 도구 실행 | 도구 호출 생성 | 실행·결과 수집 |
| 권한·승인 | 요청 조건 전달 | PC 상태 기준 판정 |
| 결과 확인 | 결과 해석·후속 판단 | 문서·화면 되읽기 |

</div>

### 계약 검사


<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 항목 | 정상 조건 | 불일치 시 |
| --- | --- | --- |
| 버전 | 지원 범위 교집합 존재 | 실행 차단·불일치 상태 |
| 기능 | 지원 도구·필드 확인 | 미지원 동작 거절 |
| 크기 | 협상한 결과 한도 준수 | 초과·절단 상태 명시 |
| 실행 상태 | 성공·실패·미확인 구분 | 임의 완료 처리 금지 |

</div>

## 회귀 검사


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 검사군 | 검증 대상 |
| --- | --- |
| 아키텍처 | import 방향, 공용 단위, 유예 목록 |
| 전처리 | 청크 토큰 수, 입력 머리말, 내용 보존 |
| 검색 | 권한, 캐시, 근거 위치 |
| 계약 | 스키마, 버전, 도구 결과 |
| 산출물 | 구조, 필수 값, 계산값 |
| 실행 | 환경별 포트 주입, 경로별 판정 일치 |

</div>

## 개발 검토


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 위험 | 처리 기준 |
| --- | --- |
| 같은 판단의 중복 구현 | 판정 정의 위치를 하나로 관리 |
| 공통 코드의 환경 종속 | 포트 주입과 import 검사 |
| 렌더러·파서 이동 후 잔존 경로 | 별칭의 모듈 동일성 확인 |
| 성공 응답과 실제 완료의 혼동 | 산출물 되읽기 후 완료 |

</div>

## 자료·검증 범위


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 항목 | 범위 |
| --- | --- |
| 기준일 | 2026-12-02 |
| 자료 | 실행 단위 지도, AI·문서 처리 표준, 엔진 계약 |
| 코드 대조 | 청킹·import 경계·포트·검사 코드 |
| 미실행 | 전체 서비스 회귀, 운영 환경 시험 |

</div>
