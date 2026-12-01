---
layout: "project"
title: "Anexton Luvo"
year: 2026
topic: "AI 시스템"
stack: ["C#", ".NET", "WPF", "WinForms", "Windows UI Automation"]
summary: "별도 Windows 작업 세션에서 앱을 조작하는 데스크톱 실행기."
description: "별도 Windows 작업 세션에서 앱을 조작하는 데스크톱 실행기."
order: 2
featured: true
author_profile: false
read_time: false
show_date: false
comments: false
share: false
related: false
toc: true
toc_label: "목차"
related_posts: ["linux-process-management", "linux-threading", "data-processing-basic"]
---


## 개요

별도 Windows 세션에서 프로그램을 조작하는 데스크톱 실행기.


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 항목 | 내용 |
| --- | --- |
| 기록 연도 | 2026년 |
| 입력 | 사용자 요청, 파일·폴더 범위, 화면 상태 |
| 실행 | 별도 Windows 작업 세션 |
| 조작 경로 | 문서 도구, UI Automation, 좌표 입력 |
| 제어 | 중단·재개, 사용자 개입, 승인 대기 |
| 결과 | 앱 상태·문서값 되읽기 |
| 기술 | C#, .NET, WPF, WinForms |

</div>

## 구성도

{% include project-diagram.html name="anexton-luvo" title="Anexton Luvo 역할과 실행 경계" %}

## 세션 구분


<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 항목 | 사용자 세션 | AI 작업 세션 |
| --- | --- | --- |
| 화면 | 사용자 앱 | 실행 대상 앱 |
| 입력 | 물리 키보드·마우스 | 자동화 입력 |
| 상태 | 사용자 작업 유지 | 작업별 관찰·실행 |
| 파일 | 같은 계정의 파일 접근 가능 | 허용 범위 확인 후 접근 |
| 앱 메모리 | 현재 앱 상태 | 자동 공유되지 않음 |
| 개입 | 작업 인계 | 입력 중지 후 재관찰 |

</div>

가상 모니터 추가만으로 입력을 분리할 수는 없다. 세션과 입력 경로를 함께 구분한다.

## 역할별 책임


<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 구성 | 책임 | 의존성 기준 |
| --- | --- | --- |
| App | 역할 선택 | 단일 진입점 |
| Manager | 작업 루프·상태·실행 조정 | Runtime·Execution 조립 |
| Host | 세션 유지·보기 창·트레이 | Windows 실행 계층 사용 |
| UI | 요청·설정·상태 화면 | 계약 모델 사용 |
| Desk | 작업 세션의 도구 실행 | 대상 앱과 같은 세션 |
| Setup | 환경 설정·진단 | 설치·실행 상태 확인 |
| Contracts | 작업·단계·메시지 | OS 구현에 독립 |
| Runtime | 실행 규칙·엔진 어댑터 | Execution 직접 참조 금지 |
| Execution | 세션·캡처·입력·UIA·COM | OS 호출 집중 |

</div>

## 실행 절차


<div class="manual-table manual-table--wide" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 순서 | 작업 | 실행 전 확인 | 실행 후 확인 |
| --- | --- | --- | --- |
| 1 | 요청 접수 | 파일·폴더 범위 | 작업 상태 생성 |
| 2 | 화면 관찰 | 세션·대상 창 | 관찰 식별자 |
| 3 | 다음 동작 판단 | 도구·지원 계약 | 실행할 동작 |
| 4 | 대상 확인 | 창·요소·승인·개입 | 실행 가능 여부 |
| 5 | 도구 실행 | 같은 세션·대상 | 도구 결과 |
| 6 | 되읽기 | 문서·화면 접근 | 요청값과 실제 값 |
| 7 | 완료 판정 | 필수 결과 확보 | 완료·미확인 구분 |

</div>

## 조작 경로 선택


<div class="manual-table manual-table--wide" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 경로 | 대상 | 확인 항목 | 제약 |
| --- | --- | --- | --- |
| 문서 도구 | 셀·범위·문서 구조 | 값·수식·대상 문서 | 앱별 지원 필요 |
| UI Automation | 접근성 요소 | 이름·역할·활성 상태 | 앱별 정보 차이 |
| 좌표 입력 | 구조로 읽기 어려운 화면 | 창 위치·전경·캡처 시점 | 화면 변경에 민감 |

</div>

이전 화면의 좌표를 새 화면에 재사용하지 않는다.

## 관찰과 실행 사이의 상태 변화


<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 상태 | 실행 조건 | 불일치 처리 |
| --- | --- | --- |
| 요소 참조 | 같은 관찰에 속함 | 요소 목록 다시 읽기 |
| 대상 창 | 위치·전경 일치 | 새 화면 관찰 |
| 요소 상태 | 이름·역할·활성 상태 일치 | 대상 재선택 |
| 사용자 개입 | 자동 입력 가능 | 입력 중지 |
| 실행 결과 | 성공·실패 확인 가능 | 미확인 상태 반환 |

</div>

요소 번호는 영구 ID가 아니다. 관찰과 연결해 사용한다.

## 사례: 한글 입력의 완료 오판

2026-10-28 측정 기록 기준.


<div class="manual-table manual-table--wide" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 구분 | 기대 | 관찰 | 판정 |
| --- | --- | --- | --- |
| 새 메모장 작업 | 요청한 한글 본문 | 입력 도구 성공. 실제 글자 불일치. | 잘못된 완료 보고 |
| Win32 EDIT 대조군 | 3문자열 × 4조건 | 12회, 불일치 0회 | 해당 대조군에서 미재현 |
| 새 메모장 대조군 | 같은 입력 경로 비교 | 시험 미완료 | 원인 확정 불가 |

</div>

### 검증 절차


<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 순서 | 검사 | 합격 조건 |
| --- | --- | --- |
| 1 | 입력 이벤트 | 호출 결과 확인 |
| 2 | 앱의 실제 본문 | 요청 문자열과 일치 |
| 3 | 저장 결과 | 다시 읽은 값과 일치 |
| 4 | 대상 환경 | 앱·컨트롤·입력기 기록 |
| 5 | 완료 상태 | 미확인 결과 없음 |

</div>

이 기록은 당시 빌드의 결과다. 현재 판의 상태와 구분한다.

## 문서 되읽기


<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 대상 | 구분할 값 | 확인 방법 |
| --- | --- | --- |
| Excel 셀 | 저장값·표시값 | 대상 셀 다시 읽기 |
| 수식 | 식·계산 결과 | 수식과 값 각각 검사 |
| 양식 | 입력값·대상 필드 | 목표 칸 확인 |
| 파일 | 생성 성공·내용 일치 | 저장 후 재열기 |

</div>

파일 저장이나 완료 문구만으로 내용 검사를 대신하지 않는다.

## 엔진과 PC의 책임


<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 항목 | 엔진 | PC 실행기 |
| --- | --- | --- |
| 판단 | 다음 단계·도구 선택 | 실행 상태 제공 |
| 접근 | 필요한 자료 요청 | 파일·화면 범위 확인 |
| 승인 | 조건 전달 | 실제 승인 상태 판정 |
| 실행 | 호출 생성 | 앱 조작 |
| 결과 | 해석·후속 판단 | 되읽기·관찰 |

</div>

### 오류 구분


<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 오류군 | 의미 | 후속 처리 |
| --- | --- | --- |
| 계약 불일치 | 버전·필드·기능 차이 | 실행 중지·계약 확인 |
| 환경 문제 | 세션·앱·연결 미준비 | 진단 후 재시도 |
| 실행 실패 | 동작 수행 실패 | 대상과 입력 재확인 |
| 결과 미확인 | 수행 후 상태 불명 | 추가 되읽기 |
| 사용자 개입 | 직접 조작 중 | 자동 입력 중지·재개 시 관찰 |

</div>

## 검사 구성


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 검사군 | 대상 |
| --- | --- |
| 런타임 | 범위·승인·상태 전이·엔진 계약 |
| 실행 계층 | 세션·캡처·입력·도구 결과 |
| 문서 | 셀·수식·양식 되읽기 |
| 실기기 | 입력기·사용자 개입·연결 복구 |
| 통합 | 엔진 요청부터 실제 결과 확인까지 |

</div>

자동 검사와 실제 앱 시험은 별도로 수행한다.

## 자료·검증 범위


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 항목 | 범위 |
| --- | --- |
| 기준일 | 2026-12-02 |
| 자료 | 역할별 구조, 세션 측정, 한글 입력 기록 |
| 코드 대조 | 실행 계층, 요소 참조, 되읽기·승인 검사 |
| 미실행 | 사용자 PC 세션·업무 앱의 새 실기기 시험 |

</div>
