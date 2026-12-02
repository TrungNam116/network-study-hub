/**
 * app.js - Full Client-side Controller for NETWORK MASTER
 * Computer Networking Enterprise Hub
 * Covers 9 Chapters, 270 Slides, 225 Questions, 6 Simulators, Flashcards, Highlights & Notes
 */

// ==========================================
// 1. GLOBAL STATE & LOCAL STORAGE KEYS
// ==========================================
// Safe Data Getters
function getTheoryData() {
  if (typeof THEORY_DATA !== 'undefined') return THEORY_DATA;
  if (typeof window !== 'undefined' && getTheoryData()) return getTheoryData();
  return {};
}

function getChaptersMeta() {
  if (typeof CHAPTERS_METADATA !== 'undefined') return CHAPTERS_METADATA;
  if (typeof CHAPTERS_META !== 'undefined') return CHAPTERS_META;
  if (typeof window !== 'undefined' && (getChaptersMeta() || window.CHAPTERS_META)) {
    return getChaptersMeta() || window.CHAPTERS_META;
  }
  return [];
}

function getQuizData() {
  if (typeof QUIZ_DATA !== 'undefined') return QUIZ_DATA;
  if (typeof window !== 'undefined' && getQuizData()) return getQuizData();
  return [];
}

function getSimulatorsData() {
  if (typeof SIMULATORS_DATA !== 'undefined') return SIMULATORS_DATA;
  if (typeof window !== 'undefined' && getSimulatorsData()) return getSimulatorsData();
  return [];
}

function getFlashcardsData() {
  if (typeof FLASHCARDS_DATA !== 'undefined') return FLASHCARDS_DATA;
  if (typeof window !== 'undefined' && getFlashcardsData()) return getFlashcardsData();
  return [];
}

let currentTab = 'theory';
let currentChapter = 1;
let currentSlideFilter = '';

// LocalStorage helpers
const STORAGE_PREFIX = 'netmaster_';

function getStorage(key, defaultVal) {
  try {
    const val = localStorage.getItem(STORAGE_PREFIX + key);
    return val ? JSON.parse(val) : defaultVal;
  } catch (e) {
    return defaultVal;
  }
}

function setStorage(key, val) {
  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(val));
  } catch (e) {}
}

// User Stats
let userStats = getStorage('user_stats', {
  answered: 0,
  correct: 0,
  answeredMap: {}, // qId -> selectedIndex
  mistakes: [],    // array of qIds
  flagged: [],     // array of qIds
  learnedSlides: [] // array of slideKeys "chX_sY"
});

// Highlighting & Note State
let activeHighlightRange = null;
let selectedHighlightElement = null;

// Exam State
let examActive = false;
let examTimer = null;
let examSecondsLeft = 0;
let examQuestions = [];
let examAnswers = {};

// Flashcards State
let flashcardIndex = 0;
let flashcardsList = [];

// ==========================================
// 2. INITIALIZATION ON DOM LOAD
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  renderChapterSelectorBar();
  initGlobalSearch();
  initHighlightListener();
  switchTab('theory');
  updateGlobalStats();
});

// Render KaTeX safely
function renderMath() {
  if (window.renderMathInElement) {
    window.renderMathInElement(document.body, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false },
        { left: '\\(', right: '\\)', display: false },
        { left: '\\[', right: '\\]', display: true }
      ],
      throwOnError: false
    });
  }
}

// ==========================================
// 3. NAVIGATION & TABS
// ==========================================
function switchTab(tabId) {
  currentTab = tabId;

  // Update nav buttons
  document.querySelectorAll('[data-nav-tab]').forEach(btn => {
    if (btn.getAttribute('data-nav-tab') === tabId) {
      btn.className = 'nav-active px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap shadow-md';
    } else {
      btn.className = 'bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap';
    }
  });

  // Toggle tab sections
  const tabs = ['theory', 'models', 'quiz', 'exam', 'mistakes', 'flashcards'];
  tabs.forEach(t => {
    const el = document.getElementById(`tab-${t}`);
    if (el) {
      if (t === tabId) {
        el.classList.remove('hidden');
      } else {
        el.classList.add('hidden');
      }
    }
  });

  // Render content of active tab
  if (tabId === 'theory') renderTheoryTab();
  else if (tabId === 'models') renderModelsTab();
  else if (tabId === 'quiz') renderQuizTab();
  else if (tabId === 'exam') renderExamTab();
  else if (tabId === 'mistakes') renderMistakesTab();
  else if (tabId === 'flashcards') renderFlashcardsTab();

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function selectChapter(chId) {
  currentChapter = chId;
  renderChapterSelectorBar();
  
  if (currentTab === 'theory') renderTheoryTab();
  else if (currentTab === 'quiz') renderQuizTab();
  else if (currentTab === 'flashcards') renderFlashcardsTab();
  
  updateDrawerChapterInfo();
}

// Render the horizontal chapter selector pills
function renderChapterSelectorBar() {
  const container = document.getElementById('chapter-selector-bar');
  if (!container || !getChaptersMeta()) return;

  container.innerHTML = CHAPTERS_METADATA.map(ch => {
    const isActive = ch.id === currentChapter;
    // Calculate learned slides in this chapter
    const learnedInCh = (userStats.learnedSlides || []).filter(s => s.startsWith(`ch${ch.id}_`)).length;
    const totalSlides = ch.totalSlides || 30;
    const pct = Math.round((learnedInCh / totalSlides) * 100);

    return `
      <button 
        onclick="selectChapter(${ch.id})" 
        class="flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
          isActive 
            ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 ring-2 ring-blue-600/30' 
            : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
        }"
      >
        <span>${ch.code}: ${ch.title.split('&')[0].trim()}</span>
        <span class="px-1.5 py-0.5 rounded-full text-[10px] font-extrabold ${
          isActive ? 'bg-blue-700 text-white' : 'bg-slate-100 text-slate-500'
        }">
          ${pct > 0 ? pct + '%' : ch.totalSlides + 's'}
        </span>
      </button>
    `;
  }).join('');
}

// Update live performance stats in header
function updateGlobalStats() {
  const ansEl = document.getElementById('stat-answered-q');
  const accEl = document.getElementById('stat-accuracy');
  const misEl = document.getElementById('stat-mistakes-count');

  const totalAns = userStats.answered || 0;
  const correct = userStats.correct || 0;
  const mistakes = (userStats.mistakes || []).length;
  const acc = totalAns > 0 ? Math.round((correct / totalAns) * 100) : 0;

  if (ansEl) ansEl.textContent = totalAns;
  if (accEl) accEl.textContent = `${acc}%`;
  if (misEl) misEl.textContent = mistakes;
}

// ==========================================
// 4. TAB 1: THEORY & DETAILED SLIDES
// ==========================================
function renderTheoryTab() {
  const container = document.getElementById('theory-content');
  if (!container) return;

  const chData = getTheoryData() ? getTheoryData()[currentChapter] : null;
  if (!chData) {
    container.innerHTML = `<div class="p-8 text-center text-slate-500">Đang tải dữ liệu Chương ${currentChapter}...</div>`;
    return;
  }

  const meta = getChaptersMeta().find(c => c.id === currentChapter) || {};
  const learnedList = userStats.learnedSlides || [];
  const learnedCount = learnedList.filter(s => s.startsWith(`ch${currentChapter}_`)).length;
  const pct = Math.round((learnedCount / chData.slides.length) * 100);

  // Filter slides if search is active
  const filteredSlides = chData.slides.filter(s => {
    if (!currentSlideFilter) return true;
    const q = currentSlideFilter.toLowerCase();
    return s.title.toLowerCase().includes(q) ||
           s.core_summary.toLowerCase().includes(q) ||
           s.full_lecture.toLowerCase().includes(q) ||
           s.deep_dive.toLowerCase().includes(q) ||
           s.enterprise_insight.toLowerCase().includes(q);
  });

  let html = `
    <!-- Chapter Header Card -->
    <div class="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-900 rounded-3xl p-6 sm:p-8 text-white mb-8 shadow-xl relative overflow-hidden">
      <div class="absolute -right-10 -bottom-10 opacity-10 text-9xl font-black select-none pointer-events-none">
        ${meta.code || 'CH' + currentChapter}
      </div>

      <div class="relative z-10 max-w-3xl">
        <div class="flex items-center gap-2 mb-3">
          <span class="px-3 py-1 rounded-full text-xs font-black bg-blue-500 text-white tracking-wider uppercase">
            ${meta.code || 'CHƯƠNG ' + currentChapter}
          </span>
          <span class="text-xs text-slate-300 font-medium">Học phần Mạng Máy Tính Doanh Nghiệp</span>
        </div>

        <h2 class="text-2xl sm:text-3xl font-black tracking-tight leading-snug">
          ${chData.title}
        </h2>

        <p class="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
          ${chData.desc}
        </p>

        <!-- Progress and Filter Bar -->
        <div class="mt-6 pt-6 border-t border-slate-700/60 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div class="flex items-center gap-3">
            <span class="font-bold text-slate-300">Tiến độ bài học:</span>
            <div class="w-36 sm:w-48 bg-slate-800 rounded-full h-2.5 overflow-hidden p-0.5 border border-slate-700">
              <div class="bg-gradient-to-r from-blue-400 to-emerald-400 h-1.5 rounded-full transition-all duration-500" style="width: ${pct}%"></div>
            </div>
            <span class="font-bold text-emerald-400">${learnedCount}/${chData.slides.length} slide (${pct}%)</span>
          </div>

          <div class="flex items-center gap-2">
            <input 
              type="text" 
              placeholder="🔍 Lọc trong ${chData.slides.length} slide..." 
              value="${currentSlideFilter}"
              oninput="handleSlideFilter(this.value)"
              class="px-3 py-1.5 bg-slate-800/80 border border-slate-700 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-blue-400 text-xs w-48"
            >
            ${currentSlideFilter ? `<button onclick="handleSlideFilter('')" class="text-slate-400 hover:text-white text-xs">✕</button>` : ''}
          </div>
        </div>
      </div>
    </div>

    <!-- Slides List -->
    <div class="space-y-8" id="theory-slides-container">
  `;

  if (filteredSlides.length === 0) {
    html += `
      <div class="bg-white rounded-2xl p-8 text-center text-slate-500 border border-slate-200">
        Không tìm thấy slide nào khớp với từ khóa "${currentSlideFilter}".
      </div>
    `;
  } else {
    filteredSlides.forEach(slide => {
      const slideKey = `ch${currentChapter}_s${slide.slide_num}`;
      const isLearned = learnedList.includes(slideKey);

      html += `
        <article id="slide-${slide.slide_num}" class="bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md transition-all overflow-hidden">
          <!-- Slide Header Bar -->
          <div class="px-6 py-4 bg-slate-50/80 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              <span class="w-8 h-8 rounded-xl bg-blue-100 text-blue-800 font-black text-xs flex items-center justify-center">
                #${slide.slide_num}
              </span>
              <h3 class="font-extrabold text-slate-900 text-base sm:text-lg">
                ${slide.title}
              </h3>
            </div>

            <!-- Mark as Learned Checkbox -->
            <label class="flex items-center gap-2 cursor-pointer select-none text-xs font-semibold ${isLearned ? 'text-emerald-700' : 'text-slate-500 hover:text-slate-700'}">
              <input 
                type="checkbox" 
                ${isLearned ? 'checked' : ''} 
                onchange="toggleSlideLearned('${slideKey}', this.checked)"
                class="w-4 h-4 text-emerald-600 rounded-md border-slate-300 focus:ring-emerald-500"
              >
              <span>${isLearned ? '✓ Đã hoàn thành' : 'Đánh dấu đã hiểu'}</span>
            </label>
          </div>

          <!-- Slide Content Body (Side-by-Side: Original Slide & Full Lecture) -->
          <div class="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            <!-- Left Column: Original Slide Image & Core Summary (5 cols) -->
            <div class="lg:col-span-5 space-y-4">
              <!-- Slide Image with Zoom Modal trigger -->
              <div class="rounded-xl overflow-hidden border border-slate-200 shadow-xs bg-slate-900 relative group cursor-pointer" onclick="openImageModal('${slide.slide_img}', '${slide.title.replace(/'/g, "\\'")}')">
                <img 
                  src="${slide.slide_img}" 
                  alt="${slide.title}" 
                  loading="lazy"
                  class="w-full h-auto object-cover group-hover:scale-102 transition-transform duration-300"
                  onerror="this.parentElement.innerHTML='<div class=\'p-8 text-center text-slate-400 text-xs\'>🖼️ Hình ảnh slide gốc: ${slide.slide_img}</div>'"
                >
                <div class="absolute inset-0 bg-slate-900/30 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-xs font-bold transition-opacity">
                  🔍 Click để phóng to toàn màn hình
                </div>
              </div>

              <!-- Core Takeaway Card -->
              <div class="bg-blue-50/70 border border-blue-200/80 rounded-xl p-4">
                <div class="flex items-center gap-2 mb-1.5 text-blue-900 font-extrabold text-xs uppercase tracking-wider">
                  <span>💡</span>
                  <span>Tóm tắt cốt lõi (Core Takeaway):</span>
                </div>
                <p class="text-xs sm:text-[13px] text-blue-950 leading-relaxed font-medium">
                  ${slide.core_summary}
                </p>
              </div>

              <!-- High-Yield Exam Tip -->
              <div class="bg-amber-50/70 border border-amber-200/80 rounded-xl p-4">
                <div class="flex items-center gap-2 mb-1.5 text-amber-900 font-extrabold text-xs uppercase tracking-wider">
                  <span>🎯</span>
                  <span>Mẹo thi cử & Điểm mấu chốt:</span>
                </div>
                <p class="text-xs sm:text-[13px] text-amber-950 leading-relaxed">
                  ${slide.quiz_tip}
                </p>
              </div>
            </div>

            <!-- Right Column: Exhaustive Full Lecture & Deep Dive (7 cols) -->
            <div class="lg:col-span-7 space-y-4">
              <!-- Full Detailed Lecture (Selectable for Highlighting) -->
              <div class="theory-selectable text-xs sm:text-[13px] text-slate-700 leading-relaxed space-y-3 bg-slate-50/40 p-4 rounded-xl border border-slate-100">
                <div class="flex items-center gap-2 text-slate-900 font-extrabold text-xs uppercase tracking-wider border-b border-slate-200 pb-2 mb-2">
                  <span>📖</span>
                  <span>Nội Dung Giảng Dạy Toàn Diện:</span>
                </div>
                ${formatLectureMarkdown(slide.full_lecture)}
              </div>

              <!-- Deep-Dive Math / Protocol Details -->
              <div class="theory-selectable bg-indigo-50/50 border border-indigo-200/70 rounded-xl p-4 text-xs sm:text-[13px] text-indigo-950 leading-relaxed">
                <div class="flex items-center gap-2 mb-1.5 text-indigo-900 font-extrabold text-xs uppercase tracking-wider">
                  <span>🔬</span>
                  <span>Phân tích Chuyên sâu & Công thức Toán học:</span>
                </div>
                <div>${formatLectureMarkdown(slide.deep_dive)}</div>
              </div>

              <!-- Enterprise / Banking Insight -->
              <div class="theory-selectable bg-emerald-50/50 border border-emerald-200/70 rounded-xl p-4 text-xs sm:text-[13px] text-emerald-950 leading-relaxed">
                <div class="flex items-center gap-2 mb-1.5 text-emerald-900 font-extrabold text-xs uppercase tracking-wider">
                  <span>🏦</span>
                  <span>Ứng Dụng Thực Tế Trong Ngân Hàng & Doanh Nghiệp:</span>
                </div>
                <div>${formatLectureMarkdown(slide.enterprise_insight)}</div>
              </div>
            </div>

          </div>
        </article>
      `;
    });
  }

  html += `</div>`;
  container.innerHTML = html;

  // Re-apply saved highlights for this chapter
  applySavedHighlights();

  // Render KaTeX math formulas
  renderMath();
}

function handleSlideFilter(val) {
  currentSlideFilter = val;
  renderTheoryTab();
}

function toggleSlideLearned(slideKey, isChecked) {
  let list = userStats.learnedSlides || [];
  if (isChecked) {
    if (!list.includes(slideKey)) list.push(slideKey);
  } else {
    list = list.filter(k => k !== slideKey);
  }
  userStats.learnedSlides = list;
  setStorage('user_stats', userStats);
  renderChapterSelectorBar();
}

// Convert markdown-like syntax to clean HTML
function formatLectureMarkdown(text) {
  if (!text) return '';
  let str = text;

  // Code blocks ```...```
  str = str.replace(/```([\s\S]*?)```/g, (match, p1) => {
    return `<pre class="bg-slate-900 text-slate-100 p-3 rounded-xl overflow-x-auto my-2 text-xs font-mono leading-normal"><code>${escapeHtml(p1.trim())}</code></pre>`;
  });

  // Inline code `...`
  str = str.replace(/`([^`]+)`/g, '<code class="bg-slate-200/80 text-blue-900 font-mono px-1.5 py-0.5 rounded text-[11px]">$1</code>');

  // Bold text **...**
  str = str.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-extrabold text-slate-900">$1</strong>');

  // Bullet points
  const lines = str.split('\n');
  let inList = false;
  let res = [];

  for (let line of lines) {
    let trimmed = line.trim();
    if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      if (!inList) {
        res.push('<ul class="list-disc pl-5 space-y-1 my-1.5">');
        inList = true;
      }
      res.push(`<li>${trimmed.substring(2)}</li>`);
    } else {
      if (inList) {
        res.push('</ul>');
        inList = false;
      }
      if (trimmed.length > 0) {
        res.push(`<p class="my-1.5">${line}</p>`);
      }
    }
  }
  if (inList) res.push('</ul>');

  return res.join('');
}

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// Image Zoom Modal
function openImageModal(imgSrc, title) {
  let modal = document.getElementById('image-zoom-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'image-zoom-modal';
    modal.className = 'fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer';
    modal.onclick = () => modal.remove();
    document.body.appendChild(modal);
  }
  modal.innerHTML = `
    <div class="max-w-5xl w-full max-h-[90vh] flex flex-col items-center justify-center" onclick="event.stopPropagation()">
      <div class="flex items-center justify-between w-full pb-3 text-white">
        <h4 class="font-bold text-sm truncate">${title}</h4>
        <button onclick="document.getElementById('image-zoom-modal').remove()" class="text-white hover:text-slate-300 font-bold p-1">✕ Đóng</button>
      </div>
      <img src="${imgSrc}" alt="${title}" class="max-w-full max-h-[80vh] rounded-xl object-contain shadow-2xl border border-slate-700">
    </div>
  `;
}

// ==========================================
// 5. HIGHLIGHTING & NOTE ENGINE
// ==========================================
function getChapterHighlightsKey() {
  return `highlights_ch${currentChapter}`;
}

function getChapterNotesKey() {
  return `notes_ch${currentChapter}`;
}

function initHighlightListener() {
  document.addEventListener('mouseup', handleTextSelection);
  document.addEventListener('selectionchange', () => {
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed) {
      // Don't hide toolbar immediately if user clicked toolbar itself
    }
  });
}

function handleTextSelection(e) {
  const toolbar = document.getElementById('highlight-floating-toolbar');
  if (!toolbar) return;

  // If clicked inside the toolbar or inside a modal, ignore
  if (toolbar.contains(e.target) || e.target.closest('#note-modal-backdrop')) {
    return;
  }

  // If clicked an existing highlight
  const hlEl = e.target.closest('.user-highlight');
  if (hlEl) {
    selectedHighlightElement = hlEl;
    activeHighlightRange = null;
    showHighlightToolbarAtElement(hlEl);
    return;
  }

  // Check text selection inside theory
  const sel = window.getSelection();
  if (!sel || sel.isCollapsed || sel.rangeCount === 0) {
    hideHighlightToolbar();
    return;
  }

  const range = sel.getRangeAt(0);
  const container = document.getElementById('theory-content');
  if (!container || !container.contains(range.commonAncestorContainer)) {
    hideHighlightToolbar();
    return;
  }

  const text = sel.toString().trim();
  if (text.length < 2) {
    hideHighlightToolbar();
    return;
  }

  // Valid selection
  activeHighlightRange = range.cloneRange();
  selectedHighlightElement = null;
  showHighlightToolbarAtRange(range);
}

function showHighlightToolbarAtRange(range) {
  const toolbar = document.getElementById('highlight-floating-toolbar');
  const deleteBtn = document.getElementById('btn-toolbar-delete');
  if (!toolbar) return;

  if (deleteBtn) deleteBtn.classList.add('hidden');

  const rect = range.getBoundingClientRect();
  toolbar.style.left = `${rect.left + rect.width / 2 + window.scrollX}px`;
  toolbar.style.top = `${rect.top + window.scrollY}px`;
  toolbar.style.display = 'flex';
}

function showHighlightToolbarAtElement(el) {
  const toolbar = document.getElementById('highlight-floating-toolbar');
  const deleteBtn = document.getElementById('btn-toolbar-delete');
  if (!toolbar) return;

  if (deleteBtn) deleteBtn.classList.remove('hidden');

  const rect = el.getBoundingClientRect();
  toolbar.style.left = `${rect.left + rect.width / 2 + window.scrollX}px`;
  toolbar.style.top = `${rect.top + window.scrollY}px`;
  toolbar.style.display = 'flex';
}

function hideHighlightToolbar() {
  const toolbar = document.getElementById('highlight-floating-toolbar');
  if (toolbar) toolbar.style.display = 'none';
  selectedHighlightElement = null;
}

function handleToolbarColor(color) {
  if (selectedHighlightElement) {
    // Change color of existing highlight
    selectedHighlightElement.classList.remove('highlight-yellow', 'highlight-green', 'highlight-orange');
    selectedHighlightElement.classList.add(`highlight-${color}`);
    updateSavedHighlightColor(selectedHighlightElement.getAttribute('data-hl-id'), color);
    hideHighlightToolbar();
    return;
  }

  if (!activeHighlightRange) return;

  const hlId = 'hl_' + Date.now();
  const text = activeHighlightRange.toString();

  const mark = document.createElement('mark');
  mark.className = `user-highlight highlight-${color}`;
  mark.setAttribute('data-hl-id', hlId);
  mark.setAttribute('data-has-note', 'false');

  try {
    activeHighlightRange.surroundContents(mark);
  } catch (err) {
    // Fallback if cross-boundary
    const span = document.createElement('span');
    span.appendChild(activeHighlightRange.extractContents());
    mark.appendChild(span);
    activeHighlightRange.insertNode(mark);
  }

  // Save to localStorage
  saveHighlightRecord({
    id: hlId,
    chapter_id: currentChapter,
    text: text,
    color: color,
    note: '',
    createdAt: new Date().toISOString()
  });

  window.getSelection().removeAllRanges();
  hideHighlightToolbar();
  updateDrawerHighlightsList();
}

function handleToolbarAddNote() {
  let hlId = null;
  let text = '';
  let existingNote = '';

  if (selectedHighlightElement) {
    hlId = selectedHighlightElement.getAttribute('data-hl-id');
    text = selectedHighlightElement.innerText;
    const rec = findHighlightRecord(hlId);
    if (rec) existingNote = rec.note || '';
  } else if (activeHighlightRange) {
    // First apply default yellow highlight then open modal
    handleToolbarColor('yellow');
    const recs = getStorage(getChapterHighlightsKey(), []);
    const lastRec = recs[recs.length - 1];
    if (lastRec) {
      hlId = lastRec.id;
      text = lastRec.text;
    }
  }

  if (hlId) {
    openNoteModal(hlId, text, existingNote);
  }
}

function handleToolbarDelete() {
  if (selectedHighlightElement) {
    const hlId = selectedHighlightElement.getAttribute('data-hl-id');
    removeHighlightFromDOM(selectedHighlightElement);
    deleteHighlightRecord(hlId);
    hideHighlightToolbar();
    updateDrawerHighlightsList();
  }
}

// Note Modal Functions
let activeModalHlId = null;

function openNoteModal(hlId, quote, currentNote) {
  activeModalHlId = hlId;
  const modal = document.getElementById('note-modal-backdrop');
  const quoteEl = document.getElementById('note-modal-quote');
  const inputEl = document.getElementById('note-modal-input');

  if (quoteEl) quoteEl.textContent = quote;
  if (inputEl) {
    inputEl.value = currentNote;
    setTimeout(() => inputEl.focus(), 100);
  }
  if (modal) modal.classList.remove('hidden');
}

function closeNoteModal() {
  const modal = document.getElementById('note-modal-backdrop');
  if (modal) modal.classList.add('hidden');
  activeModalHlId = null;
}

function saveNoteModal() {
  const inputEl = document.getElementById('note-modal-input');
  if (!inputEl || !activeModalHlId) return;

  const noteText = inputEl.value.trim();
  updateHighlightNote(activeModalHlId, noteText);

  // Update DOM element note badge
  const el = document.querySelector(`[data-hl-id="${activeModalHlId}"]`);
  if (el) {
    el.setAttribute('data-has-note', noteText ? 'true' : 'false');
  }

  closeNoteModal();
  updateDrawerHighlightsList();
}

function handleDeleteHighlightFromModal() {
  if (activeModalHlId) {
    const el = document.querySelector(`[data-hl-id="${activeModalHlId}"]`);
    if (el) removeHighlightFromDOM(el);
    deleteHighlightRecord(activeModalHlId);
    closeNoteModal();
    updateDrawerHighlightsList();
  }
}

function removeHighlightFromDOM(el) {
  const parent = el.parentNode;
  while (el.firstChild) parent.insertBefore(el.firstChild, el);
  parent.removeChild(el);
}

// Storage Helpers for Highlights
function getHighlightsForChapter(chId) {
  return getStorage(`highlights_ch${chId}`, []);
}

function saveHighlightRecord(record) {
  const key = getChapterHighlightsKey();
  const list = getStorage(key, []);
  list.push(record);
  setStorage(key, list);
}

function findHighlightRecord(id) {
  const list = getStorage(getChapterHighlightsKey(), []);
  return list.find(r => r.id === id);
}

function updateSavedHighlightColor(id, newColor) {
  const key = getChapterHighlightsKey();
  const list = getStorage(key, []);
  const item = list.find(r => r.id === id);
  if (item) {
    item.color = newColor;
    setStorage(key, list);
  }
}

function updateHighlightNote(id, noteText) {
  const key = getChapterHighlightsKey();
  const list = getStorage(key, []);
  const item = list.find(r => r.id === id);
  if (item) {
    item.note = noteText;
    setStorage(key, list);
  }
}

function deleteHighlightRecord(id) {
  const key = getChapterHighlightsKey();
  let list = getStorage(key, []);
  list = list.filter(r => r.id !== id);
  setStorage(key, list);
}

// Apply Saved Highlights back into theory DOM
function applySavedHighlights() {
  const list = getStorage(getChapterHighlightsKey(), []);
  if (!list || list.length === 0) return;

  const container = document.getElementById('theory-content');
  if (!container) return;

  // Search and wrap text
  list.forEach(item => {
    if (!item.text || item.text.length < 2) return;
    highlightTextInContainer(container, item.text, item.id, item.color, !!item.note);
  });
}

function highlightTextInContainer(root, searchText, hlId, color, hasNote) {
  // Simple tree walker to find exact text node match
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
  let node;
  while ((node = walker.nextNode())) {
    // Ignore already highlighted nodes or scripts
    if (node.parentElement && (node.parentElement.classList.contains('user-highlight') || node.parentElement.tagName === 'SCRIPT')) {
      continue;
    }

    const idx = node.nodeValue.indexOf(searchText);
    if (idx !== -1) {
      const range = document.createRange();
      range.setStart(node, idx);
      range.setEnd(node, idx + searchText.length);

      const mark = document.createElement('mark');
      mark.className = `user-highlight highlight-${color || 'yellow'}`;
      mark.setAttribute('data-hl-id', hlId);
      mark.setAttribute('data-has-note', hasNote ? 'true' : 'false');

      try {
        range.surroundContents(mark);
        break;
      } catch (e) {}
    }
  }
}

// ==========================================
// 6. SLIDE-OVER NOTE DRAWER
// ==========================================
function toggleNotesDrawer() {
  const panel = document.getElementById('notes-drawer-panel');
  const backdrop = document.getElementById('notes-drawer-backdrop');
  if (!panel || !backdrop) return;

  const isOpen = !panel.classList.contains('translate-x-full');
  if (isOpen) {
    panel.classList.add('translate-x-full');
    backdrop.classList.add('hidden');
  } else {
    panel.classList.remove('translate-x-full');
    backdrop.classList.remove('hidden');
    updateDrawerChapterInfo();
    loadChapterFreeformNote();
    updateDrawerHighlightsList();
  }
}

function updateDrawerChapterInfo() {
  const titleEl = document.getElementById('drawer-chapter-title');
  if (titleEl && getChaptersMeta()) {
    const meta = getChaptersMeta().find(c => c.id === currentChapter);
    titleEl.textContent = meta ? `${meta.code}: ${meta.title}` : `Chương ${currentChapter}`;
  }

  // Update floating button count
  const allHighlights = getStorage(getChapterHighlightsKey(), []);
  const countBadge = document.getElementById('floating-notes-count');
  if (countBadge) countBadge.textContent = allHighlights.length;
}

let autoSaveTimer = null;
function handleAutoSaveChapterNote(val) {
  const indicator = document.getElementById('note-autosave-indicator');
  if (indicator) indicator.textContent = 'Đang lưu...';

  clearTimeout(autoSaveTimer);
  autoSaveTimer = setTimeout(() => {
    setStorage(getChapterNotesKey(), val);
    if (indicator) indicator.textContent = '✓ Đã tự động lưu';
  }, 500);
}

function loadChapterFreeformNote() {
  const textarea = document.getElementById('chapter-freeform-note');
  if (textarea) {
    textarea.value = getStorage(getChapterNotesKey(), '');
  }
}

function updateDrawerHighlightsList() {
  const container = document.getElementById('drawer-highlights-list');
  const countEl = document.getElementById('drawer-highlights-count');
  const list = getStorage(getChapterHighlightsKey(), []);

  if (countEl) countEl.textContent = list.length;
  updateDrawerChapterInfo();

  if (!container) return;

  if (list.length === 0) {
    container.innerHTML = `
      <div class="text-center py-6 text-slate-400 text-xs italic">
        Chưa có đoạn bôi đậm nào trong chương này.<br>
        Bôi đen bất kỳ văn bản nào trong bài học để highlight và ghi chú!
      </div>
    `;
    return;
  }

  container.innerHTML = list.map(item => {
    return `
      <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-2 hover:bg-slate-100 transition-colors">
        <div class="flex items-start justify-between gap-2">
          <blockquote class="user-highlight highlight-${item.color || 'yellow'} font-medium italic line-clamp-3">
            "${item.text}"
          </blockquote>
          <button onclick="handleDeleteDrawerHighlight('${item.id}')" class="text-rose-500 hover:text-rose-700 p-1 text-[11px]" title="Xóa">✕</button>
        </div>

        ${item.note ? `
          <div class="bg-white p-2.5 rounded-lg border border-slate-200/80 text-slate-700 text-[11px] flex items-start gap-1.5">
            <span>📝</span>
            <span class="flex-1">${item.note}</span>
          </div>
        ` : ''}

        <div class="flex items-center justify-between text-[10px] text-slate-400 pt-1">
          <span>${new Date(item.createdAt).toLocaleDateString('vi-VN')}</span>
          <button onclick="openNoteModal('${item.id}', '${item.text.replace(/'/g, "\\'")}', '${(item.note || '').replace(/'/g, "\\'")}')" class="text-blue-600 hover:underline font-semibold">
            ${item.note ? 'Sửa ghi chú' : '+ Thêm ghi chú'}
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function handleDeleteDrawerHighlight(id) {
  const el = document.querySelector(`[data-hl-id="${id}"]`);
  if (el) removeHighlightFromDOM(el);
  deleteHighlightRecord(id);
  updateDrawerHighlightsList();
}

function clearAllChapterHighlights() {
  if (confirm(`Bạn có chắc muốn xóa tất cả highlight và ghi chú của Chương ${currentChapter}?`)) {
    setStorage(getChapterHighlightsKey(), []);
    // Re-render theory tab to clear highlights from DOM
    if (currentTab === 'theory') renderTheoryTab();
    updateDrawerHighlightsList();
  }
}

function copyAllChapterNotes() {
  const list = getStorage(getChapterHighlightsKey(), []);
  const freeform = getStorage(getChapterNotesKey(), '');

  let text = `=== GHI CHÚ CHƯƠNG ${currentChapter} ===\n\n`;
  if (freeform) {
    text += `GHI CHÚ CHUNG:\n${freeform}\n\n`;
  }
  text += `CÁC ĐOẠN BÔI ĐẬM (${list.length}):\n`;
  list.forEach((item, idx) => {
    text += `${idx + 1}. "${item.text}"\n`;
    if (item.note) text += `   -> Ghi chú: ${item.note}\n`;
  });

  navigator.clipboard.writeText(text).then(() => {
    alert('Đã sao chép toàn bộ ghi chú của chương vào khay nhớ tạm (Clipboard)!');
  });
}

// Export / Import Notes as JSON
function exportAllNotes() {
  const backup = {};
  for (let i = 1; i <= 9; i++) {
    backup[`highlights_ch${i}`] = getStorage(`highlights_ch${i}`, []);
    backup[`notes_ch${i}`] = getStorage(`notes_ch${i}`, '');
  }
  backup.user_stats = getStorage('user_stats', {});

  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `network_master_notes_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function importNotesFromFile(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (event) => {
    try {
      const data = JSON.parse(event.target.result);
      for (let i = 1; i <= 9; i++) {
        if (data[`highlights_ch${i}`]) setStorage(`highlights_ch${i}`, data[`highlights_ch${i}`]);
        if (data[`notes_ch${i}`]) setStorage(`notes_ch${i}`, data[`notes_ch${i}`]);
      }
      if (data.user_stats) setStorage('user_stats', data.user_stats);
      alert('Nạp ghi chú thành công! Ứng dụng sẽ tự động tải lại.');
      window.location.reload();
    } catch (err) {
      alert('Tệp JSON không hợp lệ!');
    }
  };
  reader.readAsText(file);
}

// ==========================================
// 7. TAB 2: INTERACTIVE SIMULATORS (6 MODELS)
// ==========================================
let activeSimId = 'vlsm';

function renderModelsTab() {
  const container = document.getElementById('models-content');
  if (!container || !getSimulatorsData()) return;

  container.innerHTML = `
    <!-- Simulators Tab Nav -->
    <div class="bg-white rounded-2xl p-3 border border-slate-200 mb-6 flex flex-wrap gap-2 shadow-xs">
      ${getSimulatorsData().map(sim => {
        const isActive = sim.id === activeSimId;
        return `
          <button 
            onclick="switchSimulator('${sim.id}')" 
            class="px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              isActive 
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20' 
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }"
          >
            <span class="px-1.5 py-0.5 rounded text-[10px] ${isActive ? 'bg-blue-700' : 'bg-slate-200'}">${sim.badge}</span>
            <span>${sim.title.split('.')[1].trim()}</span>
          </button>
        `;
      }).join('')}
    </div>

    <!-- Simulator Container -->
    <div id="simulator-viewport" class="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
      <!-- Active simulator rendered here -->
    </div>
  `;

  renderActiveSimulator();
}

function switchSimulator(simId) {
  activeSimId = simId;
  renderModelsTab();
}

function renderActiveSimulator() {
  const vp = document.getElementById('simulator-viewport');
  if (!vp) return;

  if (activeSimId === 'vlsm') renderVlsmSimulator(vp);
  else if (activeSimId === 'tcp_handshake') renderTcpSimulator(vp);
  else if (activeSimId === 'encapsulation') renderEncapsulationSimulator(vp);
  else if (activeSimId === 'ospf_cost') renderOspfSimulator(vp);
  else if (activeSimId === 'acl_matcher') renderAclSimulator(vp);
  else if (activeSimId === 'vpn_tunnel') renderVpnSimulator(vp);
  
  renderMath();
}

// --- MODEL 1: VLSM SUBNET CALCULATOR ---
let vlsmInputs = [
  { name: 'Ban Giám Đốc & Kế Toán', hosts: 50 },
  { name: 'Phòng Giao Dịch Viên', hosts: 25 },
  { name: 'Vùng Máy Chủ DMZ', hosts: 14 },
  { name: 'Đường WAN Liên Chi Nhánh', hosts: 2 }
];

function renderVlsmSimulator(container) {
  container.innerHTML = `
    <div class="max-w-4xl mx-auto space-y-6">
      <div>
        <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-blue-100 text-blue-700 uppercase tracking-wider">Chương 4: Quy hoạch IP</span>
        <h3 class="text-xl sm:text-2xl font-black text-slate-900 mt-2">1. Bộ Tính Toán & Trực Quan Hóa Chia Mạng Con VLSM</h3>
        <p class="text-xs text-slate-500 mt-1 leading-relaxed">
          Nhập địa chỉ IP mạng gốc và danh sách số lượng host yêu cầu của từng phòng ban. Hệ thống tự động sắp xếp theo thứ tự giảm dần, tính toán chính xác Subnet Address, Subnet Mask, Usable Range, Broadcast và vẽ sơ đồ phân bổ.
        </p>
      </div>

      <!-- Input Bar -->
      <div class="bg-slate-50 p-5 rounded-2xl border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
        <div>
          <label class="block font-bold text-slate-700 mb-1">Địa chỉ IP mạng gốc:</label>
          <input type="text" id="vlsm-base-ip" value="192.168.1.0" class="w-full p-2 bg-white border border-slate-300 rounded-xl font-mono text-xs">
        </div>
        <div>
          <label class="block font-bold text-slate-700 mb-1">Prefix Mask gốc:</label>
          <select id="vlsm-base-prefix" class="w-full p-2 bg-white border border-slate-300 rounded-xl text-xs font-mono">
            <option value="24" selected>/24 (255.255.255.0 - 256 IPs)</option>
            <option value="23">/23 (255.255.254.0 - 512 IPs)</option>
            <option value="22">/22 (255.255.252.0 - 1024 IPs)</option>
            <option value="16">/16 (255.255.0.0 - 65536 IPs)</option>
          </select>
        </div>
        <div class="flex items-end">
          <button onclick="calculateVlsm()" class="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition-all text-xs">
            ⚡ Tính toán VLSM
          </button>
        </div>
      </div>

      <!-- Department Requirements Table -->
      <div class="space-y-3">
        <div class="flex items-center justify-between">
          <h4 class="font-bold text-xs uppercase tracking-wider text-slate-700">Danh sách phòng ban yêu cầu:</h4>
          <button onclick="addVlsmRow()" class="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-bold">+ Thêm phòng ban</button>
        </div>
        <div id="vlsm-rows-container" class="space-y-2">
          ${vlsmInputs.map((row, idx) => `
            <div class="flex items-center gap-3 p-2 bg-slate-50 rounded-xl border border-slate-200 text-xs">
              <span class="w-6 h-6 rounded-lg bg-blue-100 text-blue-800 font-bold flex items-center justify-center">${idx + 1}</span>
              <input type="text" value="${row.name}" onchange="updateVlsmRow(${idx}, 'name', this.value)" placeholder="Tên phòng ban" class="flex-1 p-1.5 bg-white border border-slate-200 rounded-lg text-xs">
              <div class="flex items-center gap-1.5">
                <span class="text-slate-500">Số host:</span>
                <input type="number" value="${row.hosts}" onchange="updateVlsmRow(${idx}, 'hosts', parseInt(this.value))" class="w-20 p-1.5 bg-white border border-slate-200 rounded-lg text-xs text-right font-mono font-bold">
              </div>
              <button onclick="deleteVlsmRow(${idx})" class="text-rose-500 hover:text-rose-700 font-bold px-2">✕</button>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Result Table Container -->
      <div id="vlsm-results" class="pt-4 border-t border-slate-200">
        <!-- Results rendered here -->
      </div>
    </div>
  `;
  calculateVlsm();
}

function updateVlsmRow(idx, field, val) {
  if (vlsmInputs[idx]) {
    vlsmInputs[idx][field] = val;
    calculateVlsm();
  }
}

function addVlsmRow() {
  vlsmInputs.push({ name: 'Phòng Mới ' + (vlsmInputs.length + 1), hosts: 10 });
  renderActiveSimulator();
}

function deleteVlsmRow(idx) {
  vlsmInputs.splice(idx, 1);
  renderActiveSimulator();
}

function ipToLong(ip) {
  return ip.split('.').reduce((acc, oct) => (acc << 8) + parseInt(oct), 0) >>> 0;
}

function longToIp(long) {
  return [
    (long >>> 24) & 255,
    (long >>> 16) & 255,
    (long >>> 8) & 255,
    long & 255
  ].join('.');
}

function calculateVlsm() {
  const resContainer = document.getElementById('vlsm-results');
  if (!resContainer) return;

  const baseIp = document.getElementById('vlsm-base-ip')?.value || '192.168.1.0';
  const basePrefix = parseInt(document.getElementById('vlsm-base-prefix')?.value || '24');

  // Sort subnets decreasing by required hosts
  const sorted = [...vlsmInputs].sort((a, b) => b.hosts - a.hosts);

  let currentIpLong = ipToLong(baseIp);
  const results = [];
  let totalAllocated = 0;

  for (let item of sorted) {
    const reqHosts = item.hosts || 2;
    // Find host bits h such that 2^h - 2 >= reqHosts
    let h = 2;
    while (Math.pow(2, h) - 2 < reqHosts) {
      h++;
    }
    const prefix = 32 - h;
    const blockSize = Math.pow(2, h);

    const netIp = longToIp(currentIpLong);
    const firstUsable = longToIp(currentIpLong + 1);
    const lastUsable = longToIp(currentIpLong + blockSize - 2);
    const broadcastIp = longToIp(currentIpLong + blockSize - 1);

    // Calculate subnet mask
    const maskLong = ((0xFFFFFFFF << (32 - prefix)) >>> 0);
    const maskStr = longToIp(maskLong);

    results.push({
      name: item.name,
      reqHosts: reqHosts,
      allocHosts: blockSize - 2,
      prefix: `/${prefix}`,
      mask: maskStr,
      netIp: netIp,
      usableRange: `${firstUsable} - ${lastUsable}`,
      broadcast: broadcastIp,
      blockSize: blockSize
    });

    currentIpLong += blockSize;
    totalAllocated += blockSize;
  }

  const totalAvailable = Math.pow(2, 32 - basePrefix);
  const isOverflow = totalAllocated > totalAvailable;

  resContainer.innerHTML = `
    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <h4 class="font-extrabold text-sm text-slate-900">Bảng Kết Quả Quy Hoạch VLSM Đã Tối Ưu:</h4>
        <span class="text-xs font-bold ${isOverflow ? 'text-rose-600' : 'text-emerald-600'}">
          Đã phân bổ: ${totalAllocated} / ${totalAvailable} IP (${Math.round((totalAllocated / totalAvailable) * 100)}%)
        </span>
      </div>

      ${isOverflow ? `
        <div class="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-xs font-semibold">
          ⚠️ CẢNH BÁO: Số lượng IP yêu cầu (${totalAllocated}) đã vượt quá không gian mạng gốc /${basePrefix} (${totalAvailable} IP). Hãy chọn dải mạng lớn hơn (/23 hoặc /16)!
        </div>
      ` : ''}

      <div class="overflow-x-auto rounded-xl border border-slate-200">
        <table class="w-full text-left text-xs">
          <thead class="bg-slate-100 text-slate-700 font-bold uppercase text-[10px]">
            <tr>
              <th class="p-3">Phòng ban</th>
              <th class="p-3 text-center">Cần / Cấp</th>
              <th class="p-3 font-mono">Prefix & Mask</th>
              <th class="p-3 font-mono">Network Address</th>
              <th class="p-3 font-mono">Usable IP Range</th>
              <th class="p-3 font-mono">Broadcast Address</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 font-mono">
            ${results.map((r, i) => `
              <tr class="${i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'} hover:bg-blue-50/50">
                <td class="p-3 font-sans font-bold text-slate-900">${r.name}</td>
                <td class="p-3 text-center font-sans">
                  <span class="text-slate-500">${r.reqHosts}</span> / <strong class="text-blue-700">${r.allocHosts}</strong>
                </td>
                <td class="p-3 text-blue-600 font-bold">${r.prefix} <span class="text-slate-400 font-normal">(${r.mask})</span></td>
                <td class="p-3 font-bold text-slate-800">${r.netIp}</td>
                <td class="p-3 text-emerald-700 font-medium">${r.usableRange}</td>
                <td class="p-3 text-rose-700">${r.broadcast}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// --- MODEL 2: TCP 3-WAY HANDSHAKE & TEARDOWN ---
let tcpStep = 0;
const tcpSteps = [
  {
    title: "Trạng thái khởi đầu (Closed & Listen)",
    clientState: "CLOSED",
    serverState: "LISTEN",
    packet: null,
    desc: "Máy chủ Web mở cổng 80 và chuyển sang trạng thái LISTEN chờ đón kết nối từ khách hàng. Máy khách ở trạng thái CLOSED chuẩn bị bắt tay."
  },
  {
    title: "Bước 1: Client gửi TCP SYN",
    clientState: "SYN_SENT",
    serverState: "LISTEN",
    packet: { from: "Client", to: "Server", flags: "SYN=1, ACK=0", seq: 1000, ack: 0, rwnd: 64240 },
    desc: "Client sinh số tuần tự ngẫu nhiên ban đầu ISN_c = 1000, bật cờ SYN=1, và gửi gói tin sang Server. Client chuyển sang trạng thái SYN_SENT."
  },
  {
    title: "Bước 2: Server gửi TCP SYN-ACK",
    clientState: "SYN_SENT",
    serverState: "SYN_RCVD",
    packet: { from: "Server", to: "Client", flags: "SYN=1, ACK=1", seq: 5000, ack: 1001, rwnd: 65535 },
    desc: "Server nhận được SYN, cấp phát hàng đợi dở dang trong RAM, sinh ISN_s = 5000, đặt ack = 1000 + 1 = 1001, và gửi lại SYN-ACK. Server chuyển sang trạng thái SYN_RCVD."
  },
  {
    title: "Bước 3: Client gửi TCP ACK (Kết nối hoàn tất!)",
    clientState: "ESTABLISHED",
    serverState: "ESTABLISHED",
    packet: { from: "Client", to: "Server", flags: "SYN=0, ACK=1", seq: 1001, ack: 5001, rwnd: 64240 },
    desc: "Client nhận được SYN-ACK, gửi lại gói ACK xác nhận ack = 5000 + 1 = 5001. CẢ HAI PHÍA ĐỀU CHUYỂN SANG TRẠNG THÁI ESTABLISHED! Kể từ đây dữ liệu có thể truyền hai chiều."
  },
  {
    title: "Giải phóng kết nối: Client gửi FIN (Bắt đầu 4 bước đóng)",
    clientState: "FIN_WAIT_1",
    serverState: "ESTABLISHED",
    packet: { from: "Client", to: "Server", flags: "FIN=1, ACK=1", seq: 1500, ack: 6500, rwnd: 64240 },
    desc: "Sau khi tải trang xong, Client muốn đóng kết nối: Bật cờ FIN=1 gửi sang Server. Chiều truyền từ Client sang Server bị đóng."
  },
  {
    title: "Server phản hồi ACK và sau đó gửi FIN",
    clientState: "TIME_WAIT",
    serverState: "LAST_ACK",
    packet: { from: "Server", to: "Client", flags: "FIN=1, ACK=1", seq: 6500, ack: 1501, rwnd: 65535 },
    desc: "Server xác nhận ACK và hoàn tất nốt dữ liệu còn dở rồi gửi FIN của riêng mình. Client gửi ACK cuối cùng và vào trạng thái TIME_WAIT (2xMSL)."
  }
];

function renderTcpSimulator(container) {
  const curr = tcpSteps[tcpStep];

  container.innerHTML = `
    <div class="max-w-4xl mx-auto space-y-6">
      <div>
        <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-blue-100 text-blue-700 uppercase tracking-wider">Chương 3: Tầng Giao Vận</span>
        <h3 class="text-xl sm:text-2xl font-black text-slate-900 mt-2">2. Mô Phỏng Tương Tác Bắt Tay 3 Bước TCP (3-Way Handshake)</h3>
        <p class="text-xs text-slate-500 mt-1 leading-relaxed">
          Từng bước theo dõi sự biến đổi trạng thái của Client và Server, cờ điều khiển SYN, ACK, FIN, số tuần tự Sequence và Acknowledgment Number.
        </p>
      </div>

      <!-- Controls -->
      <div class="flex items-center justify-between bg-slate-50 p-4 rounded-2xl border border-slate-200">
        <div class="flex items-center gap-2">
          <button onclick="changeTcpStep(tcpStep - 1)" ${tcpStep === 0 ? 'disabled' : ''} class="px-3.5 py-1.5 bg-white border border-slate-300 disabled:opacity-40 text-slate-700 font-bold rounded-xl text-xs">
            ◀ Bước trước
          </button>
          <button onclick="changeTcpStep(tcpStep + 1)" ${tcpStep === tcpSteps.length - 1 ? 'disabled' : ''} class="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white font-bold rounded-xl shadow-md text-xs">
            Bước tiếp theo ▶
          </button>
          <button onclick="changeTcpStep(0)" class="px-3 py-1.5 text-slate-500 hover:text-slate-800 text-xs font-semibold">
            🔄 Đặt lại
          </button>
        </div>
        <span class="text-xs font-extrabold text-blue-700">Bước ${tcpStep + 1} / ${tcpSteps.length}</span>
      </div>

      <!-- Visual Machine Diagram -->
      <div class="grid grid-cols-1 md:grid-cols-12 gap-6 items-center py-6">
        <!-- Client Node (4 cols) -->
        <div class="md:col-span-4 bg-slate-900 text-white p-5 rounded-2xl text-center space-y-2 border border-slate-700 shadow-md">
          <div class="w-12 h-12 mx-auto rounded-full bg-blue-600 flex items-center justify-center text-xl font-bold">💻</div>
          <h4 class="font-extrabold text-sm">TCP Client (Browser)</h4>
          <p class="text-[11px] text-slate-400 font-mono">192.168.1.10:49152</p>
          <div class="pt-2">
            <span class="text-[10px] text-slate-400 uppercase tracking-wider block">Trạng thái:</span>
            <span class="inline-block px-3 py-1 rounded-full text-xs font-mono font-black ${
              curr.clientState === 'ESTABLISHED' ? 'bg-emerald-500 text-white' : 'bg-slate-800 text-yellow-400'
            }">${curr.clientState}</span>
          </div>
        </div>

        <!-- Wire / Packet Transfer Area (4 cols) -->
        <div class="md:col-span-4 flex flex-col items-center justify-center space-y-3 min-h-[140px]">
          ${curr.packet ? `
            <div class="w-full bg-blue-50 border border-blue-300 rounded-xl p-3 shadow-md text-center space-y-1 packet-pulse">
              <div class="text-[10px] font-bold text-blue-800 uppercase tracking-wider flex items-center justify-center gap-1">
                <span>${curr.packet.from === 'Client' ? '➡️ Client gửi' : '⬅️ Server gửi'}</span>
                <span class="font-mono bg-blue-200 px-1.5 py-0.5 rounded text-blue-900">${curr.packet.flags}</span>
              </div>
              <div class="text-xs font-mono font-bold text-slate-800">
                seq=${curr.packet.seq} | ack=${curr.packet.ack}
              </div>
              <div class="text-[10px] text-slate-500 font-mono">
                rwnd=${curr.packet.rwnd} bytes
              </div>
            </div>
          ` : `
            <div class="text-slate-400 text-xs italic">Chưa có gói tin trên đường truyền</div>
          `}
        </div>

        <!-- Server Node (4 cols) -->
        <div class="md:col-span-4 bg-slate-900 text-white p-5 rounded-2xl text-center space-y-2 border border-slate-700 shadow-md">
          <div class="w-12 h-12 mx-auto rounded-full bg-indigo-600 flex items-center justify-center text-xl font-bold">🖥️</div>
          <h4 class="font-extrabold text-sm">TCP Server (Web)</h4>
          <p class="text-[11px] text-slate-400 font-mono">203.0.113.10:80</p>
          <div class="pt-2">
            <span class="text-[10px] text-slate-400 uppercase tracking-wider block">Trạng thái:</span>
            <span class="inline-block px-3 py-1 rounded-full text-xs font-mono font-black ${
              curr.serverState === 'ESTABLISHED' ? 'bg-emerald-500 text-white' : 'bg-slate-800 text-yellow-400'
            }">${curr.serverState}</span>
          </div>
        </div>
      </div>

      <!-- Description Card -->
      <div class="bg-blue-50 p-4 rounded-2xl border border-blue-200 text-xs text-blue-950">
        <strong class="font-bold text-blue-900">${curr.title}:</strong> ${curr.desc}
      </div>
    </div>
  `;
}

function changeTcpStep(newStep) {
  if (newStep >= 0 && newStep < tcpSteps.length) {
    tcpStep = newStep;
    renderActiveSimulator();
  }
}

// --- MODEL 3: 5-LAYER PACKET ENCAPSULATION ---
let customEncapsMsg = "GET /index.html HTTP/1.1";

function renderEncapsulationSimulator(container) {
  container.innerHTML = `
    <div class="max-w-4xl mx-auto space-y-6">
      <div>
        <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-blue-100 text-blue-700 uppercase tracking-wider">Chương 1 & 2: Mô Hình 5 Tầng</span>
        <h3 class="text-xl sm:text-2xl font-black text-slate-900 mt-2">3. Trực Quan Hóa Quá Trình Đóng Gói (Encapsulation)</h3>
        <p class="text-xs text-slate-500 mt-1 leading-relaxed">
          Xem từng tầng mạng thêm tiêu đề (Header) của mình vào dữ liệu để biến thông điệp HTTP thành Segment, Packet, Frame và Dãy bit trên đường truyền.
        </p>
      </div>

      <!-- Input Message -->
      <div class="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex items-center gap-3 text-xs">
        <label class="font-bold text-slate-700 whitespace-nowrap">Thông điệp Ứng dụng:</label>
        <input 
          type="text" 
          id="encaps-input-msg" 
          value="${customEncapsMsg}" 
          oninput="customEncapsMsg = this.value; renderActiveSimulator();" 
          class="flex-1 p-2 bg-white border border-slate-300 rounded-xl font-mono text-xs"
        >
      </div>

      <!-- 5-Layer Encapsulation Stack Breakdown -->
      <div class="space-y-4">
        <!-- Layer 5: Application -->
        <div class="p-4 bg-purple-50 border border-purple-200 rounded-2xl space-y-1">
          <div class="flex items-center justify-between text-xs font-bold text-purple-900">
            <span>TẦNG 5: ỨNG DỤNG (Application Layer)</span>
            <span class="font-mono bg-purple-200 px-2 py-0.5 rounded text-[10px]">PDU: Message</span>
          </div>
          <div class="p-2.5 bg-white rounded-xl border border-purple-100 font-mono text-xs text-purple-950">
            ${escapeHtml(customEncapsMsg)}
          </div>
        </div>

        <!-- Layer 4: Transport -->
        <div class="p-4 bg-blue-50 border border-blue-200 rounded-2xl space-y-2">
          <div class="flex items-center justify-between text-xs font-bold text-blue-900">
            <span>TẦNG 4: GIAO VẬN (Transport Layer) - Đóng gói TCP Segment</span>
            <span class="font-mono bg-blue-200 px-2 py-0.5 rounded text-[10px]">PDU: Segment</span>
          </div>
          <div class="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span class="px-2.5 py-1.5 bg-blue-600 text-white rounded-lg font-bold">TCP Header (20 bytes): Port 49152 -> 80 | Seq=1 | Flags=ACK</span>
            <span class="flex-1 p-1.5 bg-white rounded-lg border border-blue-200 text-slate-700 truncate">${escapeHtml(customEncapsMsg)}</span>
          </div>
        </div>

        <!-- Layer 3: Network -->
        <div class="p-4 bg-indigo-50 border border-indigo-200 rounded-2xl space-y-2">
          <div class="flex items-center justify-between text-xs font-bold text-indigo-900">
            <span>TẦNG 3: MẠNG (Network Layer) - Đóng gói IPv4 Packet</span>
            <span class="font-mono bg-indigo-200 px-2 py-0.5 rounded text-[10px]">PDU: Datagram / Packet</span>
          </div>
          <div class="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span class="px-2.5 py-1.5 bg-indigo-600 text-white rounded-lg font-bold">IPv4 Header (20 bytes): 192.168.1.10 -> 203.0.113.10 | TTL=64 | Proto=6</span>
            <span class="px-2 py-1 bg-blue-100 rounded text-blue-900 text-[11px]">[TCP Segment]</span>
          </div>
        </div>

        <!-- Layer 2: Data Link -->
        <div class="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl space-y-2">
          <div class="flex items-center justify-between text-xs font-bold text-emerald-900">
            <span>TẦNG 2: LIÊN KẾT DỮ LIỆU (Data Link Layer) - Đóng gói Ethernet Frame</span>
            <span class="font-mono bg-emerald-200 px-2 py-0.5 rounded text-[10px]">PDU: Frame</span>
          </div>
          <div class="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span class="px-2 py-1 bg-emerald-700 text-white rounded-lg font-bold">Ethernet Header (14B): MAC Src -> MAC Dst</span>
            <span class="px-2 py-1 bg-indigo-100 rounded text-indigo-900 text-[11px]">[IP Packet]</span>
            <span class="px-2 py-1 bg-emerald-700 text-white rounded-lg font-bold">FCS Trailer (4B CRC-32)</span>
          </div>
        </div>

        <!-- Layer 1: Physical -->
        <div class="p-4 bg-slate-900 text-white rounded-2xl space-y-2">
          <div class="flex items-center justify-between text-xs font-bold text-slate-300">
            <span>TẦNG 1: VẬT LÝ (Physical Layer) - Tín hiệu Bitstream trên dây cáp</span>
            <span class="font-mono bg-slate-800 px-2 py-0.5 rounded text-[10px] text-cyan-400">PDU: Bit</span>
          </div>
          <div class="font-mono text-xs text-cyan-300 tracking-widest break-all overflow-hidden h-8 flex items-center">
            01000111 01000101 01010100 00100000 00101111 01101001 01101110 01100100 01100101 01111000 ...
          </div>
        </div>
      </div>
    </div>
  `;
}

// --- MODEL 4: OSPF DIJKSTRA SHORTEST PATH EXPLORER ---
let ospfLinkBroken = false;
let ospfBandwidthR2R4 = 100; // Mbps

function renderOspfSimulator(container) {
  // Calculate cost = 10^8 / BW
  // FastEthernet 100 Mbps -> Cost 1
  // Gigabit 1000 Mbps -> Cost 1 (default reference BW 100M)
  // Serial 1.544 Mbps -> Cost 64
  // Serial 64 kbps -> Cost 1562
  const costR1R2 = 1; // 100M
  const costR1R3 = 10; // 10M
  const costR3R4 = 1; // 100M
  const costR2R4 = ospfLinkBroken ? 9999 : Math.max(1, Math.round(100 / ospfBandwidthR2R4));

  // Path 1: R1 -> R2 -> R4 = costR1R2 + costR2R4
  const path1Cost = costR1R2 + costR2R4;
  // Path 2: R1 -> R3 -> R4 = costR1R3 + costR3R4 = 10 + 1 = 11
  const path2Cost = costR1R3 + costR3R4;

  const bestPath = path1Cost < path2Cost ? 'Path 1: R1 -> R2 -> R4' : 'Path 2: R1 -> R3 -> R4';

  container.innerHTML = `
    <div class="max-w-4xl mx-auto space-y-6">
      <div>
        <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-blue-100 text-blue-700 uppercase tracking-wider">Chương 7: Định Tuyến Động OSPF</span>
        <h3 class="text-xl sm:text-2xl font-black text-slate-900 mt-2">4. Ma Trận Tính Toán Metric OSPF & Tìm Đường Đi Tối Ưu (Dijkstra)</h3>
        <p class="text-xs text-slate-500 mt-1 leading-relaxed">
          Khám phá giải thuật Shortest Path First của OSPF. Điều chỉnh băng thông hoặc thử nghiệm cắt đứt liên kết giữa Router 2 và Router 4 để quan sát OSPF tự động tìm đường thay thế.
        </p>
      </div>

      <!-- Controls -->
      <div class="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs">
        <div class="flex items-center gap-3">
          <label class="font-bold text-slate-700">Băng thông link R2-R4:</label>
          <select onchange="ospfBandwidthR2R4 = parseInt(this.value); renderActiveSimulator();" class="p-1.5 bg-white border border-slate-300 rounded-lg font-mono">
            <option value="100" ${ospfBandwidthR2R4 === 100 ? 'selected' : ''}>100 Mbps (FastEthernet, Cost = 1)</option>
            <option value="10" ${ospfBandwidthR2R4 === 10 ? 'selected' : ''}>10 Mbps (Ethernet, Cost = 10)</option>
            <option value="2" ${ospfBandwidthR2R4 === 2 ? 'selected' : ''}>2 Mbps (E1 line, Cost = 50)</option>
          </select>
        </div>

        <button onclick="ospfLinkBroken = !ospfLinkBroken; renderActiveSimulator();" class="px-4 py-2 rounded-xl font-bold transition-all ${
          ospfLinkBroken ? 'bg-emerald-600 hover:bg-emerald-700 text-white' : 'bg-rose-600 hover:bg-rose-700 text-white shadow-md'
        }">
          ${ospfLinkBroken ? '✓ Nối lại cáp R2-R4' : '✂️ Cắt đứt cáp R2-R4 (Mô phỏng đứt cáp)'}
        </button>
      </div>

      <!-- Topology Diagram -->
      <div class="bg-slate-900 text-white p-6 rounded-3xl relative overflow-hidden">
        <div class="grid grid-cols-3 gap-6 text-center py-4">
          
          <!-- Column 1: Source R1 -->
          <div class="flex flex-col items-center justify-center">
            <div class="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center text-2xl font-black shadow-lg">R1</div>
            <span class="text-xs font-bold mt-2">Hội Sở (Source)</span>
            <span class="text-[10px] text-slate-400 font-mono">RID: 1.1.1.1</span>
          </div>

          <!-- Column 2: Intermediate Routers (R2 and R3) -->
          <div class="space-y-8 flex flex-col justify-between">
            <div class="p-3 bg-slate-800 rounded-2xl border ${bestPath.includes('R2') ? 'border-emerald-500 ring-2 ring-emerald-500/30' : 'border-slate-700'}">
              <span class="text-base font-black">R2 (Core WAN 1)</span>
              <p class="text-[10px] text-slate-400">Cost từ R1: 1</p>
            </div>
            <div class="p-3 bg-slate-800 rounded-2xl border ${bestPath.includes('R3') ? 'border-emerald-500 ring-2 ring-emerald-500/30' : 'border-slate-700'}">
              <span class="text-base font-black">R3 (Core WAN 2)</span>
              <p class="text-[10px] text-slate-400">Cost từ R1: 10</p>
            </div>
          </div>

          <!-- Column 3: Destination R4 -->
          <div class="flex flex-col items-center justify-center">
            <div class="w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center text-2xl font-black shadow-lg">R4</div>
            <span class="text-xs font-bold mt-2">Chi Nhánh (Dest)</span>
            <span class="text-[10px] text-slate-400 font-mono">RID: 4.4.4.4</span>
          </div>

        </div>

        <!-- Result Box inside topology -->
        <div class="mt-4 pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
          <div>
            <span class="text-slate-400">Đường 1 (qua R2): </span>
            <strong class="${ospfLinkBroken ? 'text-rose-400 line-through' : 'text-slate-200'}">Cost = 1 + ${costR2R4} = ${path1Cost}</strong>
            <span class="mx-3 text-slate-600">|</span>
            <span class="text-slate-400">Đường 2 (qua R3): </span>
            <strong class="text-slate-200">Cost = 10 + 1 = 11</strong>
          </div>
          <div class="px-3 py-1 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 font-bold">
            OSPF chọn: ${bestPath}
          </div>
        </div>
      </div>
    </div>
  `;
}

// --- MODEL 5: CISCO ACL RULE MATCHER ---
let aclTestPacket = {
  srcIp: "203.162.10.10",
  dstIp: "192.168.100.10",
  protocol: "tcp",
  dstPort: 80
};

const defaultAclRules = [
  { seq: 10, action: 'permit', proto: 'tcp', src: 'any', dst: '192.168.100.10', port: 80, desc: 'Cho phép Web HTTP vào DMZ Server' },
  { seq: 20, action: 'permit', proto: 'tcp', src: 'any', dst: '192.168.100.10', port: 443, desc: 'Cho phép Web HTTPS vào DMZ Server' },
  { seq: 30, action: 'deny', proto: 'ip', src: 'any', dst: '192.168.1.0/24', port: null, desc: 'Chặn toàn bộ lưu lượng thâm nhập Inside LAN' },
  { seq: 40, action: 'permit', proto: 'ip', src: 'any', dst: 'any', port: null, desc: 'Cho phép các lưu lượng hợp lệ còn lại' }
];

function renderAclSimulator(container) {
  // Test packet against rules
  let matchedRule = null;
  for (let rule of defaultAclRules) {
    if (rule.proto !== 'ip' && rule.proto !== aclTestPacket.protocol) continue;
    if (rule.port && rule.port !== aclTestPacket.dstPort) continue;
    if (rule.dst === '192.168.1.0/24' && aclTestPacket.dstIp.startsWith('192.168.1.')) {
      matchedRule = rule;
      break;
    }
    if (rule.dst === aclTestPacket.dstIp || rule.dst === 'any') {
      matchedRule = rule;
      break;
    }
  }

  // If none matched, Implicit Deny
  const finalAction = matchedRule ? matchedRule.action : 'deny (Implicit Deny Any)';

  container.innerHTML = `
    <div class="max-w-4xl mx-auto space-y-6">
      <div>
        <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-blue-100 text-blue-700 uppercase tracking-wider">Chương 8: Tường Lửa & ACL</span>
        <h3 class="text-xl sm:text-2xl font-black text-slate-900 mt-2">5. Trình Giả Lập & Kiểm Tra Luật Tường Lửa Cisco ACL</h3>
        <p class="text-xs text-slate-500 mt-1 leading-relaxed">
          Nhập thông số gói tin thử nghiệm để quan sát router kiểm tra danh sách Access Control List tuần tự từ trên xuống dưới (Top-Down), thực thi quy tắc khớp đầu tiên (First-Match) hoặc kích hoạt Implicit Deny All.
        </p>
      </div>

      <!-- Packet Tester Inputs -->
      <div class="bg-slate-50 p-5 rounded-2xl border border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div>
          <label class="block font-bold text-slate-700 mb-1">IP Nguồn (Source):</label>
          <input type="text" value="${aclTestPacket.srcIp}" onchange="aclTestPacket.srcIp = this.value; renderActiveSimulator();" class="w-full p-2 bg-white border border-slate-300 rounded-xl font-mono text-xs">
        </div>
        <div>
          <label class="block font-bold text-slate-700 mb-1">IP Đích (Dest):</label>
          <input type="text" value="${aclTestPacket.dstIp}" onchange="aclTestPacket.dstIp = this.value; renderActiveSimulator();" class="w-full p-2 bg-white border border-slate-300 rounded-xl font-mono text-xs">
        </div>
        <div>
          <label class="block font-bold text-slate-700 mb-1">Giao thức:</label>
          <select onchange="aclTestPacket.protocol = this.value; renderActiveSimulator();" class="w-full p-2 bg-white border border-slate-300 rounded-xl font-mono text-xs">
            <option value="tcp" ${aclTestPacket.protocol === 'tcp' ? 'selected' : ''}>TCP</option>
            <option value="udp" ${aclTestPacket.protocol === 'udp' ? 'selected' : ''}>UDP</option>
            <option value="icmp" ${aclTestPacket.protocol === 'icmp' ? 'selected' : ''}>ICMP (Ping)</option>
          </select>
        </div>
        <div>
          <label class="block font-bold text-slate-700 mb-1">Cổng Đích (Port):</label>
          <input type="number" value="${aclTestPacket.dstPort}" onchange="aclTestPacket.dstPort = parseInt(this.value); renderActiveSimulator();" class="w-full p-2 bg-white border border-slate-300 rounded-xl font-mono text-xs">
        </div>
      </div>

      <!-- Quick Preset Buttons -->
      <div class="flex flex-wrap items-center gap-2 text-xs">
        <span class="text-slate-500 font-bold">Thử nhanh:</span>
        <button onclick="setAclPreset('outside_to_dmz_http')" class="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-700 font-semibold">Outside -> DMZ Web HTTP (Port 80)</button>
        <button onclick="setAclPreset('outside_to_dmz_ssh')" class="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-700 font-semibold">Outside -> DMZ SSH (Port 22)</button>
        <button onclick="setAclPreset('outside_to_inside_ping')" class="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-700 font-semibold">Outside -> Inside LAN (Attack Ping)</button>
      </div>

      <!-- Rules Evaluation Table -->
      <div class="space-y-2">
        <h4 class="font-extrabold text-xs text-slate-700 uppercase tracking-wider">Danh sách quy tắc DMZ_POLICY:</h4>
        <div class="space-y-2">
          ${defaultAclRules.map(r => {
            const isMatch = matchedRule && matchedRule.seq === r.seq;
            return `
              <div class="p-3 rounded-xl border flex items-center justify-between text-xs transition-all ${
                isMatch 
                  ? (r.action === 'permit' ? 'bg-emerald-50 border-emerald-400 ring-2 ring-emerald-400/40' : 'bg-rose-50 border-rose-400 ring-2 ring-rose-400/40')
                  : 'bg-white border-slate-200 opacity-60'
              }">
                <div class="flex items-center gap-3 font-mono">
                  <span class="text-slate-400 font-bold">${r.seq}</span>
                  <span class="px-2 py-0.5 rounded font-black text-white ${r.action === 'permit' ? 'bg-emerald-600' : 'bg-rose-600'}">
                    ${r.action.toUpperCase()}
                  </span>
                  <span>${r.proto} ${r.src} ${r.dst} ${r.port ? 'eq ' + r.port : ''}</span>
                </div>
                <div class="flex items-center gap-2">
                  <span class="text-slate-500 text-[11px]">${r.desc}</span>
                  ${isMatch ? `<span class="px-2 py-0.5 rounded-full bg-slate-900 text-white font-extrabold text-[10px]">MATCHED!</span>` : ''}
                </div>
              </div>
            `;
          }).join('')}

          <!-- Implicit Deny Row -->
          <div class="p-3 rounded-xl border bg-slate-50 border-slate-200 text-xs flex items-center justify-between font-mono ${
            !matchedRule ? 'ring-2 ring-rose-500 bg-rose-50 border-rose-400 font-bold text-rose-900' : 'opacity-40 text-slate-400'
          }">
            <div class="flex items-center gap-3">
              <span>999</span>
              <span class="px-2 py-0.5 rounded bg-rose-900 text-white font-black">DENY</span>
              <span>ip any any (Implicit Deny All)</span>
            </div>
            <span>Tự động chặn nếu không khớp các luật trên</span>
          </div>
        </div>
      </div>

      <!-- Verdict Card -->
      <div class="p-4 rounded-2xl flex items-center justify-between ${
        finalAction.includes('permit') ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/20' : 'bg-rose-600 text-white shadow-lg shadow-rose-500/20'
      }">
        <div>
          <span class="text-xs uppercase tracking-wider block font-bold opacity-80">Kết quả kiểm tra gói tin:</span>
          <strong class="text-lg font-black">${finalAction.toUpperCase()}</strong>
        </div>
        <span class="text-xs font-medium">
          ${finalAction.includes('permit') ? '✓ Gói tin được Router cho phép chuyển tiếp an toàn' : '❌ Gói tin bị Tường lửa tiêu hủy ngay tại cổng (Dropped)'}
        </span>
      </div>
    </div>
  `;
}

function setAclPreset(preset) {
  if (preset === 'outside_to_dmz_http') {
    aclTestPacket = { srcIp: '203.162.10.10', dstIp: '192.168.100.10', protocol: 'tcp', dstPort: 80 };
  } else if (preset === 'outside_to_dmz_ssh') {
    aclTestPacket = { srcIp: '203.162.10.10', dstIp: '192.168.100.10', protocol: 'tcp', dstPort: 22 };
  } else if (preset === 'outside_to_inside_ping') {
    aclTestPacket = { srcIp: '203.162.10.10', dstIp: '192.168.1.10', protocol: 'icmp', dstPort: 0 };
  }
  renderActiveSimulator();
}

// --- MODEL 6: OPENVPN TUNNELING & AES ENCAPSULATION ---
function renderVpnSimulator(container) {
  container.innerHTML = `
    <div class="max-w-4xl mx-auto space-y-6">
      <div>
        <span class="px-2.5 py-1 rounded-full text-[10px] font-black bg-blue-100 text-blue-700 uppercase tracking-wider">Chương 9: Bảo Mật Kênh Truyền VPN</span>
        <h3 class="text-xl sm:text-2xl font-black text-slate-900 mt-2">6. Trực Quan Hóa Đóng Gói Đường Hầm OpenVPN</h3>
        <p class="text-xs text-slate-500 mt-1 leading-relaxed">
          Mổ xẻ quá trình một gói tin nội bộ mang địa chỉ Private IP được mã hóa bằng AES-256-GCM, gắn mã xác thực HMAC và bọc bên trong một IP Header Public mới để chuyển tiếp qua Internet.
        </p>
      </div>

      <!-- Interactive Comparison: Inside Tunnel vs Outside Wire -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <!-- View 1: Original Inner Packet (tun0 interface) -->
        <div class="bg-slate-50 border border-slate-200 p-5 rounded-2xl space-y-3">
          <div class="flex items-center justify-between">
            <h4 class="font-bold text-xs uppercase tracking-wider text-slate-800">1. Góc nhìn từ Card mạng ảo (tun0):</h4>
            <span class="px-2 py-0.5 bg-blue-100 text-blue-800 rounded font-mono text-[10px] font-bold">Văn bản rõ (Cleartext)</span>
          </div>

          <div class="p-3 bg-white rounded-xl border border-slate-200 font-mono text-xs space-y-1 text-slate-800">
            <div><strong>Source IP:</strong> 10.8.0.2 (Client Virtual IP)</div>
            <div><strong>Dest IP:</strong> 192.168.10.100 (Core Database)</div>
            <div><strong>Protocol:</strong> ICMP Echo (ping)</div>
            <div><strong>Payload:</strong> "SELECT * FROM accounts WHERE id=1"</div>
          </div>
          <p class="text-[11px] text-slate-500 italic">
            Người dùng tại máy khách và máy chủ nội bộ nhìn thấy gói tin này như đang ngồi chung mạng LAN.
          </p>
        </div>

        <!-- View 2: Wire Encapsulated Packet (Physical eth0 on Internet) -->
        <div class="bg-slate-900 text-white p-5 rounded-2xl space-y-3 border border-slate-800 shadow-md">
          <div class="flex items-center justify-between">
            <h4 class="font-bold text-xs uppercase tracking-wider text-slate-200">2. Góc nhìn Wireshark ngoài Internet (eth0):</h4>
            <span class="px-2 py-0.5 bg-emerald-950 text-emerald-400 border border-emerald-800 rounded font-mono text-[10px] font-bold">Đã mã hóa AES-256</span>
          </div>

          <div class="p-3 bg-slate-800/80 rounded-xl border border-slate-700 font-mono text-xs space-y-1">
            <div class="text-blue-400"><strong>Public Src IP:</strong> 198.51.100.50 (User FTTH IP)</div>
            <div class="text-blue-400"><strong>Public Dst IP:</strong> 203.0.113.10 (HQ Gateway)</div>
            <div class="text-indigo-400"><strong>Transport:</strong> UDP Port 1194</div>
            <div class="text-emerald-400 break-all text-[11px]">
              <strong>Encrypted Payload:</strong> 4a f2 89 c1 0e 7b 3d 9f 8a 2c ... (AES-GCM Ciphertext)
            </div>
          </div>
          <p class="text-[11px] text-slate-400 italic">
            Tin tặc nghe lén trên Internet chỉ thấy gói tin UDP cổng 1194 với dữ liệu nhị phân ngẫu nhiên, không thể đọc trộm thông tin.
          </p>
        </div>

      </div>
    </div>
  `;
}

// ==========================================
// 8. TAB 3: QUIZ QUESTIONS BANK (225 QUESTIONS)
// ==========================================
let quizChapterFilter = 'all';
let quizDifficultyFilter = 'all';

function renderQuizTab() {
  const container = document.getElementById('quiz-content');
  if (!container || !getQuizData()) return;

  const filtered = getQuizData().filter(q => {
    if (quizChapterFilter !== 'all' && q.chapter_id !== parseInt(quizChapterFilter)) return false;
    if (quizDifficultyFilter !== 'all' && q.difficulty !== quizDifficultyFilter) return false;
    return true;
  });

  container.innerHTML = `
    <!-- Quiz Filters Bar -->
    <div class="bg-white rounded-2xl p-4 border border-slate-200 mb-6 flex flex-wrap items-center justify-between gap-4 shadow-xs">
      <div class="flex flex-wrap items-center gap-3 text-xs">
        <div>
          <label class="font-bold text-slate-600 mr-1.5">Lọc theo chương:</label>
          <select onchange="quizChapterFilter = this.value; renderQuizTab();" class="p-1.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold">
            <option value="all" ${quizChapterFilter === 'all' ? 'selected' : ''}>Tất cả 9 chương (225 câu)</option>
            ${getChaptersMeta().map(c => `
              <option value="${c.id}" ${quizChapterFilter === String(c.id) ? 'selected' : ''}>${c.code}: ${c.title.split('&')[0].trim()}</option>
            `).join('')}
          </select>
        </div>

        <div>
          <label class="font-bold text-slate-600 mr-1.5">Độ khó:</label>
          <select onchange="quizDifficultyFilter = this.value; renderQuizTab();" class="p-1.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold">
            <option value="all" ${quizDifficultyFilter === 'all' ? 'selected' : ''}>Tất cả độ khó</option>
            <option value="Dễ" ${quizDifficultyFilter === 'Dễ' ? 'selected' : ''}>Dễ</option>
            <option value="Trung bình" ${quizDifficultyFilter === 'Trung bình' ? 'selected' : ''}>Trung bình</option>
            <option value="Khó" ${quizDifficultyFilter === 'Khó' ? 'selected' : ''}>Khó</option>
          </select>
        </div>
      </div>

      <div class="text-xs text-slate-500 font-semibold">
        Hiển thị <strong>${filtered.length}</strong> câu hỏi
      </div>
    </div>

    <!-- Questions List -->
    <div class="space-y-6">
      ${filtered.map((q, idx) => renderQuizCard(q, idx + 1)).join('')}
    </div>
  `;

  renderMath();
}

function renderQuizCard(q, displayNum) {
  const answeredIdx = userStats.answeredMap ? userStats.answeredMap[q.id] : undefined;
  const isAnswered = answeredIdx !== undefined;
  const isCorrect = isAnswered && answeredIdx === q.answer;
  const isFlagged = (userStats.flagged || []).includes(q.id);

  return `
    <div id="quiz-card-${q.id}" class="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-xs space-y-4">
      <div class="flex items-center justify-between gap-2 text-xs">
        <div class="flex items-center gap-2">
          <span class="px-2.5 py-0.5 rounded-full font-black text-[10px] bg-blue-100 text-blue-700">
            CHƯƠNG ${q.chapter_id}
          </span>
          <span class="text-slate-400">•</span>
          <span class="text-slate-500 font-semibold">${q.tag}</span>
          <span class="text-slate-400">•</span>
          <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${
            q.difficulty === 'Dễ' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
            q.difficulty === 'Trung bình' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
            'bg-rose-50 text-rose-700 border border-rose-200'
          }">${q.difficulty}</span>
        </div>

        <button onclick="toggleFlagQuestion(${q.id})" class="text-xs font-bold transition-colors ${isFlagged ? 'text-amber-500' : 'text-slate-300 hover:text-slate-500'}">
          ${isFlagged ? '🚩 Đã gắn cờ' : '🏳️ Gắn cờ'}
        </button>
      </div>

      <!-- Question Text -->
      <h4 class="text-sm sm:text-base font-extrabold text-slate-900 leading-snug">
        Câu ${displayNum || q.id}: ${q.question}
      </h4>

      <!-- 4 Options -->
      <div class="space-y-2">
        ${q.options.map((opt, oIdx) => {
          let btnClass = "bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200";

          if (isAnswered) {
            if (oIdx === q.answer) {
              btnClass = "bg-emerald-100 border-emerald-500 text-emerald-950 font-bold ring-1 ring-emerald-500";
            } else if (oIdx === answeredIdx) {
              btnClass = "bg-rose-100 border-rose-500 text-rose-950 font-bold";
            } else {
              btnClass = "bg-slate-50 opacity-60 text-slate-500 border-slate-200";
            }
          }

          const optLabels = ['A', 'B', 'C', 'D'];

          return `
            <button 
              onclick="handleSelectAnswer(${q.id}, ${oIdx})" 
              ${isAnswered ? 'disabled' : ''}
              class="w-full text-left p-3.5 rounded-xl border text-xs sm:text-[13px] transition-all flex items-start gap-3 ${btnClass}"
            >
              <span class="w-6 h-6 rounded-lg font-bold flex items-center justify-center text-xs shrink-0 ${
                isAnswered && oIdx === q.answer ? 'bg-emerald-600 text-white' : 
                isAnswered && oIdx === answeredIdx ? 'bg-rose-600 text-white' : 'bg-slate-200 text-slate-700'
              }">${optLabels[oIdx]}</span>
              <span class="leading-relaxed flex-1">${opt}</span>
            </button>
          `;
        }).join('')}
      </div>

      <!-- Explanation Card (Opens automatically after answering) -->
      ${isAnswered ? `
        <div class="p-4 rounded-xl text-xs space-y-1.5 ${isCorrect ? 'bg-emerald-50/80 border border-emerald-200 text-emerald-950' : 'bg-rose-50/80 border border-rose-200 text-rose-950'}">
          <div class="font-extrabold flex items-center gap-1.5 text-xs">
            <span>${isCorrect ? '✓ CHÍNH XÁC!' : '❌ CHƯA CHÍNH XÁC!'}</span>
            <span>Đáp án đúng là ${['A', 'B', 'C', 'D'][q.answer]}</span>
          </div>
          <p class="leading-relaxed text-[12px] opacity-90">${q.explanation}</p>
        </div>
      ` : ''}
    </div>
  `;
}

function handleSelectAnswer(qId, selectedIdx) {
  const q = getQuizData().find(item => item.id === qId);
  if (!q) return;

  if (!userStats.answeredMap) userStats.answeredMap = {};
  if (userStats.answeredMap[qId] !== undefined) return; // already answered

  userStats.answeredMap[qId] = selectedIdx;
  userStats.answered = (userStats.answered || 0) + 1;

  if (selectedIdx === q.answer) {
    userStats.correct = (userStats.correct || 0) + 1;
    // If was in mistakes, remove
    userStats.mistakes = (userStats.mistakes || []).filter(id => id !== qId);
  } else {
    // Add to mistakes
    if (!userStats.mistakes) userStats.mistakes = [];
    if (!userStats.mistakes.includes(qId)) userStats.mistakes.push(qId);
  }

  setStorage('user_stats', userStats);
  updateGlobalStats();

  // Re-render this question card
  const card = document.getElementById(`quiz-card-${qId}`);
  if (card) {
    card.outerHTML = renderQuizCard(q);
    renderMath();
  }
}

function toggleFlagQuestion(qId) {
  if (!userStats.flagged) userStats.flagged = [];
  if (userStats.flagged.includes(qId)) {
    userStats.flagged = userStats.flagged.filter(id => id !== qId);
  } else {
    userStats.flagged.push(qId);
  }
  setStorage('user_stats', userStats);
  renderQuizTab();
}

// ==========================================
// 9. TAB 4: TIMED EXAM SIMULATOR
// ==========================================
function renderExamTab() {
  const container = document.getElementById('exam-content');
  if (!container || !getQuizData()) return;

  if (!examActive) {
    // Setup Screen
    container.innerHTML = `
      <div class="max-w-xl mx-auto bg-white rounded-3xl p-8 border border-slate-200 shadow-sm text-center space-y-6">
        <div class="w-16 h-16 mx-auto rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center text-3xl font-black">
          ⏱️
        </div>
        
        <div>
          <h3 class="text-2xl font-black text-slate-900">Thi Thử Tính Giờ Chuẩn Doanh Nghiệp</h3>
          <p class="text-xs text-slate-500 mt-2 leading-relaxed">
            Hệ thống sẽ trích xuất ngẫu nhiên các câu hỏi từ toàn bộ 9 chương. Hãy tập trung cao độ, đồng hồ sẽ đếm ngược và tự động thu bài khi hết giờ.
          </p>
        </div>

        <div class="grid grid-cols-2 gap-4 text-left text-xs bg-slate-50 p-4 rounded-2xl border border-slate-200">
          <div>
            <label class="block font-bold text-slate-700 mb-1">Số lượng câu hỏi:</label>
            <select id="exam-num-q" class="w-full p-2 bg-white border border-slate-300 rounded-xl font-bold">
              <option value="20">20 câu (Cơ bản)</option>
              <option value="40" selected>40 câu (Tiêu chuẩn)</option>
              <option value="60">60 câu (Chuyên sâu)</option>
            </select>
          </div>
          <div>
            <label class="block font-bold text-slate-700 mb-1">Thời gian làm bài:</label>
            <select id="exam-minutes" class="w-full p-2 bg-white border border-slate-300 rounded-xl font-bold">
              <option value="20">20 phút</option>
              <option value="40" selected>40 phút</option>
              <option value="60">60 phút</option>
            </select>
          </div>
        </div>

        <button onclick="startExam()" class="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-2xl shadow-lg shadow-blue-500/25 transition-all text-sm">
          🚀 BẮT ĐẦU THI NGAY
        </button>
      </div>
    `;
  } else {
    // Exam in Progress Screen
    const mins = Math.floor(examSecondsLeft / 60);
    const secs = examSecondsLeft % 60;
    const timeStr = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

    container.innerHTML = `
      <div class="space-y-6">
        <!-- Floating Exam Header -->
        <div class="bg-white rounded-2xl p-4 border border-slate-200 shadow-md sticky top-20 z-30 flex items-center justify-between">
          <div>
            <h4 class="font-extrabold text-sm text-slate-900">BÀI THI ĐANG DIỄN RA</h4>
            <p class="text-xs text-slate-500">Đã trả lời: ${Object.keys(examAnswers).length} / ${examQuestions.length} câu</p>
          </div>

          <div class="flex items-center gap-4">
            <div class="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-xl font-mono text-base font-black ${examSecondsLeft < 300 ? 'bg-rose-600 animate-pulse' : ''}">
              <span>⏱️</span>
              <span>${timeStr}</span>
            </div>

            <button onclick="submitExam()" class="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs shadow-md">
              NỘP BÀI SỚM ✓
            </button>
          </div>
        </div>

        <!-- Questions in Exam -->
        <div class="space-y-6">
          ${examQuestions.map((q, idx) => {
            const chosen = examAnswers[q.id];
            return `
              <div class="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
                <div class="flex items-center justify-between text-xs text-slate-500 font-bold">
                  <span>Câu ${idx + 1} / ${examQuestions.length} (Chương ${q.chapter_id})</span>
                  <span>${q.difficulty}</span>
                </div>
                <h4 class="text-sm font-extrabold text-slate-900">${q.question}</h4>
                <div class="space-y-2">
                  ${q.options.map((opt, oIdx) => `
                    <button 
                      onclick="selectExamOption(${q.id}, ${oIdx})" 
                      class="w-full text-left p-3 rounded-xl border text-xs transition-all flex items-start gap-3 ${
                        chosen === oIdx ? 'bg-blue-600 text-white border-blue-600 font-bold' : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200'
                      }"
                    >
                      <span class="w-5 h-5 rounded flex items-center justify-center font-bold text-[11px] ${chosen === oIdx ? 'bg-blue-700 text-white' : 'bg-slate-200 text-slate-700'}">${['A', 'B', 'C', 'D'][oIdx]}</span>
                      <span class="flex-1">${opt}</span>
                    </button>
                  `).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
    renderMath();
  }
}

function startExam() {
  const numQ = parseInt(document.getElementById('exam-num-q')?.value || '40');
  const mins = parseInt(document.getElementById('exam-minutes')?.value || '40');

  // Shuffle and pick
  const shuffled = [...getQuizData()].sort(() => 0.5 - Math.random());
  examQuestions = shuffled.slice(0, numQ);
  examAnswers = {};
  examSecondsLeft = mins * 60;
  examActive = true;

  clearInterval(examTimer);
  examTimer = setInterval(() => {
    examSecondsLeft--;
    if (examSecondsLeft <= 0) {
      clearInterval(examTimer);
      alert('Hết giờ làm bài! Hệ thống tự động chấm điểm.');
      submitExam();
    } else {
      // Update timer display
      const mins = Math.floor(examSecondsLeft / 60);
      const secs = examSecondsLeft % 60;
      const timeEl = document.querySelector('#exam-content .font-mono span:last-child');
      if (timeEl) timeEl.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
  }, 1000);

  renderExamTab();
}

function selectExamOption(qId, oIdx) {
  examAnswers[qId] = oIdx;
  renderExamTab();
}

function submitExam() {
  clearInterval(examTimer);
  examActive = false;

  let correctCount = 0;
  examQuestions.forEach(q => {
    if (examAnswers[q.id] === q.answer) correctCount++;
    else {
      if (!userStats.mistakes) userStats.mistakes = [];
      if (!userStats.mistakes.includes(q.id)) userStats.mistakes.push(q.id);
    }
  });

  const total = examQuestions.length;
  const score = Math.round((correctCount / total) * 100);

  const container = document.getElementById('exam-content');
  if (container) {
    container.innerHTML = `
      <div class="max-w-2xl mx-auto bg-white rounded-3xl p-8 border border-slate-200 shadow-sm text-center space-y-6">
        <div class="w-20 h-20 mx-auto rounded-full ${score >= 70 ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'} flex items-center justify-center text-3xl font-black">
          ${score >= 70 ? '🏆' : '📚'}
        </div>

        <div>
          <h3 class="text-2xl font-black text-slate-900">KẾT QUẢ THI THỬ</h3>
          <p class="text-xs text-slate-500 mt-1">Hoàn thành bài thi lúc ${new Date().toLocaleTimeString('vi-VN')}</p>
        </div>

        <div class="grid grid-cols-3 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-center">
          <div>
            <span class="text-slate-400 text-[10px] uppercase block font-bold">Điểm số</span>
            <strong class="text-2xl font-black ${score >= 70 ? 'text-emerald-600' : 'text-rose-600'}">${score}/100</strong>
          </div>
          <div>
            <span class="text-slate-400 text-[10px] uppercase block font-bold">Số câu đúng</span>
            <strong class="text-2xl font-black text-slate-800">${correctCount}/${total}</strong>
          </div>
          <div>
            <span class="text-slate-400 text-[10px] uppercase block font-bold">Xếp loại</span>
            <strong class="text-2xl font-black ${score >= 80 ? 'text-emerald-600' : score >= 60 ? 'text-blue-600' : 'text-amber-600'}">
              ${score >= 80 ? 'Giỏi' : score >= 60 ? 'Khá' : 'Cần ôn thêm'}
            </strong>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <button onclick="renderExamTab()" class="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition-all">
            Thi lại đề khác 🔄
          </button>
          <button onclick="switchTab('mistakes')" class="flex-1 py-3 bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 font-bold rounded-xl text-xs transition-all">
            Xem lại câu làm sai ❌
          </button>
        </div>
      </div>
    `;
  }
}

// ==========================================
// 10. TAB 5: MISTAKES & FLAGGED QUESTIONS
// ==========================================
function renderMistakesTab() {
  const container = document.getElementById('mistakes-content');
  if (!container || !getQuizData()) return;

  const mistakeIds = userStats.mistakes || [];
  const flaggedIds = userStats.flagged || [];
  const combinedIds = Array.from(new Set([...mistakeIds, ...flaggedIds]));

  const list = getQuizData().filter(q => combinedIds.includes(q.id));

  container.innerHTML = `
    <div class="space-y-6">
      <div class="bg-white rounded-2xl p-6 border border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 class="text-lg font-black text-slate-900">Sổ Tay Câu Sai & Gắn Cờ (${list.length} câu)</h3>
          <p class="text-xs text-slate-500 mt-1">Tập trung ôn luyện lại những lỗ hổng kiến thức để đạt điểm tuyệt đối trong kỳ thi chính thức.</p>
        </div>

        ${list.length > 0 ? `
          <button onclick="clearAllMistakes()" class="px-3.5 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl text-xs font-bold transition-all">
            Dọn sạch câu sai 🗑️
          </button>
        ` : ''}
      </div>

      ${list.length === 0 ? `
        <div class="bg-white rounded-2xl p-12 text-center text-slate-400 space-y-3 border border-slate-200">
          <div class="text-4xl">🎉</div>
          <h4 class="font-bold text-slate-700">Tuyệt vời! Hiện tại bạn không có câu làm sai nào!</h4>
          <p class="text-xs">Hãy làm bài trắc nghiệm ở Tab "Ngân Hàng Trắc Nghiệm" hoặc "Thi Thử Tính Giờ" để hệ thống tự động ghi nhận câu sai vào đây.</p>
        </div>
      ` : `
        <div class="space-y-6">
          ${list.map((q, idx) => renderQuizCard(q, idx + 1)).join('')}
        </div>
      `}
    </div>
  `;

  renderMath();
}

function clearAllMistakes() {
  if (confirm('Bạn có chắc muốn xóa sạch danh sách câu sai?')) {
    userStats.mistakes = [];
    setStorage('user_stats', userStats);
    updateGlobalStats();
    renderMistakesTab();
  }
}

// ==========================================
// 11. TAB 6: FLASHCARDS
// ==========================================
let flashcardsChapterFilter = 'all';

function renderFlashcardsTab() {
  const container = document.getElementById('flashcards-content');
  if (!container || !getFlashcardsData()) return;

  flashcardsList = getFlashcardsData().filter(f => {
    if (flashcardsChapterFilter !== 'all' && f.chapter_id !== parseInt(flashcardsChapterFilter)) return false;
    return true;
  });

  if (flashcardIndex >= flashcardsList.length) flashcardIndex = 0;
  const currentCard = flashcardsList[flashcardIndex];

  container.innerHTML = `
    <div class="max-w-2xl mx-auto space-y-6">
      <!-- Filter -->
      <div class="flex items-center justify-between text-xs bg-white p-3 rounded-2xl border border-slate-200">
        <div class="flex items-center gap-2">
          <label class="font-bold text-slate-600">Lọc theo chương:</label>
          <select onchange="flashcardsChapterFilter = this.value; flashcardIndex = 0; renderFlashcardsTab();" class="p-1 bg-slate-50 border border-slate-300 rounded-lg text-xs font-semibold">
            <option value="all" ${flashcardsChapterFilter === 'all' ? 'selected' : ''}>Tất cả các chương (${getFlashcardsData().length} thẻ)</option>
            ${getChaptersMeta().map(c => `
              <option value="${c.id}" ${flashcardsChapterFilter === String(c.id) ? 'selected' : ''}>${c.code}: ${c.title.split('&')[0].trim()}</option>
            `).join('')}
          </select>
        </div>

        <span class="font-bold text-slate-500">${flashcardIndex + 1} / ${flashcardsList.length}</span>
      </div>

      <!-- 3D Flip Flashcard -->
      ${currentCard ? `
        <div class="flip-card h-80 sm:h-96 w-full" onclick="this.classList.toggle('flipped')">
          <div class="flip-card-inner">
            <!-- Front Face -->
            <div class="flip-card-front bg-gradient-to-tr from-slate-900 via-indigo-950 to-blue-900 text-white p-8 flex flex-col justify-between border border-slate-800 shadow-xl">
              <div class="flex items-center justify-between text-xs text-blue-300 font-bold">
                <span>CHƯƠNG ${currentCard.chapter_id}</span>
                <span class="text-[10px] bg-blue-600/50 px-2 py-0.5 rounded-full">Bấm để lật thẻ 🔄</span>
              </div>
              <div class="my-auto">
                <h4 class="text-xl sm:text-2xl font-black leading-snug tracking-tight">${currentCard.front}</h4>
              </div>
              <div class="text-[11px] text-slate-400">Khái niệm / Định nghĩa / Công thức</div>
            </div>

            <!-- Back Face -->
            <div class="flip-card-back bg-white text-slate-800 p-8 flex flex-col justify-between border border-slate-200 shadow-xl text-left overflow-y-auto">
              <div class="flex items-center justify-between text-xs text-slate-400 font-bold border-b border-slate-100 pb-2">
                <span>GIẢI NGHĨA CHI TIẾT</span>
                <span class="text-[10px] bg-slate-100 px-2 py-0.5 rounded-full">Bấm để lật lại 🔄</span>
              </div>
              <div class="my-auto py-3 text-xs sm:text-sm font-medium leading-relaxed text-slate-800 whitespace-pre-line">
                ${currentCard.back}
              </div>
              <div class="text-[10px] text-slate-400 pt-2 border-t border-slate-100">Đã kiểm chứng chuẩn giáo trình</div>
            </div>
          </div>
        </div>
      ` : '<div class="p-8 text-center text-slate-400">Không có thẻ flashcard nào trong chương này.</div>'}

      <!-- Next / Prev Controls -->
      <div class="flex items-center justify-between gap-4">
        <button onclick="changeFlashcard(-1)" class="flex-1 py-3 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold rounded-2xl text-xs transition-all">
          ◀ Thẻ trước
        </button>
        <button onclick="changeFlashcard(1)" class="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl text-xs transition-all shadow-md">
          Thẻ tiếp theo ▶
        </button>
      </div>
    </div>
  `;

  renderMath();
}

function changeFlashcard(delta) {
  if (flashcardsList.length === 0) return;
  flashcardIndex = (flashcardIndex + delta + flashcardsList.length) % flashcardsList.length;
  renderFlashcardsTab();
}

// ==========================================
// 12. GLOBAL SEARCH POPUP MODAL
// ==========================================
function initGlobalSearch() {
  const input = document.getElementById('global-search-input');
  if (!input) return;

  input.addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    if (q.length < 2) {
      closeSearchResultsPopup();
      return;
    }
    showSearchResultsPopup(q);
  });
}

function showSearchResultsPopup(q) {
  let popup = document.getElementById('search-results-popup');
  if (!popup) {
    popup = document.createElement('div');
    popup.id = 'search-results-popup';
    popup.className = 'fixed inset-x-4 top-20 max-w-2xl mx-auto z-50 bg-white rounded-3xl p-6 shadow-2xl border border-slate-200 max-h-[80vh] overflow-y-auto space-y-4';
    document.body.appendChild(popup);
  }

  // Search slides
  const matchedSlides = [];
  if (getTheoryData()) {
    for (let chId in getTheoryData()) {
      for (let s of getTheoryData()[chId].slides) {
        if (s.title.toLowerCase().includes(q) || s.core_summary.toLowerCase().includes(q) || s.full_lecture.toLowerCase().includes(q)) {
          matchedSlides.push({ chId, ...s });
        }
      }
    }
  }

  // Search questions
  const matchedQuestions = (getQuizData() || []).filter(item => {
    return item.question.toLowerCase().includes(q) || item.explanation.toLowerCase().includes(q);
  });

  popup.innerHTML = `
    <div class="flex items-center justify-between pb-3 border-b border-slate-100">
      <div class="flex items-center gap-2">
        <span class="text-base">🔍</span>
        <h4 class="font-extrabold text-sm text-slate-900">Kết quả tìm kiếm cho "${escapeHtml(q)}"</h4>
      </div>
      <button onclick="closeSearchResultsPopup()" class="text-slate-400 hover:text-slate-700 font-bold p-1">✕</button>
    </div>

    <!-- Slides Results -->
    <div class="space-y-2">
      <h5 class="text-xs font-bold text-slate-500 uppercase tracking-wider">Slide bài giảng (${matchedSlides.length}):</h5>
      ${matchedSlides.slice(0, 5).map(s => `
        <div onclick="jumpToSlide(${s.chId}, ${s.slide_num})" class="p-3 bg-slate-50 hover:bg-blue-50 rounded-xl border border-slate-200 cursor-pointer transition-colors text-xs">
          <div class="flex items-center gap-2 font-bold text-blue-700">
            <span>Chương ${s.chId} • Slide #${s.slide_num}</span>
            <span class="text-slate-800 font-extrabold truncate">${s.title}</span>
          </div>
          <p class="text-[11px] text-slate-500 mt-1 line-clamp-2">${s.core_summary}</p>
        </div>
      `).join('')}
    </div>

    <!-- Questions Results -->
    <div class="space-y-2 pt-2 border-t border-slate-100">
      <h5 class="text-xs font-bold text-slate-500 uppercase tracking-wider">Câu hỏi trắc nghiệm (${matchedQuestions.length}):</h5>
      ${matchedQuestions.slice(0, 5).map(item => `
        <div onclick="jumpToQuiz(${item.chapter_id}, ${item.id})" class="p-3 bg-slate-50 hover:bg-blue-50 rounded-xl border border-slate-200 cursor-pointer transition-colors text-xs">
          <div class="font-bold text-slate-900 line-clamp-1">Chương ${item.chapter_id}: ${item.question}</div>
          <p class="text-[11px] text-slate-500 mt-1 line-clamp-1">${item.explanation}</p>
        </div>
      `).join('')}
    </div>
  `;
}

function closeSearchResultsPopup() {
  const popup = document.getElementById('search-results-popup');
  if (popup) popup.remove();
}

function jumpToSlide(chId, slideNum) {
  closeSearchResultsPopup();
  selectChapter(parseInt(chId));
  switchTab('theory');
  setTimeout(() => {
    const el = document.getElementById(`slide-${slideNum}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 200);
}

function jumpToQuiz(chId, qId) {
  closeSearchResultsPopup();
  quizChapterFilter = String(chId);
  switchTab('quiz');
  setTimeout(() => {
    const el = document.getElementById(`quiz-card-${qId}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 200);
}
