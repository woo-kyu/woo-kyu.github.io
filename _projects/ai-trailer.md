---
layout: "project"
title: "RC 차량 제어"
year: 2024
topic: "임베디드"
stack: ["Python", "Raspberry Pi", "GPIO", "Picamera2", "Tkinter"]
summary: "GPIO 기반 구동·조향과 카메라 입력을 다루는 차량 제어 프로토타입."
description: "GPIO 기반 구동·조향과 카메라 입력을 다루는 차량 제어 프로토타입."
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
related_posts: ["linux-threading", "image-processing-basic"]
---


## 개요


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 항목 | 내용 |
| --- | --- |
| 연도 | 2024년 |
| 목적 | RC 차량의 구동·조향·카메라 처리 |
| 기술 | Raspberry Pi, Python, GPIO, Picamera2, Tkinter |
| 상태 | 수동 제어·모듈화 프로토타입 |

</div>

## 구성


<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 모듈 | 기능 | 자료 상태 |
| --- | --- | --- |
| 초기 제어 코드 | PWM 구동·조향, GUI 버튼 | 구현 코드 |
| 카메라 | 입력·영상 처리 | 관련 코드 |
| body_controller | 차체 제어 분리 | 후속 구조 |
| cv_process | 영상 처리 분리 | 후속 구조 |
| sensor_process | 센서 처리 분리 | 후속 구조 |
| 후속 main | 통합 진입점 | 실행 본문 비어 있음 |

</div>

## 검토


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 항목 | 확인 기준 |
| --- | --- |
| 종료 | PWM·GPIO 정리 |
| 장애 | 비정상 종료 시 정지 상태 |
| 동시성 | GUI·영상 처리가 제어 주기를 막지 않음 |
| 자료 | 2024년 `Ai_Trailer/source`·`sourceV3` |

</div>
