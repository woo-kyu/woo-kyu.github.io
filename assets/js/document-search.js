(() => {
  const input = document.getElementById('note-search');
  if (!input) return;
  const status = document.getElementById('search-status');
  const results = document.getElementById('search-results');
  let documents = [];
  let ready = false;
  const render = () => {
    if (!ready) return;
    results.replaceChildren();
    const terms = input.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) {
      status.textContent = '검색어 입력 필요.';
      return;
    }
    const matches = documents.filter(doc => terms.every(term => doc.text.includes(term)));
    status.textContent = `검색 결과 ${matches.length}건.`;
    const fragment = document.createDocumentFragment();
    matches.forEach(doc => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = doc.url;
      link.textContent = doc.title;
      item.append(link);
      fragment.append(item);
    });
    results.append(fragment);
  };
  input.addEventListener('input', render);
  fetch(input.dataset.index)
    .then(response => {
      if (!response.ok) throw new Error('Search index unavailable');
      return response.json();
    })
    .then(data => {
      documents = data.map(doc => ({ ...doc, text: `${doc.title} ${doc.content}`.toLocaleLowerCase() }));
      ready = true;
      render();
    })
    .catch(() => { status.textContent = '검색 목록 불러오기 실패. 잠시 후 새로고침 필요.'; });
})();
