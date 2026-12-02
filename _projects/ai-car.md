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
toc: false
toc_label: "목차"
related_posts: ["yolo", "end2end-learning-for-self-driving-cars", "image-processing-basic"]
cover: "/assets/images/projects/research/car-prototype.png"
---

탑승형 자작 차량에 전자 제어와 주행 보조 센서를 적용한 캡스톤 프로젝트.

{% include portfolio-figure.html image="/assets/images/projects/research/car-prototype.png" title="제작 차량과 컴퓨팅 장치. 최종 결과 보고서 23쪽." kind="보고서·논문 원본 그림" %}

## 목표와 담당 범위


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 항목 | 내용 |
| --- | --- |
| 기간 | 2023년 보고서 기준 |
| 목표 | 차량 제작, 전자 조향·제동, 차선·전방 객체 인식 |
| 담당 기록 | 전기·전자 배선, 기초 제어, 센서 데이터 처리, 소프트웨어 |
| 공동 작업 | 차량 조립·제작 |
| 다른 팀원의 담당 | 차체 역학 해석과 도면 설계 |

</div>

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
| 센서 통합 | 개별 입력 처리 | 전체 센서 퓨전과 제어 통합은 개발 중 |

</div>

## 결과와 자료 기준

최종 보고서 시점에는 수동 주행과 개별 제어를 확인했다. 주행 보조 시스템 전체는 완성되지 않았다. 원본의 완료 범위를 넘어 자율주행 성능이나 안전성을 주장하지 않는다.

자료: 「캡스톤 디자인 2023」 최종 결과 보고서, 11~16쪽·22~27쪽. 도로 장면은 보관 주행 영상의 02:04·04:46·05:54에서 발췌했다. 위치 표시는 설명용이며 인식 성능을 측정한 결과가 아니다.
