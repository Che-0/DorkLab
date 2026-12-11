(() => {
  'use strict';

  const DEFAULT_TARGET = 'ejemplo.com';

  const catalog = window.DORKS_CATALOG;
  if (!catalog || !Array.isArray(catalog.categories) || !Array.isArray(catalog.glossary)) {
    return;
  }

  const elements = {
    targetInput: document.getElementById('target-input'),
    resetTargetBtn: document.getElementById('reset-target-btn'),
    searchInput: document.getElementById('search-input'),
    clearSearchBtn: document.getElementById('clear-search-btn'),
    clearAllFiltersBtn: document.getElementById('clear-all-filters-btn'),
    categoryFilters: document.getElementById('category-filters'),
    resultsSummary: document.getElementById('results-summary'),
    activeTargetBadge: document.getElementById('active-target-badge'),
    dorksGrid: document.getElementById('dorks-grid'),
    emptyState: document.getElementById('empty-state'),
    emptyResetBtn: document.getElementById('empty-reset-btn'),
    glossaryGrid: document.getElementById('glossary-grid'),
    statCategories: document.getElementById('stat-categories'),
    statTotalDorks: document.getElementById('stat-total-dorks'),
    toast: document.getElementById('toast'),
    presetChips: document.querySelectorAll('.preset-chip')
  };

  const state = {
    target: DEFAULT_TARGET,
    search: '',
    category: 'all'
  };

  let toastTimer = null;

  function normalizeText(value) {
    return String(value || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function sanitizeTarget(rawValue) {
    const cleaned = String(rawValue || '')
      .trim()
      .replace(/^https?:\/\//i, '')
      .split(/[/?#]/)[0]
      .replace(/\s+/g, '');
    return cleaned || DEFAULT_TARGET;
  }

  function resolveQuery(template, target) {
    return template.split('{target}').join(target);
  }

  function buildGoogleSearchUrl(query) {
    return 'https://www.google.com/search?q=' + encodeURIComponent(query);
  }

  // Índice plano de todos los dorks con ID correlativo y texto normalizado
  let runningIndex = 0;
  const allDorks = [];
  catalog.categories.forEach((cat) => {
    cat.dorks.forEach((dork) => {
      runningIndex += 1;
      allDorks.push({
        num: runningIndex,
        codeId: '#' + String(runningIndex).padStart(3, '0'),
        categoryId: cat.id,
        categoryName: cat.name,
        title: dork.title,
        queryTemplate: dork.query,
        desc: dork.desc,
        searchBlob: normalizeText(
          dork.title + ' ' + dork.query + ' ' + dork.desc + ' ' + cat.name
        )
      });
    });
  });

  if (elements.statCategories) {
    elements.statCategories.textContent = String(catalog.categories.length);
  }
  if (elements.statTotalDorks) {
    elements.statTotalDorks.textContent = String(allDorks.length);
  }

  function showToast(message) {
    if (!elements.toast) return;
    elements.toast.textContent = message;
    elements.toast.classList.add('visible');
    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(() => {
      elements.toast.classList.remove('visible');
    }, 2200);
  }

  function fallbackCopyText(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();

    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch (_err) {
      copied = false;
    }

    document.body.removeChild(textarea);
    return copied;
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function' && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        () => true,
        () => fallbackCopyText(text)
      );
    }
    return Promise.resolve(fallbackCopyText(text));
  }

  function renderHighlightedSyntax(container, template, target) {
    container.textContent = '';
    const parts = template.split('{target}');
    parts.forEach((part, index) => {
      if (part) {
        container.appendChild(document.createTextNode(part));
      }
      if (index < parts.length - 1) {
        const mark = document.createElement('mark');
        mark.className = 'target-highlight';
        mark.textContent = target;
        container.appendChild(mark);
      }
    });
  }

  function createCopyIcon() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', '15');
    svg.setAttribute('height', '15');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('aria-hidden', 'true');

    const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    rect.setAttribute('x', '9');
    rect.setAttribute('y', '9');
    rect.setAttribute('width', '13');
    rect.setAttribute('height', '13');
    rect.setAttribute('rx', '2');

    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', 'M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1');

    svg.appendChild(rect);
    svg.appendChild(path);
    return svg;
  }

  function createExternalIcon() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', '15');
    svg.setAttribute('height', '15');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('aria-hidden', 'true');

    const path1 = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path1.setAttribute('d', 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6');

    const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
    poly.setAttribute('points', '15 3 21 3 21 9');

    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', '10');
    line.setAttribute('y1', '14');
    line.setAttribute('x2', '21');
    line.setAttribute('y2', '3');

    svg.appendChild(path1);
    svg.appendChild(poly);
    svg.appendChild(line);
    return svg;
  }

  function matchesSearch(dork, normalizedQuery) {
    if (!normalizedQuery) return true;
    if (dork.searchBlob.includes(normalizedQuery)) return true;
    const resolved = normalizeText(resolveQuery(dork.queryTemplate, state.target));
    return resolved.includes(normalizedQuery);
  }

  function getSearchMatchingDorks() {
    const normalizedQuery = normalizeText(state.search.trim());
    return allDorks.filter((dork) => matchesSearch(dork, normalizedQuery));
  }

  function renderCategoryFilters(searchMatchedDorks) {
    const countsByCat = {};
    searchMatchedDorks.forEach((dork) => {
      countsByCat[dork.categoryId] = (countsByCat[dork.categoryId] || 0) + 1;
    });

    const fragment = document.createDocumentFragment();

    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = 'filter-pill' + (state.category === 'all' ? ' active' : '');
    allBtn.dataset.category = 'all';
    allBtn.setAttribute('aria-pressed', String(state.category === 'all'));
    allBtn.appendChild(document.createTextNode('Todas las categorías'));

    const allCount = document.createElement('span');
    allCount.className = 'filter-count';
    allCount.textContent = String(searchMatchedDorks.length);
    allBtn.appendChild(allCount);
    fragment.appendChild(allBtn);

    catalog.categories.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isActive = state.category === cat.id;
      btn.className = 'filter-pill' + (isActive ? ' active' : '');
      btn.dataset.category = cat.id;
      btn.setAttribute('aria-pressed', String(isActive));
      btn.appendChild(document.createTextNode(cat.name));

      const countSpan = document.createElement('span');
      countSpan.className = 'filter-count';
      countSpan.textContent = String(countsByCat[cat.id] || 0);
      btn.appendChild(countSpan);

      fragment.appendChild(btn);
    });

    elements.categoryFilters.textContent = '';
    elements.categoryFilters.appendChild(fragment);
  }

  function createDorkCard(dork) {
    const resolved = resolveQuery(dork.queryTemplate, state.target);

    const card = document.createElement('article');
    card.className = 'dork-card';
    card.dataset.template = dork.queryTemplate;

    const top = document.createElement('div');
    top.className = 'dork-card-top';

    const catBadge = document.createElement('span');
    catBadge.className = 'dork-category-badge';
    catBadge.textContent = dork.categoryName;

    const idSpan = document.createElement('span');
    idSpan.className = 'dork-id';
    idSpan.textContent = dork.codeId;

    top.appendChild(catBadge);
    top.appendChild(idSpan);

    const title = document.createElement('h3');
    title.className = 'dork-title';
    title.textContent = dork.title;

    const codeBox = document.createElement('div');
    codeBox.className = 'dork-code-box';

    const codeEl = document.createElement('code');
    codeEl.className = 'dork-syntax';
    renderHighlightedSyntax(codeEl, dork.queryTemplate, state.target);
    codeBox.appendChild(codeEl);

    const desc = document.createElement('p');
    desc.className = 'dork-desc';
    desc.textContent = dork.desc;

    const actions = document.createElement('div');
    actions.className = 'dork-actions';

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'btn btn-copy';
    copyBtn.dataset.action = 'copy';
    copyBtn.appendChild(createCopyIcon());
    const copyLabel = document.createElement('span');
    copyLabel.className = 'btn-label';
    copyLabel.textContent = 'Copiar';
    copyBtn.appendChild(copyLabel);

    const googleLink = document.createElement('a');
    googleLink.className = 'btn btn-google';
    googleLink.href = buildGoogleSearchUrl(resolved);
    googleLink.target = '_blank';
    googleLink.rel = 'noopener noreferrer';
    googleLink.appendChild(createExternalIcon());
    const googleLabel = document.createElement('span');
    googleLabel.textContent = 'Probar en Google';
    googleLink.appendChild(googleLabel);

    actions.appendChild(copyBtn);
    actions.appendChild(googleLink);

    card.appendChild(top);
    card.appendChild(title);
    card.appendChild(codeBox);
    card.appendChild(desc);
    card.appendChild(actions);

    return card;
  }

  function renderGlossary() {
    const fragment = document.createDocumentFragment();
    catalog.glossary.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'glossary-card';

      const op = document.createElement('span');
      op.className = 'glossary-operator';
      op.textContent = item.operator;

      const name = document.createElement('h3');
      name.className = 'glossary-name';
      name.textContent = item.name;

      const desc = document.createElement('p');
      desc.className = 'glossary-desc';
      desc.textContent = item.desc;

      const example = document.createElement('code');
      example.className = 'glossary-example';
      example.dataset.template = item.example;
      renderHighlightedSyntax(example, item.example, state.target);

      card.appendChild(op);
      card.appendChild(name);
      card.appendChild(desc);
      card.appendChild(example);
      fragment.appendChild(card);
    });

    elements.glossaryGrid.textContent = '';
    elements.glossaryGrid.appendChild(fragment);
  }

  function updateTargetOnlyInDom() {
    if (elements.activeTargetBadge) {
      elements.activeTargetBadge.textContent = state.target;
    }

    const cards = elements.dorksGrid.querySelectorAll('.dork-card');
    cards.forEach((card) => {
      const template = card.dataset.template;
      const syntaxEl = card.querySelector('.dork-syntax');
      const googleLink = card.querySelector('.btn-google');
      if (syntaxEl && template) {
        renderHighlightedSyntax(syntaxEl, template, state.target);
      }
      if (googleLink && template) {
        googleLink.href = buildGoogleSearchUrl(resolveQuery(template, state.target));
      }
    });

    const glossaryExamples = elements.glossaryGrid.querySelectorAll('.glossary-example');
    glossaryExamples.forEach((exampleEl) => {
      const template = exampleEl.dataset.template;
      if (template) {
        renderHighlightedSyntax(exampleEl, template, state.target);
      }
    });
  }

  function renderCatalog() {
    const searchMatched = getSearchMatchingDorks();
    renderCategoryFilters(searchMatched);

    const visibleDorks = state.category === 'all'
      ? searchMatched
      : searchMatched.filter((dork) => dork.categoryId === state.category);

    const hasActiveFilter = state.category !== 'all' || state.search.trim().length > 0;
    elements.clearAllFiltersBtn.classList.toggle('hidden', !hasActiveFilter);
    elements.clearSearchBtn.classList.toggle('hidden', state.search.length === 0);

    if (elements.activeTargetBadge) {
      elements.activeTargetBadge.textContent = state.target;
    }

    const activeCatObj = catalog.categories.find((c) => c.id === state.category);
    elements.resultsSummary.textContent = '';
    elements.resultsSummary.appendChild(document.createTextNode('Mostrando '));
    const shownStrong = document.createElement('strong');
    shownStrong.textContent = String(visibleDorks.length);
    elements.resultsSummary.appendChild(shownStrong);
    elements.resultsSummary.appendChild(document.createTextNode(' de '));
    const totalStrong = document.createElement('strong');
    totalStrong.textContent = String(allDorks.length);
    elements.resultsSummary.appendChild(totalStrong);
    elements.resultsSummary.appendChild(
      document.createTextNode(activeCatObj ? ' dorks en ' + activeCatObj.name : ' dorks en 20 categorías')
    );

    const fragment = document.createDocumentFragment();
    visibleDorks.forEach((dork) => {
      fragment.appendChild(createDorkCard(dork));
    });

    elements.dorksGrid.textContent = '';
    elements.dorksGrid.appendChild(fragment);
    elements.emptyState.classList.toggle('hidden', visibleDorks.length > 0);
  }

  function resetAllFilters() {
    state.search = '';
    state.category = 'all';
    elements.searchInput.value = '';
    renderCatalog();
  }

  // Eventos de objetivo global
  elements.targetInput.addEventListener('input', (event) => {
    state.target = sanitizeTarget(event.target.value);
    if (state.search.trim().length > 0) {
      renderCatalog();
    } else {
      updateTargetOnlyInDom();
    }
  });

  elements.resetTargetBtn.addEventListener('click', () => {
    elements.targetInput.value = DEFAULT_TARGET;
    state.target = DEFAULT_TARGET;
    if (state.search.trim().length > 0) {
      renderCatalog();
    } else {
      updateTargetOnlyInDom();
    }
    elements.targetInput.focus();
  });

  elements.presetChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const targetVal = chip.dataset.target || DEFAULT_TARGET;
      elements.targetInput.value = targetVal;
      state.target = sanitizeTarget(targetVal);
      if (state.search.trim().length > 0) {
        renderCatalog();
      } else {
        updateTargetOnlyInDom();
      }
    });
  });

  // Eventos de búsqueda y filtros
  elements.searchInput.addEventListener('input', (event) => {
    state.search = event.target.value;
    renderCatalog();
  });

  elements.clearSearchBtn.addEventListener('click', () => {
    state.search = '';
    elements.searchInput.value = '';
    renderCatalog();
    elements.searchInput.focus();
  });

  elements.clearAllFiltersBtn.addEventListener('click', resetAllFilters);
  elements.emptyResetBtn.addEventListener('click', resetAllFilters);

  elements.categoryFilters.addEventListener('click', (event) => {
    const button = event.target.closest('.filter-pill');
    if (!button) return;
    state.category = button.dataset.category || 'all';
    renderCatalog();
  });

  // Delegación de evento Copiar
  elements.dorksGrid.addEventListener('click', (event) => {
    const copyBtn = event.target.closest('button[data-action="copy"]');
    if (!copyBtn) return;

    const card = copyBtn.closest('.dork-card');
    if (!card || !card.dataset.template) return;

    const queryText = resolveQuery(card.dataset.template, state.target);
    copyToClipboard(queryText).then((success) => {
      if (!success) {
        showToast('No se pudo copiar automáticamente. Selecciona el texto manualmente.');
        return;
      }

      const label = copyBtn.querySelector('.btn-label');
      copyBtn.classList.add('copied');
      if (label) {
        label.textContent = '¡Copiado!';
      }

      if (copyBtn._resetTimer) {
        window.clearTimeout(copyBtn._resetTimer);
      }
      copyBtn._resetTimer = window.setTimeout(() => {
        copyBtn.classList.remove('copied');
        if (label) {
          label.textContent = 'Copiar';
        }
      }, 1800);

      showToast('Dork copiado al portapapeles');
    });
  });

  // Atajo de teclado "/" para enfocar el buscador
  document.addEventListener('keydown', (event) => {
    if (
      event.key === '/' &&
      document.activeElement !== elements.searchInput &&
      document.activeElement !== elements.targetInput
    ) {
      event.preventDefault();
      elements.searchInput.focus();
    }
  });

  // Inicialización
  renderGlossary();
  renderCatalog();
})();