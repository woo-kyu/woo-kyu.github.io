---
layout: "project"
title: "Food2Vec 음식 추천"
year: 2023
topic: "머신러닝"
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
toc: true
toc_label: "목차"
related_posts: ["clustering", "t-sne", "dimension-reduction"]
---


## 개요


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 항목 | 내용 |
| --- | --- |
| 연도·역할 | 2023년, 공동 연구 공저자 |
| 목적 | 식재료 기반 음식·영양정보 추천 |
| 방법 | Word2Vec·Food2Vec |
| 기여 범위 | 개인별 구현 분담은 보관 논문에서 확인 불가 |

</div>

## 처리 절차


<div class="manual-table manual-table--wide" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 순서 | 입력 | 처리 | 출력 |
| --- | --- | --- | --- |
| 1 | 음식·재료·영양정보 | 결측·용어 정리 | 학습 데이터 |
| 2 | 재료명 | Word2Vec 임베딩 | 재료 벡터 |
| 3 | 재료 벡터 | Food2Vec 음식 표현 | 음식 벡터 |
| 4 | 입력 재료 | 유사도 비교 | 후보 음식 |
| 5 | 후보 음식 | 영양정보 연결 | 추천 결과 |

</div>

## 논문 기록


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 항목 | 값·내용 |
| --- | --- |
| 음식 이름 | 38,192개 |
| 영양소 | 12종 |
| 벡터 시각화 | 300차원에서 t-SNE 2차원 표현 |
| 제시 결과 | 유사 재료, 추천 음식, 영양정보 예시 |

</div>

## 해석 범위


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 항목 | 주의점 |
| --- | --- |
| 군집 시각화 | 추천 정확도 입증과 구분 |
| 영양 결측 0 대체 | 실제 0과 미측정 값 혼동 |
| 평가 | 별도 순위 품질 평가 필요 |
| 건강 적용 | 임상적 효과·안전성 검증 아님 |
| 자료 | 모예송·이태호·장우규·신봉기, 2023년 Food2Vec 보관 논문 |

</div>
