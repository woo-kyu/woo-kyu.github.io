---
layout: "project"
title: "주행 보조 차량"
year: 2023
topic: "컴퓨터 비전"
stack: ["Python", "Jetson Xavier", "LaneNet", "YOLOv5", "센서 제어"]
summary: "탑승형 차량의 전자 제어와 차선·전방 객체 인식 실험."
description: "탑승형 차량의 전자 제어와 차선·전방 객체 인식 실험."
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
related_posts: ["yolo", "end2end-learning-for-self-driving-cars", "image-processing-basic"]
---


## 개요


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 항목 | 내용 |
| --- | --- |
| 연도 | 2023년 |
| 과제 | 탑승형 자작 차량의 주행 보조 시스템 |
| 개발 범위 | 전자 제어, 센서 처리, 차선·객체 인식 |
| 팀 분담 | 차체 역학 해석·도면은 다른 팀원 담당. 조립은 공동 수행. |
| 담당 기록 | 배선·전자 제어·센서 데이터·소프트웨어 참여 |

</div>

## 시스템


<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 계통 | 구성 | 기능 |
| --- | --- | --- |
| 연산 | Jetson Xavier | 센서·영상 데이터 처리 |
| 조향 | 스텝모터·위치 센서 | 조향 신호 제어 |
| 제동 | 유압 피스톤·솔레노이드 | 전자 비상 제동 |
| 차선 | LaneNet | 차선 검출·조향값 계산 |
| 객체 | YOLOv5 nano | 전방 객체 검출 |
| 센서 | LiDAR·카메라·GPS·초음파 | 개별 수집·정형화 |

</div>

## 결과

최종 보고서 기준.


<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 항목 | 확인된 결과 | 남은 과제 |
| --- | --- | --- |
| 차량 | 수동 운행·교내 주행·내구 시험 기록 | 자동 제어와 구분 |
| 전자 제어 | 제어 모듈·대시보드 구현 | 통합 안정성 |
| 조향 | 수동 신호로 전자 조향 확인 | 모터 토크 부족·교체 |
| 제동 | 스위치 제어·피스톤 복귀 구조 수정 | 반복 동작 검증 |
| 차선 | 사전학습 모델 기반 조향 구현 | 차선 손실 시 불안정 |
| 전방 객체 | 구간·시간 조건 기반 제동 | 주행 무관 객체 오탐 |
| 센서 통합 | 개별 데이터 처리 | 전체 센서 퓨전 미완료 |

</div>

## 문제 분석


<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 문제 | 원인·관찰 | 대응 |
| --- | --- | --- |
| 자체 학습 품질 | 진동·조광·카메라 편차 | 사전학습 모델 사용 |
| 차선 손실 | 다중 검출·오검출·조향 요동 | 조건부 조향 권한 해제. 근본 해결 미완료. |
| 제동 복귀 | 피스톤 복귀 전 재주행 불가 | 복귀 구동 구조 추가 |

</div>

## 자료

「캡스톤 디자인 2023」 최종 결과 보고서, 11~16쪽·22~27쪽.
