---
layout: "project"
title: "2D 그림 기반 AR 객체 생성"
year: 2023
topic: "컴퓨터 비전"
stack: ["Python", "OpenCV", "FastDTW", "Blender", "Spring Boot", "Android"]
summary: "외곽선으로 베이스 모델을 선택하고 그림의 텍스처를 적용하는 AR 시스템."
description: "외곽선으로 베이스 모델을 선택하고 그림의 텍스처를 적용하는 AR 시스템."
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
related_posts: ["edge-detection", "filtering-correlation-convolution"]
---


## 개요


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 항목 | 내용 |
| --- | --- |
| 연도 | 2023년 |
| 입력 | 사용자가 그린 2D 그림 |
| 방식 | 미리 준비한 3D 베이스 모델 선택 |
| 출력 | 텍스처를 적용한 AR 객체 |
| 구분 | 임의 형상 생성과 다른 모델 검색 방식 |

</div>

## 처리 절차


<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 순서 | 작업 | 도구 |
| --- | --- | --- |
| 1 | 명도 변환·외곽선 검출 | OpenCV·Canny |
| 2 | 외곽선을 방향 계열로 변환 | 영상 처리 코드 |
| 3 | 모델 측면도와 유사도 비교 | FastDTW |
| 4 | 텍스처 적용 | Blender 스크립트·UV 매핑 |
| 5 | 서버 연결·AR 표시 | Spring Boot·Android |

</div>

## 결과·제약


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 항목 | 상태 |
| --- | --- |
| 베이스 모델 선택 | 논문에 결과 제시 |
| 텍스처 추출·매핑 | 분리된 절차로 결과 제시 |
| 왜곡 없는 텍스처 매핑 | 미완료 |
| 평가 변수 | 모델 라이브러리 범위, 그림 방향, 외곽선 형태 |
| 자료 | 장우규·신봉기, 「2D 그림에서 3D 객체 변환에 의한 AR 시스템 개발」, 2023년 |

</div>
