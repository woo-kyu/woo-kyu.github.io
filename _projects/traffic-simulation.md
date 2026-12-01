---
layout: "project"
title: "교차로 교통 시뮬레이션"
year: 2025
topic: "시뮬레이션"
stack: ["Python", "Pygame"]
summary: "차선·차량·신호등의 상태를 분리한 교차로 시뮬레이션."
description: "차선·차량·신호등의 상태를 분리한 교차로 시뮬레이션."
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
related_posts: ["python-functions-map", "numpy-basic"]
---


## 개요


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 항목 | 내용 |
| --- | --- |
| 연도 | 2025년 |
| 목적 | 사거리 차량·신호 상태 시뮬레이션 |
| 기술 | Python, Pygame |
| 방식 | 규칙 기반 제어 |
| AI 학습 | 보관 코드에서 학습 결과 미확인 |

</div>

## 객체 구성


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 객체 | 책임 |
| --- | --- |
| Road·Lane | 도로·방향·차량 목록 |
| Car | 위치·속도·앞차 간격·정지 |
| TrafficSignal | 신호 상태·화면 표시 |
| SystemButton | 신호 변경·종료 |
| SimulationScreen | 시뮬레이션 화면 |

</div>

## 제어 규칙


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 조건 | 동작 |
| --- | --- |
| 앞차 접근 | 속도 감소 |
| 앞차 정지 | 정지 |
| 빨간 신호 접근 | 다음 위치와 정지선 비교 |
| 차량 생성 | 무작위 간격·속도 |
| 사용자 버튼 | 방향별 신호 변경 |

</div>

## 검토


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 항목 | 추가 검증 |
| --- | --- |
| 단위 | 픽셀·프레임과 실제 거리·시간 환산 |
| 시간 | 프레임률 변화에도 이동량 일치 |
| 신호 | 상충 방향 동시 통과 방지 |
| 평가 | 대기시간·통과량 측정 |
| 자료 | 2025년 `Traffic Control AI/ver1` |

</div>
