(function () {
  const STORAGE_THEME = 'ai_plan_theme_v1';

  const academy = window.AI_ACADEMY;
  const flatOrder = [];
  const pageSearchIndex = [];

  const SUN_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
  const MOON_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

  academy.navGroups.forEach((group) => {
    group.items.forEach((item) => {
      flatOrder.push(item.id);
    });
  });

  function buildSearchIndex() {
    const tmp = document.createElement('div');
    flatOrder.forEach((id) => {
      const page = academy.pages[id];
      if (!page) return;
      tmp.innerHTML = page.render();
      const plainText = (tmp.textContent || '').replace(/\s+/g, ' ').trim();
      pageSearchIndex.push({
        id: page.id,
        title: page.title,
        badge: page.badge,
        desc: page.desc,
        text: plainText,
      });
    });
  }

  function renderSidebar() {
    const nav = document.getElementById('sidebar-nav');
    nav.innerHTML = academy.navGroups
      .map(
        (group) => `
      <div class="nav-group">
        <div class="nav-group-label">${group.label}</div>
        ${group.items
          .map(
            (item) => `
          <button class="nav-item" data-page="${item.id}">
            <span class="nav-badge">${item.badge}</span>
            <span class="nav-title">${item.title}</span>
          </button>
        `
          )
          .join('')}
      </div>
    `
      )
      .join('');

    nav.querySelectorAll('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        navigateTo(btn.getAttribute('data-page'));
        closeMobileSidebar();
      });
    });
  }

  function initInteractivePageFeatures() {
    const container = document.getElementById('page-content');

    container.querySelectorAll('.copy-btn[data-copy-target]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const targetId = btn.getAttribute('data-copy-target');
        const targetEl = document.getElementById(targetId);
        if (!targetEl) return;
        const text = targetEl.textContent || '';
        try {
          await navigator.clipboard.writeText(text);
        } catch {
          const ta = document.createElement('textarea');
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        }
        const orig = btn.textContent;
        btn.textContent = 'تم النسخ';
        btn.classList.add('copied');
        setTimeout(() => {
          btn.textContent = orig;
          btn.classList.remove('copied');
        }, 1600);
      });
    });

    container.querySelectorAll('[data-tabs]').forEach((tabsEl) => {
      const btns = tabsEl.querySelectorAll('.tab-btn');
      const panels = tabsEl.querySelectorAll('.tab-panel');
      btns.forEach((b) => {
        b.addEventListener('click', () => {
          const t = b.getAttribute('data-tab');
          btns.forEach((x) => x.classList.toggle('active', x === b));
          panels.forEach((p) => p.classList.toggle('active', p.getAttribute('data-panel') === t));
        });
      });
    });

    container.querySelectorAll('[data-go]').forEach((el) => {
      el.addEventListener('click', () => {
        navigateTo(el.getAttribute('data-go'));
      });
    });

    const pbPersona = document.getElementById('pb-persona');
    if (pbPersona) {
      const pbTask = document.getElementById('pb-task');
      const pbFewshot = document.getElementById('pb-fewshot');
      const pbCot = document.getElementById('pb-cot');
      const pbRefine = document.getElementById('pb-refine');
      const pbOut = document.getElementById('pb-output');

      const updateBuilder = () => {
        const parts = [];
        parts.push(`Persona: تصرف كـ ${pbPersona.value}.`);
        parts.push(`\nالمهمة: ${pbTask.value.trim() || 'اكتب المهمة هنا'}.`);
        if (pbFewshot.checked) {
          parts.push(`\nFew-Shot Examples:\n- مثال إدخال صحيح -> النتيجة المتوقعة: { ok: true }\n- مثال إدخال خاطئ -> النتيجة المتوقعة: خطأ تحقق واضح (400)`);
        }
        if (pbCot.checked) {
          parts.push(`\nChain of Thought:\nقبل كتابة الكود، فكّر خطوة بخطوة واذكر أهم 4 حالات شاذة (Edge Cases) وطريقة معالجتها.`);
        }
        if (pbRefine.checked) {
          parts.push(`\nSelf-Refine:\nبعد كتابة الكود، راجعه كأنك Code & Security Reviewer، اكتشف أي ثغرة أو تكرار، ثم قدّم النسخة النهائية المحسّنة.`);
        }
        pbOut.textContent = parts.join('\n');
      };

      [pbPersona, pbFewshot, pbCot, pbRefine].forEach((el) => el.addEventListener('change', updateBuilder));
      pbTask.addEventListener('input', updateBuilder);
      updateBuilder();
    }
  }

  function navigateTo(pageId, updateHash = true) {
    const page = academy.pages[pageId] || academy.pages['overview'];
    const actualId = page.id;

    if (updateHash) {
      history.replaceState(null, '', '#' + actualId);
    }

    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-page') === actualId);
    });

    const bc = document.getElementById('breadcrumb');
    if (bc) {
      bc.innerHTML = `<span>الدليل</span> <span>/</span> <strong>${page.title}</strong>`;
    }

    const idx = flatOrder.indexOf(actualId);
    const prevId = idx > 0 ? flatOrder[idx - 1] : null;
    const nextId = idx >= 0 && idx < flatOrder.length - 1 ? flatOrder[idx + 1] : null;
    const prevPage = prevId ? academy.pages[prevId] : null;
    const nextPage = nextId ? academy.pages[nextId] : null;

    const contentEl = document.getElementById('page-content');
    contentEl.innerHTML = `
      <header class="page-header">
        <span class="page-eyebrow">${page.badge}</span>
        <h1 class="page-title">${page.title}</h1>
        <p class="page-desc">${page.desc}</p>
      </header>

      ${page.render()}

      <div class="page-footer-nav">
        ${
          prevPage
            ? `<button class="pager-btn prev" data-go="${prevPage.id}">
                <span class="pager-dir">← السابق</span>
                <span class="pager-title">${prevPage.title}</span>
              </button>`
            : '<div></div>'
        }
        ${
          nextPage
            ? `<button class="pager-btn next" data-go="${nextPage.id}">
                <span class="pager-dir">التالي →</span>
                <span class="pager-title">${nextPage.title}</span>
              </button>`
            : '<div></div>'
        }
      </div>
    `;

    initInteractivePageFeatures();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function initTheme() {
    const saved = localStorage.getItem(STORAGE_THEME) || 'dark';
    applyTheme(saved);
    document.getElementById('theme-toggle').addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_THEME, theme);
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.innerHTML = theme === 'dark' ? `${SUN_SVG}<span>فاتح</span>` : `${MOON_SVG}<span>داكن</span>`;
    }
  }

  function initSearch() {
    const backdrop = document.getElementById('search-backdrop');
    const input = document.getElementById('search-input');
    const resultsEl = document.getElementById('search-results');

    function openSearch() {
      backdrop.classList.add('open');
      input.value = '';
      renderResults('');
      setTimeout(() => input.focus(), 50);
    }

    function closeSearch() {
      backdrop.classList.remove('open');
    }

    function renderResults(q) {
      const query = q.trim().toLowerCase();
      const matches = query
        ? pageSearchIndex.filter(
            (p) =>
              p.title.toLowerCase().includes(query) ||
              p.desc.toLowerCase().includes(query) ||
              p.text.toLowerCase().includes(query)
          )
        : pageSearchIndex;

      if (!matches.length) {
        resultsEl.innerHTML = `<div style="padding:20px;text-align:center;color:var(--text-muted)">لا توجد نتائج مطابقة لـ "${q}"</div>`;
        return;
      }

      resultsEl.innerHTML = matches
        .slice(0, 10)
        .map((m) => {
          let snippet = m.desc;
          if (query) {
            const pos = m.text.toLowerCase().indexOf(query);
            if (pos !== -1) {
              const start = Math.max(0, pos - 40);
              snippet = '...' + m.text.slice(start, start + 130) + '...';
            }
          }
          return `
            <button class="search-result-item" data-search-go="${m.id}">
              <div class="search-result-meta">${m.badge}</div>
              <div><strong>${m.title}</strong></div>
              <div class="search-result-snippet">${snippet}</div>
            </button>
          `;
        })
        .join('');

      resultsEl.querySelectorAll('[data-search-go]').forEach((btn) => {
        btn.addEventListener('click', () => {
          navigateTo(btn.getAttribute('data-search-go'));
          closeSearch();
        });
      });
    }

    document.getElementById('search-open-btn').addEventListener('click', openSearch);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeSearch();
    });
    input.addEventListener('input', () => renderResults(input.value));

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearch();
      } else if (e.key === 'Escape' && backdrop.classList.contains('open')) {
        closeSearch();
      }
    });
  }

  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebar-overlay').classList.remove('open');
  }

  function initMobileDrawer() {
    const menuBtn = document.getElementById('menu-btn');
    const overlay = document.getElementById('sidebar-overlay');
    menuBtn.addEventListener('click', () => {
      document.getElementById('sidebar').classList.toggle('open');
      overlay.classList.toggle('open');
    });
    overlay.addEventListener('click', closeMobileSidebar);
  }

  document.addEventListener('DOMContentLoaded', () => {
    buildSearchIndex();
    renderSidebar();
    initTheme();
    initSearch();
    initMobileDrawer();

    const initialHash = (location.hash || '').replace('#', '');
    const initialPage = academy.pages[initialHash] ? initialHash : 'overview';
    navigateTo(initialPage, false);
  });
})();
