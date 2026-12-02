/* Portfolio replay. Synthetic fixtures and display rules; no model/API calls. */
(() => {
  'use strict';
  const sources = [
    { id: 'S', name: '예시시 발표문', kind: '공식 자료', time: '1일차 09:00', title: '심야버스 3개 노선 시범 운행안 공개', text: '예시시는 심야버스 3개 노선의 시범 운행안을 공개했다. 관련 예산안은 다음 주 심의할 예정이다. 시범 운행 시작 시점은 예산 심의 후 정하며, 현재 확정하지 않았다.' },
    { id: 'A', name: '보도 A', kind: '가상 기사', time: '1일차 10:00', title: '심야버스 3개 노선, 7월부터 운행', text: '예시시가 공개한 심야버스 시범 운행안은 3개 노선을 대상으로 한다. 시범 운행은 7월에 시작한다. 한 주민단체는 야간 이동 불편을 줄일 것이라는 기대를 밝혔다.' },
    { id: 'B', name: '보도 B', kind: '가상 기사', time: '1일차 13:00', title: '심야버스 예산안 다음 주 심의…운행 시점 미정', text: '예시시는 심야버스 3개 노선의 시범 운행을 검토한다. 관련 예산안은 다음 주 심의할 예정이다. 발표문에는 운행 시작 시점이 확정되지 않았다고 적혀 있다.' },
    { id: 'C', name: '보도 C', kind: '가상 기사', time: '1일차 14:00', title: '7월 심야버스 시범 운행, 3개 노선 대상', text: '예시시가 심야버스 3개 노선의 시범 운행안을 내놓았다. 시범 운행은 7월에 시작한다. 구체적인 정류장 배치는 추후 공개할 예정이다.' }
  ];
  const claims = [
    { id: 'C1', text: '예시시가 심야버스 3개 노선의 시범 운행안을 공개했다.', type: '사실 주장', supports: ['S', 'A', 'B', 'C'], contradicts: [], note: '노선 수와 계획 공개는 네 출처에 공통으로 나타난다. 네 건의 독립된 검증을 뜻하지는 않는다. 같은 발표문을 인용했을 수 있다.' },
    { id: 'C2', text: '시범 운행은 7월에 시작한다.', type: '사실 주장', supports: ['A', 'C'], contradicts: ['S', 'B'], note: 'A·C의 시작 시점과 S·B의 미확정 설명이 충돌한다. 7월 시작을 확정 사실로 요약하지 않는다. 최신 발표와 정정 여부를 더 확인해야 한다.' },
    { id: 'C3', text: '관련 예산안은 다음 주 심의할 예정이다.', type: '사실 주장', supports: ['S', 'B'], contradicts: [], note: '발표문과 보도 B가 심의 일정을 전한다. 심의 예정은 예산 통과나 운행 시작을 뜻하지 않는다.' },
    { id: 'C4', text: '시범 운행이 야간 이동 불편을 줄일 것이라는 주민단체 의견이 있다.', type: '의견·발언', supports: ['A'], contradicts: [], note: '주민단체의 기대를 소개한 발언이다. 실제 교통 효과가 측정됐다는 결과와 구분하며 공통 사실 요약에서 분리한다.' }
  ];
  const events = [
    { time: '1일차 09:00', title: '운행안 공개', text: '3개 노선의 시범 운행안과 예산 심의 계획을 발표했다. 시작 시점은 미확정으로 적었다.', sources: ['S'] },
    { time: '1일차 10:00–14:00', title: '시작 시점의 보도 차이', text: 'A·C는 7월 시작, B는 시점 미확정으로 보도했다. 같은 사안의 차이를 하나의 쟁점으로 연결한다.', sources: ['A', 'B', 'C'] },
    { time: '2일차 11:00', title: '발표문 재확인', text: '최초 발표문의 미확정 문구를 다시 확인했다. 이 예시에는 실제 운행 개시나 예산 통과 결과가 없다.', sources: ['S', 'B'] }
  ];
  const selected = new Set(sources.map(source => source.id));
  const labels = { cross: '공통 보도', single: '단일 출처', disputed: '보도 차이', absent: '근거 없음', opinion: '의견·발언' };
  const esc = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const byId = id => sources.find(source => source.id === id);
  const inSelection = ids => ids.filter(id => selected.has(id));
  const stateOf = claim => {
    const support = inSelection(claim.supports);
    const contradiction = inSelection(claim.contradicts);
    const state = !support.length && !contradiction.length ? 'absent'
      : claim.type === '의견·발언' ? 'opinion'
        : contradiction.length ? 'disputed' : support.length > 1 ? 'cross' : 'single';
    return { support, contradiction, state };
  };
  const sourceButtons = ids => ids.length ? `<div class="source-links">${ids.map(id => `<button type="button" class="source-link" data-source="${id}" aria-label="${esc(byId(id).name)} 원문 보기"><span class="source-id">${id}</span>${esc(byId(id).name)}</button>`).join('')}</div>` : '<span class="meta">선택한 출처에 없음</span>';
  const badge = state => `<span class="badge ${state}">${labels[state]}</span>`;
  const empty = () => '<div class="empty"><h3>비교할 출처를 선택한다.</h3><p>선택한 출처가 없어 브리프를 표시하지 않는다.</p><p><button type="button" class="button" data-select-all>전체 출처 선택</button></p></div>';

  document.getElementById('source-controls').insertAdjacentHTML('beforeend', sources.map(source => `<label class="source-toggle"><input type="checkbox" value="${source.id}" checked><span><span class="source-id">${source.id}</span>${esc(source.name)}</span></label>`).join(''));

  function renderBrief() {
    const heading = `<div class="panel-heading"><div><h2>선택한 출처의 브리프</h2><p>공통 내용과 보도 차이를 분리한다.</p></div><button type="button" class="button" data-download${selected.size ? '' : ' disabled'}>브리프 저장 ↓</button></div>`;
    if (!selected.size) return heading + empty();
    const common = claims.filter(claim => ['cross', 'single'].includes(stateOf(claim).state));
    const disputed = claims.filter(claim => stateOf(claim).state === 'disputed');
    const commonHtml = common.length ? common.map(claim => {
      const { state, support } = stateOf(claim);
      return `<div class="brief-item">${badge(state)}<p>${esc(claim.text)}</p>${sourceButtons(support)}</div>`;
    }).join('') : '<p class="meta">선택한 출처에서 공통 요약에 넣을 내용을 찾지 못했다.</p>';
    const disputedHtml = disputed.length ? disputed.map(claim => {
      const { support, contradiction } = stateOf(claim);
      return `<div class="caution"><h3>시작 시점 확인 필요</h3><p>${esc(claim.text)}</p><p class="meta">이렇게 보도: ${support.map(id => esc(byId(id).name)).join(' · ') || '선택한 출처에 없음'}<br>다른 설명: ${contradiction.map(id => esc(byId(id).name)).join(' · ')}</p>${sourceButtons([...support, ...contradiction])}</div>`;
    }).join('') : '<div class="caution"><h3>선택 범위 주의</h3><p>현재 선택에는 반박 출처가 없다. 제외한 출처의 다른 설명도 확인한다.</p></div>';
    const opinion = claims.find(claim => stateOf(claim).state === 'opinion');
    return heading + `<div class="brief-grid"><article class="paper"><h3>공통 내용·단일 출처 보도</h3>${commonHtml}<p class="meta" style="margin:20px 0 0">공통 보도는 사실일 확률이나 독립 검증의 횟수가 아니다.</p></article><aside>${disputedHtml}${opinion ? `<div class="paper"><h3>의견으로 분리</h3><p>${esc(opinion.text)}</p><p class="meta">교통 효과가 검증됐다는 결과가 아니다.</p>${sourceButtons(inSelection(opinion.supports))}</div>` : ''}<ol class="mini-flow"><li><b>01</b> 같은 사안의 보도를 묶는다.</li><li><b>02</b> 주장별 근거와 차이를 남긴다.</li><li><b>03</b> 원문을 확인한 뒤 사용한다.</li></ol></aside></div>`;
  }

  function renderClaims() {
    return '<div class="panel-heading"><div><h2>주장별 출처</h2><p>선택한 출처의 관계만 표시한다. 전체 원문은 기사 원문 탭에서 확인한다.</p></div></div><div class="claim-list">' + claims.map(claim => {
      const { support, contradiction, state } = stateOf(claim);
      return `<article class="claim-card ${state}">${badge(state)}<span class="claim-type">${claim.id} · ${claim.type}</span><h3>${esc(claim.text)}</h3><div class="evidence"><div><b>이렇게 보도</b>${sourceButtons(support)}</div><div class="contradiction"><b>다른 설명·반박</b>${sourceButtons(contradiction)}</div></div><details><summary>해석할 때 확인할 것</summary><p>${esc(claim.note)}</p></details></article>`;
    }).join('') + '</div>';
  }

  function renderArticles() {
    return '<div class="panel-heading"><div><h2>기사·발표문 원문</h2><p>이 예시를 위해 작성한 전체 문장이다. 외부 언론사 기사가 아니다.</p></div></div><div class="article-grid">' + sources.map(source => `<article class="article-card${selected.has(source.id) ? '' : ' excluded'}" id="article-${source.id}" tabindex="-1"><span class="source-id">${source.id}</span><span class="meta">${esc(source.name)} · ${source.kind}${selected.has(source.id) ? '' : ' · 비교 제외'}</span><h3>${esc(source.title)}</h3><p>${esc(source.text)}</p><p class="meta">${source.time} · 가상 시점</p></article>`).join('') + '</div>';
  }

  function renderTimeline() {
    return '<div class="panel-heading"><div><h2>같은 사안의 변화</h2><p>후속 보도를 새 글로만 나누지 않고 기존 사안에 연결한다.</p></div></div><ol class="timeline">' + events.map(event => {
      const active = inSelection(event.sources);
      return `<li${active.length ? '' : ' class="inactive"'}><time>${event.time}</time><h3>${event.title}</h3><p>${esc(event.text)}</p>${sourceButtons(active)}${active.length ? '' : '<p class="meta">관련 출처가 비교에서 제외됨</p>'}</li>`;
    }).join('') + '</ol><p class="meta">타임라인은 가상 진행 예시다. 원 서비스의 운영 이력이 아니다.</p>';
  }

  function render() {
    document.getElementById('panel-brief').innerHTML = renderBrief();
    document.getElementById('panel-claims').innerHTML = renderClaims();
    document.getElementById('panel-articles').innerHTML = renderArticles();
    document.getElementById('panel-timeline').innerHTML = renderTimeline();
    const differences = claims.filter(claim => stateOf(claim).state === 'disputed').length;
    document.getElementById('selection-status').textContent = `${selected.size} / ${sources.length}개 선택 · 보도 차이 ${differences}건 · 선택 범위 안의 관계만 표시`;
  }

  const tabs = [...document.querySelectorAll('[role="tab"]')];
  function changeTab(name, focusTab = false) {
    tabs.forEach(tab => {
      const active = tab.dataset.tab === name;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
      if (active && focusTab) tab.focus();
    });
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => changeTab(tab.dataset.tab));
    tab.addEventListener('keydown', event => {
      let next = index;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault();
      changeTab(tabs[next].dataset.tab, true);
    });
  });
  document.getElementById('source-controls').addEventListener('change', event => {
    if (!event.target.matches('input[type="checkbox"]')) return;
    if (event.target.checked) selected.add(event.target.value);
    else selected.delete(event.target.value);
    render();
  });

  function downloadBrief() {
    const lines = ['Ari Korea · 포트폴리오 예시', '가상 데이터. 모델 추론·실시간 수집 결과가 아님.', '', '주제: 심야버스 시범 운행안', `선택 출처: ${[...selected].join(', ') || '없음'}`, ''];
    claims.forEach(claim => {
      const result = stateOf(claim);
      lines.push(`[${labels[result.state]}] ${claim.text}`, `이렇게 보도: ${result.support.join(', ') || '없음'}`, `다른 설명: ${result.contradiction.join(', ') || '없음'}`, '');
    });
    lines.push('선택 출처 원문');
    sources.filter(source => selected.has(source.id)).forEach(source => lines.push(`${source.id} · ${source.name} · ${source.time}`, source.title, source.text, ''));
    lines.push('출처 개수는 사실일 확률이 아니다. 제외한 출처의 반박도 확인한다.');
    const url = URL.createObjectURL(new Blob(['\uFEFF', lines.join('\r\n')], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ari-example-brief.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 3000);
  }
  document.addEventListener('click', event => {
    const sourceButton = event.target.closest('[data-source]');
    if (sourceButton) {
      changeTab('articles');
      document.getElementById(`article-${sourceButton.dataset.source}`).focus();
    }
    if (event.target.closest('[data-download]')) downloadBrief();
    if (event.target.closest('[data-select-all]')) {
      sources.forEach(source => selected.add(source.id));
      document.querySelectorAll('#source-controls input').forEach(input => { input.checked = true; });
      render();
      document.getElementById('source-controls').querySelector('input').focus();
    }
  });
  render();
})();
