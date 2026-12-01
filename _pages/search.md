---
layout: single
title: "문서 검색"
permalink: /search/
author_profile: false
---

<p>제목과 본문에서 필요한 문서를 찾습니다. 여러 단어를 입력하면 모든 단어가 포함된 문서를 찾습니다.</p>
<label for="note-search">검색어</label>
<input type="search" id="note-search" placeholder="예: 경사 하강, numpy, Linux" autocomplete="off" data-index="{{ '/search.json' | relative_url }}" />
<p id="search-status" role="status">검색 목록을 불러오는 중입니다.</p>
<ul id="search-results"></ul>
<script src="{{ '/assets/js/document-search.js' | relative_url }}" defer></script>
