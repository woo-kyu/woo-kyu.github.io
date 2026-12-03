---
layout: "project"
title: "2D 그림 기반 AR 객체 생성"
year: 2022
period: "2022 · 논문·수상 2023"
topic: "컴퓨터 비전"
role: "프로젝트 리드 · 공저자"
status: "2D 외곽선·텍스처·AR 연계 연구"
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
toc: false
toc_label: "목차"
related_posts: ["edge-detection", "filtering-correlation-convolution"]
cover: "/assets/images/projects/research/ar-result.png"
---

2D 그림의 외곽선으로 3D 베이스 모델을 선택하고, 텍스처를 적용하는 AR 연구.

{% include portfolio-figure.html image="/assets/images/projects/research/ar-result.png" title="입력 그림을 이용한 AR 객체 표시 예시. 보관 논문 결과 그림." kind="보고서·논문 원본 그림" %}

## 연구 범위


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 항목 | 내용 |
| --- | --- |
| 개발 | 2022년 |
| 논문 | 2023년 · 장우규·신봉기 |
| 입력 | 사용자가 그린 2D 그림 |
| 방법 | 준비된 3D 모델 중 유사 모델 선택 |
| 출력 | 그림의 텍스처를 적용한 AR 객체 |
| 범위 | 임의의 3D 형상 생성이 아닌 베이스 모델 검색 |

</div>

## 전체 처리

{% include portfolio-figure.html image="/assets/images/projects/research/ar-pipeline.png" title="영상 처리, 모델 분류, 텍스처 적용과 AR 표시의 연결." kind="보고서·논문 원본 그림" %}

<ol class="visual-steps"><li><strong>외곽선 추출</strong>명도 영상의 Canny 검출</li><li><strong>계열 변환</strong>외곽선의 선분 방향·각도 계열 변환</li><li><strong>모델 비교</strong>FastDTW 기반 베이스 모델 측면도 계열 비교</li><li><strong>텍스처 적용</strong>그림 내부 영역 추출·모델 매핑</li><li><strong>AR 표시</strong>서버 처리 객체의 Android 앱 전달</li></ol>

## 외곽선을 비교 가능한 데이터로 변환

{% include portfolio-figure.html image="/assets/images/projects/research/ar-contour-sequence.png" title="외곽선에서 방향 계열을 만드는 예시." kind="보고서·논문 원본 그림" %}

가장 왼쪽 픽셀을 시작점으로 시계방향 선분 구성. 선분 방향의 각도 변환·양자화 후 비교 자료로 사용. 서로 다른 길이의 계열 비교를 위한 FastDTW 선택.

그림 방향·외곽선 품질에 따른 결과 변동 가능성. 형상 생성 품질·모델 선택 품질의 개별 평가 필요.

## 입력과 개인화

<div class="demo-frames">
{% include portfolio-figure.html image="/assets/images/projects/research/ar-drawing.png" title="그림 입력 화면." kind="보고서·논문 원본 그림" %}{% include portfolio-figure.html image="/assets/images/projects/research/ar-color-input.png" title="색상·텍스처 입력 화면." kind="보고서·논문 원본 그림" %}
</div>


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 구성 | 역할 |
| --- | --- |
| OpenCV | 영상 처리와 외곽선 추출 |
| FastDTW | 외곽선 계열의 유사도 비교 |
| Blender 스크립트 | UV 매핑과 객체 처리 자동화 |
| Spring Boot | 서버·클라이언트 연결 |
| Android | 그림 입력과 AR 표시 |

</div>

## 결과와 한계

논문 결과: 베이스 모델 선택과 텍스처 추출·매핑의 개별 수행. 왜곡 없는 정확한 텍스처 매핑은 미완료 기록.


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 검토 항목 | 영향 |
| --- | --- |
| 베이스 모델 집합 | 준비한 형상의 범위 밖에서는 결과 제한 |
| 그림 방향 | 같은 객체라도 비교 계열이 달라질 수 있음 |
| 외곽선 품질 | 내부 선·잡음이 특징에 영향 |
| UV 매핑 | 그림과 표면 대응이 맞지 않으면 왜곡 |

</div>

## 수상 기록

{% include portfolio-recognition.html project="drawing-to-ar" %}

개발 연도: 2022년. 논문·수상 기록: 2023년.

자료: 장우규·신봉기, 「2D 그림에서 3D 객체 변환에 의한 AR 시스템 개발」, 2023년 보관 논문. 그림 출처: 원본 논문의 실험 장면.
