---
layout: "project"
title: "TCP 계산기"
year: 2022
topic: "네트워크"
stack: ["Python", "TCP Socket"]
summary: "클라이언트의 수식을 서버로 전달하는 네트워크 프로그래밍 실습."
description: "클라이언트의 수식을 서버로 전달하는 네트워크 프로그래밍 실습."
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
related_posts: ["linux-system", "linux-process-management"]
---


## 개요


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 항목 | 내용 |
| --- | --- |
| 연도·분류 | 2022년, 네트워크 수업 실습 |
| 목적 | 수식 전송과 계산 결과 수신 |
| 기술 | Python, TCP Socket |
| 상태 | 클라이언트·서버 구현 실습. 계산 분기 미완료. |

</div>

## 통신 절차


<div class="manual-table manual-table--medium" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 순서 | 클라이언트 | 서버 |
| --- | --- | --- |
| 1 | 연결 요청 | 소켓 생성·연결 수락 |
| 2 | UTF-8 수식 전송 | 메시지 수신 |
| 3 | 결과 수신·표시 | 결과 전송 경로 |
| 4 | 종료 신호 전송 | 연결 종료 |

</div>

## 검토


<div class="manual-table" markdown="1" tabindex="0" role="region" aria-label="자료 표">

| 항목 | 확인 내용 |
| --- | --- |
| 메시지 경계 | TCP 수신 1회와 메시지 1개는 대응하지 않음 |
| 필요 규칙 | 길이 또는 구분자 기반 프레이밍 |
| 오류 처리 | 잘못된 수식·연결 종료·수신 실패 구분 |
| 보관 상태 | `server_main.py`의 계산 분기 미완료 |
| 자료 | `client.py`와 서버 수정본 |

</div>
