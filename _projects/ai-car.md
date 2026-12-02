---
layout: "project"
title: "주행 보조 차량"
year: 2023
period: "2023–2024 자료"
topic: "컴퓨터 비전"
role: "전기·전자·센서 처리·소프트웨어"
status: "실차·축소형 차량 제작과 개별 기능 실험"
stack: ["Python", "Jetson Xavier", "LaneNet", "YOLOv5", "LiDAR·카메라·초음파"]
summary: "AI Trailer 축소형 시험차와 탑승형 차량의 센서·전자 제어·영상 인식."
description: "AI Trailer 프로토타입의 센서 융합과 탑승형 차량의 조향·제동·영상 인식 실험."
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
related_posts: ["yolo", "end2end-learning-for-self-driving-cars", "image-processing-basic"]
cover: "/assets/images/projects/research/car-prototype.png"
---

축소형 AI Trailer에서 센서와 제어를 시험하고, 탑승형 자작 차량에서 전자 조향·제동과 영상 인식을 다룬 프로젝트.

<nav class="case-nav" aria-label="주행 보조 차량 문서"><a href="#ai-trailer-프로토타입">프로토타입</a><a href="#차량과-전자-제어">실차</a><a href="#인식과-제어의-연결">모델·제어</a><a href="#정지선중앙선횡단보도">도로 장면</a><a href="#수상-기록">수상</a></nav>

{% include portfolio-figure.html image="/assets/images/projects/research/car-prototype.png" title="제작 차량과 컴퓨팅 장치. 최종 결과 보고서 23쪽." kind="보고서·논문 원본 그림" %}

## 목표와 담당 범위


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 항목 | 내용 |
| --- | --- |
| 자료 범위 | 실차 보고서 2023년 · AI Trailer 보관 자료 2024년 |
| 목표 | 차량 제작, 전자 조향·제동, 차선·전방 객체 인식 |
| 담당 기록 | 전기·전자 배선, 기초 제어, 센서 데이터 처리, 소프트웨어 |
| 공동 작업 | 차량 조립·제작 |
| 다른 팀원의 담당 | 차체 역학 해석과 도면 설계 |

</div>

## AI Trailer 프로토타입

실차 적용 전 기능을 시험하기 위한 축소형 차량이다. 카메라·LiDAR·초음파 입력을 함께 사용하고, 모터 제어와 영상 취득을 시험했다. 보관 자료의 연도는 실험 순서를 뜻하지 않는다.

{% include portfolio-figure.html image="/assets/images/projects/research/trailer-chassis.webp" title="AI Trailer 축소형 차체. 실제 제작 사진." kind="제작 사진" %}

{% include project-diagram.html name="car-sensor-fusion" title="센서별 역할과 차량 제어의 연결. 공개 범위의 기능 구성도." %}

<div class="demo-frames">
{% include portfolio-figure.html image="/assets/images/projects/research/trailer-lidar.webp" title="차체 전면의 LiDAR와 구동부." kind="제작 사진" %}
{% include portfolio-figure.html image="/assets/images/projects/research/trailer-electronics.webp" title="상부 전자 장치와 배선." kind="제작 사진" %}
</div>

<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="프로토타입 센서 역할">

| 입력 | 제공 정보 | 다른 센서와의 관계 |
| --- | --- | --- |
| LiDAR | 주변 물체의 거리·방향 | 영상에서 보이는 대상의 공간 정보 보완 |
| 카메라 | 차선·객체의 시각 정보 | 거리 정보에 대상의 의미 추가 |
| 초음파 | 근거리 장애물 거리 | 차체 가까운 영역의 거리 보완 |
| 제어 입력 | 전진·후진·정지·조향 | 센서 입력과 구동 출력을 단계별 시험 |

</div>

### 프로토타입 구현

<ol class="visual-steps"><li><strong>장치 연결</strong>LiDAR 연결·상태 확인 후 스캔을 취득한다.</li><li><strong>영상 처리</strong>카메라 프레임에 평활화·명도 변환·Canny 처리를 적용한다.</li><li><strong>구동 제어</strong>GPIO·PWM으로 모터와 조향 출력을 제어한다.</li><li><strong>정지·종료</strong>전체 정지와 장치 연결 해제를 별도 처리한다.</li></ol>

초기 제어 화면은 카메라 영상과 수동 구동을 함께 다뤘다. 후속 코드는 차체 제어·영상 처리·센서 입력을 모듈로 분리했다. 보관 코드는 개별 모듈 중심이며, 완성된 통합 자율주행 실행본의 근거로 사용하지 않는다.

<div class="case-grid"><section class="case-panel"><h3>축소형에서 확인</h3><p>센서 입력, 카메라 영상, GPIO·PWM 구동, 장치 초기화·종료 구조.</p></section><section class="case-panel"><h3>실차에서 다시 확인</h3><p>조향 토크, 제동 후 복귀, 센서 배치, 차체 진동과 주행 조건.</p></section></div>

## 차량과 전자 제어

{% include portfolio-figure.html image="/assets/images/projects/research/car-hardware.png" title="차량의 기계·전자 구성. 최종 결과 보고서 11쪽." kind="보고서·논문 원본 그림" %}


<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 계통 | 구성 | 확인된 작업 |
| --- | --- | --- |
| 연산 | Jetson Xavier | 센서·영상 데이터 처리 |
| 조향 | 스텝모터, 위치 센서 | 조향 기어 연결, 수동 신호 제어 |
| 제동 | 유압 피스톤, 솔레노이드 | 전자 비상 제동, 복귀 구조 수정 |
| 데이터 | LiDAR, 카메라, GPS, 초음파 | 개별 입력 취득·시계열 정형화 |
| 화면 | 대시보드·임베디드 제어 | 기본 데이터 표시와 사용자 제어 |

</div>

보고서에는 수동 운행 가능한 차량 제작과 교내 주행·내구 시험이 기록되어 있다. 자동 제어 전체의 검증과는 구분한다.

## 인식과 제어의 연결

<div class="manual-table manual-table--wide" markdown="1" tabindex="0" role="region" aria-label="인식 모델과 제어 연결">

| 단계 | 입력 → 출력 | 구현 내용 | 확인할 오류 |
| --- | --- | --- | --- |
| 차선 | 영상 → 차선 위치 | 사전학습 LaneNet 사용 | 차선 손실·다중 검출 |
| 조향 | 차선 위치 → 조향 기준 | 기준 지점과 좌우 차선 간격 비교 | 불안정한 검출에 따른 조향 요동 |
| 객체 | 영상 → 객체 영역 | YOLOv5 nano 사전학습 모델 | 주행과 무관한 객체의 오탐 |
| 제동 판단 | 객체 위치·지속 → 제동 요청 | 지정 구간 체류 조건 사용 | 불필요한 제동·검출 누락 |
| 구동 | 제어 요청 → 물리 동작 | 모터·솔레노이드 연결 | 토크 부족·제동 복귀 지연 |

</div>

인식, 판단, 물리 구동을 나누어 검토했다. 프레임 안에서 객체를 찾는 것만으로 차량이 안전하게 정지하는 것은 아니다. 모델 학습값, 상세 제어 조건과 구동 설정은 공개하지 않는다.

## 차선 인식과 조향

### 정지선·중앙선·횡단보도

보관 주행 영상의 표식 영역을 색상 마스크와 검출 박스 형식으로 표시했다. 정지선은 STOP_LINE, 중앙선은 CENTER_LINE, 횡단보도는 CROSSWALK로 구분한다. 이 표시는 설명용 시각화이며 당시 모델의 검출 결과와는 구분한다.

{% include road-scene.html name="stop-line" image="/assets/images/projects/research/car-stop-line.webp" label="정지선" time="02:04" %}

{% include road-scene.html name="center-line" image="/assets/images/projects/research/car-center-line.webp" label="중앙선" time="04:46" %}

{% include road-scene.html name="crosswalk" image="/assets/images/projects/research/car-crosswalk-0554.webp" label="횡단보도" time="05:54" %}

### 차선 인식 실험


<ol class="visual-steps"><li><strong>영상 취득</strong>카메라로 진행 방향의 차선을 읽는다.</li><li><strong>차선 검출</strong>사전학습 LaneNet으로 차선을 검출한다.</li><li><strong>조향 계산</strong>기준 지점과 양쪽 차선의 간격을 비교한다.</li><li><strong>예외 처리</strong>차선을 잃거나 검출이 불안정하면 조향 권한을 해제한다.</li></ol>

자체 수집 영상은 진동·조광·카메라 편차가 컸다. 보고서는 자체 학습보다 사전학습 모델의 결과가 나았다고 기록한다. 다중 차선과 이물질 오검출에서는 조향 불안정이 남았다.

## 전방 객체와 제동

YOLOv5 nano의 사전학습 모델로 전방 객체를 탐지했다. 지정 구간에 일정 시간 머문 객체를 위험 대상으로 처리했다. 주행과 관계없는 객체에도 반응하는 오탐이 있어 조건 조정이 필요했다.

## 문제와 보완


<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 문제 | 관찰·원인 | 처리·남은 과제 |
| --- | --- | --- |
| 조향 토크 부족 | 전자 조향은 동작. 실제 구동 토크 부족. | 모터 교체 필요 |
| 제동 후 복귀 | 피스톤 복귀 전 재주행 불가 | 복귀 구동 구조 추가 |
| 차선 손실 | 다중 검출과 조향 요동 | 조건부 권한 해제. 근본 해결 미완료. |
| 영상 품질 | 진동·날씨·카메라 편차 | 수집 조건·학습 자료 재설계 |
| 실차 센서 통합 | 개별 입력 처리 | 실차 전체의 센서·제어 통합 검증 미완료 |

</div>

## 결과와 자료 기준

최종 보고서 시점에는 수동 주행과 개별 제어를 확인했다. 주행 보조 시스템 전체는 완성되지 않았다. 원본의 완료 범위를 넘어 자율주행 성능이나 안전성을 주장하지 않는다.

## 수상 기록

{% include portfolio-recognition.html project="ai-car" kind="수상" %}

혁신상의 출품작은 「자율주행 자동차 교육키트」다. 수상 기록과 실차의 주행 성능 검증은 별개다.

## 연수·발표

{% include portfolio-recognition.html project="ai-car" kind="연수" %}

## 자료

「캡스톤 디자인 2023」 최종 결과 보고서 11~16쪽·22~27쪽, AI Trailer 제작 사진·제어 및 센서 모듈, 수상 증빙을 대조했다. 도로 장면은 보관 주행 영상의 02:04·04:46·05:54에서 발췌했다. 위치 표시는 설명용이며 인식 성능을 측정한 결과가 아니다.
