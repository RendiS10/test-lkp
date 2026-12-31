'use strict';

(function () {
  const criteria = window.GRAPHOLOGY_CRITERIA || [];
  const coreKeys = criteria.filter((c) => c.required).map((c) => c.key);

  const state = {
    selected: {
      size: null,
      slant: null,
      pressure: null,
      spacing: null,
    },
    subjectName: '',
  };

  const els = {
    checklistContainer: document.getElementById('checklist-container'),
    subjectInput: document.getElementById('subject-name'),
    progressText: document.getElementById('progress-text'),
    statusBadge: document.getElementById('status-badge'),
    summaryBox: document.getElementById('summary-box'),
    copyBtn: document.getElementById('copy-btn'),
    copyFeedback: document.getElementById('copy-feedback'),
    resetBtn: document.getElementById('reset-btn'),
  };

  let copyTimerId = null;

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    })[char]);
  }

  function findOption(key, value) {
    const category = criteria.find((c) => c.key === key);
    return category ? category.options.find((opt) => opt.value === value) : null;
  }

  function buildSummaryText() {
    const hasAny = Object.values(state.selected).some((val) => val !== null);
    if (!hasAny) {
      return 'Pilih ciri tulisan di sebelah kiri (Ukuran, Kemiringan, dan Tekanan) untuk menyusun ringkasan analisis secara otomatis.';
    }

    const clientName = state.subjectName.trim() || 'Subjek';
    const lines = [`RINGKASAN ANALISIS TULISAN TANGAN — ${clientName.toUpperCase()}`, ''];
    const meanings = [];

    criteria.forEach((cat) => {
      const val = state.selected[cat.key];
      if (!val) return;
      const opt = findOption(cat.key, val);
      const cleanTitle = cat.title.replace(/^\d+\.\s*/, '').replace(/\s*\(.*?\)/g, '');
      lines.push(`• ${cleanTitle}: ${val}`);
      if (opt) meanings.push(opt.meaning);
    });

    if (meanings.length > 0) {
      lines.push('');
      lines.push('Gambaran Umum (Contoh):');
      lines.push(`Berdasarkan ciri tulisan yang dipilih, ${clientName} ${meanings.join(', serta ')}.`);
    }

    return lines.join('\n');
  }

  function renderChecklist() {
    els.checklistContainer.innerHTML = criteria
      .map((cat) => {
        const selectedValue = state.selected[cat.key];
        const optionsHtml = cat.options
          .map((opt) => {
            const isSelected = selectedValue === opt.value;
            return `
              <button
                type="button"
                data-key="${escapeHtml(cat.key)}"
                data-value="${escapeHtml(opt.value)}"
                aria-pressed="${isSelected}"
                class="option-card flex flex-col items-start rounded-xl border-2 p-3.5 text-left transition ${
                  isSelected
                    ? 'border-[#18181B] bg-[#F7F6F2] shadow-[0_2px_0_0_#18181B]'
                    : 'border-zinc-200 bg-white hover:border-zinc-400'
                }"
              >
                <div class="flex w-full items-center justify-between gap-2">
                  <span class="text-sm font-bold text-[#18181B]">${escapeHtml(opt.value)}</span>
                  <span
                    aria-hidden="true"
                    class="h-3.5 w-3.5 rounded-full border ${
                      isSelected ? 'border-[#C2410C] bg-[#C2410C]' : 'border-zinc-300 bg-white'
                    }"
                  ></span>
                </div>
                <span class="mt-1 text-xs text-zinc-500">${escapeHtml(opt.hint)}</span>
              </button>
            `;
          })
          .join('');

        return `
          <section class="rounded-2xl border border-zinc-200 bg-white p-5">
            <div class="mb-3 flex items-center justify-between gap-2">
              <h2 class="font-display text-base font-bold text-[#18181B]">${escapeHtml(cat.title)}</h2>
              ${
                selectedValue
                  ? `<span class="rounded-md bg-orange-50 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#C2410C]">${escapeHtml(selectedValue)}</span>`
                  : ''
              }
            </div>
            <div class="grid gap-2.5 sm:grid-cols-3">
              ${optionsHtml}
            </div>
          </section>
        `;
      })
      .join('');
  }

  function renderSummary() {
    const filledCore = coreKeys.filter((key) => state.selected[key] !== null).length;
    const hasAny = Object.values(state.selected).some((val) => val !== null);

    els.progressText.textContent = `${filledCore} dari ${coreKeys.length} ciri utama dipilih`;

    if (filledCore === coreKeys.length) {
      els.statusBadge.textContent = 'Siap Salin';
      els.statusBadge.className =
        'rounded-full bg-orange-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#C2410C]';
    } else {
      els.statusBadge.textContent = 'Draft';
      els.statusBadge.className =
        'rounded-full bg-zinc-100 px-2.5 py-1 font-mono text-[11px] font-semibold text-zinc-600';
    }

    els.copyBtn.disabled = !hasAny;
    els.summaryBox.textContent = buildSummaryText();
  }

  async function copySummary() {
    const text = els.summaryBox.textContent;
    if (!text) return;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', 'true');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }

      els.copyFeedback.classList.remove('hidden');
      if (copyTimerId) window.clearTimeout(copyTimerId);
      copyTimerId = window.setTimeout(() => {
        els.copyFeedback.classList.add('hidden');
      }, 2000);
    } catch {
      // Abaikan jika izin clipboard diblokir browser
    }
  }

  function resetAll() {
    Object.keys(state.selected).forEach((key) => {
      state.selected[key] = null;
    });
    state.subjectName = '';
    els.subjectInput.value = '';
    els.copyFeedback.classList.add('hidden');
    renderChecklist();
    renderSummary();
  }

  function bindEvents() {
    els.checklistContainer.addEventListener('click', (event) => {
      const btn = event.target.closest('button.option-card');
      if (!btn) return;
      const key = btn.getAttribute('data-key');
      const value = btn.getAttribute('data-value');
      if (!key || !value) return;

      state.selected[key] = state.selected[key] === value ? null : value;
      renderChecklist();
      renderSummary();
    });

    els.subjectInput.addEventListener('input', (event) => {
      state.subjectName = event.target.value;
      renderSummary();
    });

    els.copyBtn.addEventListener('click', copySummary);
    els.resetBtn.addEventListener('click', resetAll);
  }

  bindEvents();
  renderChecklist();
  renderSummary();
})();
