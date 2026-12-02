---
layout: "project"
title: "FOBI"
year: 2024
topic: "보행 보조"
role: "4인 팀 기술 리드 · 센서·영상·피드백"
status: "장치 시제품·영상 분류 실험"
stack: ["Python", "PyTorch", "ResNet50", "OpenCV", "PyQt"]
summary: "시각장애인 보행 보조 장치 설계와 영상 기반 방향 분류 실험."
description: "시각장애인 보행 보조 장치 설계와 영상 기반 방향 분류 실험."
order: 3
featured: true
cover: "/assets/images/activities/fobi-festival-2024.webp"
cover_position: "50% 100%"
author_profile: false
read_time: false
show_date: false
comments: false
share: false
related: false
toc: false
toc_label: "목차"
related_posts: ["resnet", "yolo-v8-basic", "coco-sequence-data-analysis", "end2end-cnn"]
---


<nav class="case-nav" aria-label="FOBI 문서"><a href="#개요">시제품</a><a href="#구성도">구성</a><a href="#영상-분류-실험">모델</a><a href="#검증-상태">확인 범위</a><a href="#활동-기록">수상·활동</a></nav>

## 개요

카메라·LiDAR 기반 보행 보조 장치와 영상 방향 분류 실험.

{% include recognition-summary.html project="fobi" limit=3 compact=true %}

<div class="fobi-overview" markdown="1">
<div>{% include portfolio-figure.html image="/assets/images/activities/fobi-festival-2024.webp" title="전시 부스의 시제품과 화면. 보관 사진." kind="시제품·전시 사진" %}</div>

<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 항목 | 내용 |
| --- | --- |
| 기간 | 2024년 |
| 역할 | 4인 팀의 기술 개발·구현 리드 · 이력서 기준 |
| 목표 | 환경 인지 후 이동 방향 전달 |
| 입력 | 보행 영상, 거리, 자세 정보 |
| 판단 | RIGHT, LEFT, GO, STOP |
| 출력 설계 | 손가락 진동, 손목 힘 피드백, 음성 |
| 구현 확인 | 데이터 도구, 모델 학습, 영상 추론, IMU 시각화 |
| 설계 확인 | 센서 결합, 피드백 장치, 전체 장치 연계 |

</div>
</div>

## 소개 영상

<video id="fobi-introduction" width="1920" height="1080" controls preload="metadata" playsinline poster="{{ '/assets/images/projects/fobi-video-poster.jpg' | relative_url }}" class="project-video" aria-label="FOBI 설계 개념 소개 영상. 영어. 1분 53초.">
  <source src="{{ '/assets/videos/fobi-introduction-en.mp4' | relative_url }}" type="video/mp4">
  <a href="{{ '/assets/videos/fobi-introduction-en.mp4' | relative_url }}">영상 파일</a>
</video>
<div class="video-chapters" aria-label="FOBI 소개 장면"><button type="button" data-video-target="fobi-introduction" data-video-chapter="12">0:12 장치 개요</button><button type="button" data-video-target="fobi-introduction" data-video-chapter="70">1:10 피드백</button><button type="button" data-video-target="fobi-introduction" data-video-chapter="90">1:30 인지 대상</button></div>



<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 구분 | 설명 |
| --- | --- |
| 내용 | 장치 개념과 정보 전달 방식 |
| 언어·길이 | 영어, 약 1분 53초 |
| 성격 | 소개 영상. 실제 보행 성능 시험 영상과 구분. |
| 정보 전달 | 손가락별 진동, 손목 힘 피드백, 음성 설명 |

</div>

## 장치가 전달하는 정보

<div class="demo-frames">
{% include portfolio-figure.html image="/assets/images/projects/fobi-feedback.webp" title="진동·손목 피드백·음성을 조합하는 전달 방식." kind="소개 영상의 설계 개념" %}
{% include portfolio-figure.html image="/assets/images/projects/fobi-scene.webp" title="장애물·지형·신호등 등 인지 대상의 구분." kind="소개 영상의 설계 개념" %}
</div>

그림은 제안한 사용 방식이다. 실제 제작 장치나 보행 시험 결과를 나타내지 않는다.

## 구성도

{% include project-diagram.html name="fobi" title="FOBI 영상 방향 분류와 장치 연계" %}


<div class="manual-table manual-table--wide" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 계통 | 구성 | 기능 | 자료 상태 |
| --- | --- | --- | --- |
| 수집 | 카메라·LiDAR·IMU | 영상·거리·자세 취득 | 시스템 설계 |
| 객체 인지 | YOLOv8·ROS | 장애물·신호등·지형 인지 | 제안서의 인지 계통 |
| 방향 분류 | ResNet50 | 좌·우·이동·정지 분류 | 학습·추론 코드 |
| 피드백 | 진동·회전 디스크 | 방향·환경 정보 전달 | 형상·구동 개념 |

</div>

객체 탐지와 방향 분류는 별도 모델이다. 두 모델의 정확도를 혼용하지 않는다.

## 사용자 요구

2024년 5월 인터뷰 기록에서 추출한 요구다.


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 관찰 항목 | 설계 요구 |
| --- | --- |
| 반복 진동의 피로 | 손가락별 출력과 패턴 분리 |
| 방향·거리 표현의 어려움 | 방향을 구분하는 피드백 |
| 버스 번호·표지판 확인 | 물체·문자 정보의 음성 출력 |
| 낯선 환경의 보행 | 센서 인지와 장치 출력의 통합 검증 |

</div>

사용 의향과 보행 안전성은 별도 평가 항목이다.

## 데이터 제작 절차


<div class="manual-table manual-table--wide" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 단계 | 도구 | 작업 | 출력 |
| --- | --- | --- | --- |
| 1 | 라벨링 GUI | 방향키로 4개 라벨 지정 | 라벨이 포함된 파일명 |
| 2 | 증강 GUI | 크기·반전·회전·밝기·대비·노이즈·라벨 교환 지정 | 증강 영상 |
| 3 | 분할 GUI | 학습·시험·검증 비율 입력 | train·test·val 폴더 |
| 4 | 학습 코드 | 입력 변환과 모델 학습 | 모델 state_dict |
| 5 | 추론 GUI | 동영상 프레임별 분류 | 방향·점수·프레임 표시 |

</div>

### 도구별 기능


<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 도구 | 확인된 기능 | 제약 |
| --- | --- | --- |
| 라벨링 | 이전·다음 영상, 방향키 입력, 스페이스 확정 옵션 | 작업 상태는 메모리 사전 |
| 증강 | GUI 옵션·강도·생성 개수·라벨 교환 지정 | 라벨 교환을 끄면 반전 후 의미 불일치 가능 |
| 분할 | 비율 합계 검사, 무작위 분할, 파일 이동 | 시퀀스 단위 분리 없음 |
| 추론 | 일시정지, 이전·다음 프레임, 클래스 점수 | 장치 전체 지연 측정과 구분 |

</div>

## 영상 분류 실험

`ResNet50` 기반 영상 분류 실험이다. 오른쪽·왼쪽·이동·정지의 네 결과를 다룬다. 모델 설정값과 성능 측정값은 구분한다.

<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="영상 분류 실험 범위">

| 구분 | 내용 | 확인 범위 |
| --- | --- | --- |
| 입력 | 보행 영상의 프레임 | 데이터 제작·추론 도구 |
| 출력 | RIGHT / LEFT / GO / STOP | 방향별 분류 결과 표시 |
| 학습 | PyTorch 기반 영상 분류 | 학습 코드와 모델 저장 |
| 확인 화면 | 프레임 이동, 일시정지, 분류 점수 | 영상 단위 결과 점검 |
| 미확인 | 실제 보행 안전성과 통합 장치 성능 | 별도 실험 필요 |

</div>

## 데이터와 결과를 확인할 기준

<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="데이터와 결과 확인 기준">

| 확인 항목 | 필요한 이유 |
| --- | --- |
| 변환 후 라벨 | 영상 반전 뒤 좌우 의미가 맞는지 확인 |
| 촬영 구간 분리 | 비슷한 인접 프레임이 학습·평가에 함께 들어가지 않도록 확인 |
| 원본과 증강본 | 같은 원본의 복사본이 평가에 섞이지 않도록 확인 |
| 학습과 추론 조건 | 같은 기준으로 입력과 결과를 해석하는지 확인 |
| STOP 결과 | 정지해야 할 장면을 놓치는 오류 별도 확인 |

</div>

이 표는 검토 항목이다. 재학습이나 실제 보행 시험의 통과 결과가 아니다. 세부 구현과 학습 설정은 공개하지 않는다.

## 자세 정보 시각화

IMU 입력으로 방향 변화를 확인하는 도구를 만들었다. 영상과 다른 센서의 정보를 함께 살펴보기 위한 구성이다. 화면의 움직임을 실제 이동 거리나 위치 정확도로 해석하지 않는다.

## 검증 상태


<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 항목 | 상태 | 판정 근거 |
| --- | --- | --- |
| 데이터 도구 | 코드 확인 | 라벨링·증강·분할 구현 |
| 학습·추론 | 코드 확인 | ResNet50과 영상 GUI |
| 최종 정확도·혼동행렬 | 미확인 | 확정 가능한 실행 기록 없음 |
| STOP 미검출률 | 미확인 | 별도 평가 필요 |
| 실제 보행·충돌 회피 | 미확인 | 통합 보행 시험 필요 |
| 장치 전체 지연 | 미확인 | 센서부터 물리 출력까지 측정 필요 |

</div>

## 활동 기록

{% include portfolio-recognition.html project="fobi" skip_image="/assets/images/activities/fobi-festival-2024.webp" %}

## 자료


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 자료 | 확인 범위 |
| --- | --- |
| 2024년 FOBI 기술 제안서 | 요구사항·센서·피드백 설계 |
| 데이터 제작 도구 | 라벨링·증강·분할 |
| 영상 분류 실험 자료 | 학습·추론 구성 |
| 센서 시각화 도구 | 자세 정보 확인 |
| 영어 소개 영상 | 설계 개념 소개 |

</div>

검토 방식: 자료·코드 대조. 재학습·실제 보행 시험 미실행.
