---
layout: "project"
title: "RMED 원격 통신 실습"
year: 2024
topic: "네트워크"
stack: ["Java", "Swing", "Socket"]
summary: "클라이언트·담당자·서버 사이의 이미지 전송과 대기열 처리 실습."
description: "클라이언트·담당자·서버 사이의 이미지 전송과 대기열 처리 실습."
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
related_posts: ["linux-process-management", "linux-threading"]
---


## 개요


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 항목 | 내용 |
| --- | --- |
| 연도 | 2024년 |
| 구분 | Java 통신·GUI 리팩터링 실습 |
| 예시 | 원격 진료 형태의 클라이언트·담당자·서버 |
| 범위 | 이미지 전송, 펜 입력, 대기열, 상태 화면 |
| 운영 여부 | 실제 환자 서비스 운영 자료 아님 |

</div>

## 모듈


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 구성 | 기능 |
| --- | --- |
| Client | 이미지 전송·입력·대기 표시 |
| Doctor | 요청 처리·이미지·펜 입력 |
| Server | 소켓 연결·대기열·상태 |
| Scheduler | 일정·시간 표시 |

</div>

## 검토


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 항목 | 기준 |
| --- | --- |
| GUI | 네트워크 대기와 Swing 이벤트 처리 분리 |
| 통신 | 연결 종료·수신 실패 처리 |
| 이미지 | 크기·형식 검사 |
| 저작 범위 | 전체 최초 설계로 주장하지 않음 |
| 자료 | RemoteClinicClient·RemoteClinicDoc·RemoteMedClinicServer·DocScheduler |

</div>
