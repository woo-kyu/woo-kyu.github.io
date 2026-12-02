---
layout: "project"
title: "Food2Vec 음식 추천"
year: 2023
topic: "머신러닝"
role: "공저자 · 개인별 구현 분담은 논문에 미기재"
status: "공동 연구·논문 발표"
stack: ["Word2Vec", "Food2Vec", "t-SNE"]
summary: "식재료의 벡터 표현으로 유사 재료와 음식을 찾는 공동 연구."
description: "식재료의 벡터 표현으로 유사 재료와 음식을 찾는 공동 연구."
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
related_posts: ["clustering", "t-sne", "dimension-reduction"]
cover: "/assets/images/projects/research/food-tsne.png"
---

식재료를 벡터로 표현하고 유사 재료와 음식을 찾는 공동 연구.

{% include portfolio-figure.html image="/assets/images/projects/research/food-pipeline.png" title="재료·음식·영양정보와 추천 결과의 연결." kind="보고서·논문 원본 그림" %}

## 연구 범위


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 항목 | 내용 |
| --- | --- |
| 연도 | 2023년 |
| 저자 | 모예송·이태호·장우규·신봉기 |
| 참여 | 공저자. 개인별 구현 분담은 보관 논문에서 구분되지 않음. |
| 입력 | 재료 목록, 음식명, 영양정보 |
| 모델 | Word2Vec·Food2Vec |
| 출력 | 유사 재료, 추천 음식, 연결된 영양정보 |

</div>

## 처리 절차

<ol class="visual-steps"><li><strong>자료 정리</strong>음식·재료·영양정보를 연결한다. 재료 정보가 불완전한 항목은 제외한다.</li><li><strong>재료 표현</strong>재료명을 Word2Vec으로 벡터화한다.</li><li><strong>음식 표현</strong>재료 벡터를 조합해 Food2Vec 음식 표현을 만든다.</li><li><strong>추천</strong>입력 재료와 후보의 관계를 비교하고 음식·영양정보를 제시한다.</li></ol>

## 데이터 처리


<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 항목 | 논문 기록 | 검토 사항 |
| --- | --- | --- |
| 음식 이름 | 38,192개 | 전처리 후 평가 범위와 구분 |
| 영양소 | 12종 | 에너지·탄수화물·단백질 등 |
| 불완전한 재료 정보 | 해당 음식 제외 | 제외 기준의 재현성 필요 |
| 영양소 결측 | 0으로 대체 | 실제 0과 미측정 값 혼동 |
| 표현 차원 | 300차원 | 시각화 차원과 구분 |

</div>

## 벡터 시각화

{% include portfolio-figure.html image="/assets/images/projects/research/food-tsne.png" title="재료 벡터의 t-SNE 시각화와 일부 군집 확대." kind="보고서·논문 원본 그림" %}

300차원 벡터를 t-SNE로 2차원에 표시했다. 논문에서는 버섯·해산물 등 관련 재료가 모이는 예를 제시한다. 이 시각화는 관계를 점검하는 도구다. 추천 정확도나 대체 재료의 적합성을 입증하는 지표는 아니다.

## 결과의 해석


<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 결과 | 확인 범위 | 추가 평가 |
| --- | --- | --- |
| 유사 재료 | 벡터 표현에서 가까운 재료 | 의미·용도에 따른 유사도 평가 |
| 음식 추천 | 입력 재료에 연결되는 음식 예시 | 별도 집합의 추천 순위 품질 |
| 영양정보 | 음식 데이터에 연결된 성분 | 결측·단위·출처의 일치 |
| 군집 | 시각적 배치 | 고차원 관계와의 차이 |

</div>

개인의 건강 상태에 맞는 식단의 안전성이나 임상적 효과를 검증한 연구는 아니다.

자료: 「Food2Vec 모델을 활용한 재료의 유사성 및 음식 추천」, 2023년도 한국멀티미디어학회 추계학술발표대회 보관 논문. 그림은 공저 논문의 연구 구성과 실험 결과다.
