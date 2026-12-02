---
layout: single
title: "문서 검색"
permalink: /search/
author_profile: false
---

<p>제목·본문 검색. 공백으로 구분한 단어를 모두 포함하는 문서가 표시됩니다.</p>
<label for="note-search">검색어</label>
<input type="search" id="note-search" placeholder="예: 경사 하강, numpy, Linux" autocomplete="off" data-index="{{ '/search.json' | relative_url }}?v={{ site.time | date: '%s' }}" />
<p id="search-status" role="status">검색 목록을 불러오는 중입니다.</p>
<ul id="search-results"></ul>
<script src="{{ '/assets/js/document-search.js' | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>
