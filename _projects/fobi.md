---
layout: "project"
title: "FOBI"
year: 2024
topic: "보행 보조"
stack: ["Python", "PyTorch", "ResNet50", "OpenCV", "PyQt"]
summary: "시각장애인 보행 보조 장치 설계와 영상 기반 방향 분류 실험."
description: "시각장애인 보행 보조 장치 설계와 영상 기반 방향 분류 실험."
order: 3
featured: true
cover: "/assets/images/projects/fobi-video-poster.jpg"
author_profile: false
read_time: false
show_date: false
comments: false
share: false
related: false
toc: true
toc_label: "목차"
related_posts: ["resnet", "yolo-v8-basic", "coco-sequence-data-analysis", "end2end-cnn"]
---


## 개요

카메라·LiDAR 기반 보행 보조 장치와 영상 방향 분류 실험.


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 항목 | 내용 |
| --- | --- |
| 기간 | 2024년 |
| 목표 | 환경 인지 후 이동 방향 전달 |
| 입력 | 보행 영상, 거리, 자세 정보 |
| 판단 | RIGHT, LEFT, GO, STOP |
| 출력 설계 | 손가락 진동, 손목 힘 피드백, 음성 |
| 구현 확인 | 데이터 도구, 모델 학습, 영상 추론, IMU 시각화 |
| 설계 확인 | 센서 결합, 피드백 장치, 전체 장치 연계 |

</div>

## 소개 영상

<video controls preload="metadata" playsinline poster="{{ '/assets/images/projects/fobi-video-poster.jpg' | relative_url }}" class="project-video" aria-label="FOBI 설계 개념 소개 영상. 영어. 1분 53초.">
  <source src="{{ '/assets/videos/fobi-introduction-en.mp4' | relative_url }}" type="video/mp4">
  <a href="{{ '/assets/videos/fobi-introduction-en.mp4' | relative_url }}">영상 파일</a>
</video>


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 구분 | 설명 |
| --- | --- |
| 내용 | 장치 개념과 정보 전달 방식 |
| 언어·길이 | 영어, 약 1분 53초 |
| 성격 | 소개 영상. 실제 보행 성능 시험 영상과 구분. |
| 정보 전달 | 손가락별 진동, 손목 힘 피드백, 음성 설명 |

</div>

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

### 라벨 전달 규칙

<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="라벨 전달 규칙">

| 단계 | 파일명 예시 | 라벨 판독 |
| --- | --- | --- |
| 라벨링 결과 | `frame_RIGHT.jpg` | 마지막 항목 |
| 증강 결과 | `frame_original_RIGHT_0.jpg` | 뒤에서 두 번째 항목 |
| 반전·교환 켬 | `frame_flip_LEFT_0.jpg` | LEFT로 변경 |
| 반전·교환 끔 | `frame_flip_RIGHT_0.jpg` | RIGHT 유지. 의미 검토 필요. |

</div>

## 모델 설정

`e2e_cnn.py`의 설정값이다. 성능 측정값이 아니다.


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 항목 | 값 |
| --- | --- |
| 기반 모델 | ImageNet 사전학습 ResNet50 |
| 입력 | RGB, 224×224 |
| 정규화 평균 | 0.485 / 0.456 / 0.406 |
| 정규화 표준편차 | 0.229 / 0.224 / 0.225 |
| 분류기 | Dropout 0.5 + Linear 4출력 |
| 클래스 순서 | RIGHT=0 / LEFT=1 / GO=2 / STOP=3 |
| 손실 | CrossEntropyLoss |
| 최적화 | AdamW |
| 학습률·weight decay | 0.001 / 0.0001 |
| 배치·epoch | 32 / 10 |
| 학습 대상 | 전체 모델 파라미터 |
| 저장 기준 | 검증 정확도 최고 시점 |

</div>

## 데이터·모델 검토


<div class="manual-table manual-table--wide" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 식별 | 발견 사항 | 영향 | 검증·개선 항목 |
| --- | --- | --- | --- |
| D-01 | 원본은 끝에 라벨. 증강본은 라벨 뒤에 번호 추가. | 학습 입력은 증강본 규칙에 의존 | 단계별 파일명 스키마 검사 |
| D-02 | 반전 시 RIGHT·LEFT 교환 옵션 구현 | 옵션을 끄면 라벨 의미 불일치 가능 | 변환·옵션별 라벨 회귀 검사 |
| D-03 | 프레임 무작위 분할 | 인접 프레임의 평가 집합 유입 | 촬영 시퀀스별 분리 |
| D-04 | 증강본 계보 추적 없음 | 원본·복사본의 집합 혼입 가능 | 분할 후 학습 집합만 증강 |
| M-01 | 학습 코드와 추론 예제의 헤드·체크포인트가 다름 | 가중치 직접 교환 시 구조 불일치 가능 | 모델 구조·전처리·클래스 순서 동시 저장 |
| T-01 | 라벨 사전의 메모리 보관 | 재시작 시 작업 상태 유실 | 결과 파일 기반 복원 |

</div>

위 표는 코드 검토 결과다. 원본 수정·재학습 결과가 아니다.

## IMU 처리


<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 코드 처리 | 의미 | 사용 범위 |
| --- | --- | --- |
| 쿼터니언 누적 | 방향 벡터 회전 | 방향 변화 시각화 |
| 가속도 크기를 이동량으로 사용 | 시간·속도 적분 없음 | 실제 이동 거리로 해석 불가 |
| JSON 필드 표 표시 | 센서값·누락 항목 확인 | 입력 데이터 점검 |

</div>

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

## 자료


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 자료 | 확인 범위 |
| --- | --- |
| 2024년 FOBI 기술 제안서 | 요구사항·센서·피드백 설계 |
| `image_labeling.py` / `image_augmentation.py` / `image_split.py` | 데이터 제작 |
| `e2e_cnn.py` / `test.py` | 학습·추론 |
| `imu_analysis.py` / `json_viewer.py` | IMU 처리 |
| `FOBI_ENG(L).mp4` | 설계 개념 소개 |

</div>

검토 방식: 자료·코드 대조. 재학습·실제 보행 시험 미실행.
