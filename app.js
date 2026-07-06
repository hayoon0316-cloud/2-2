/* ===== 2학년 2반 SPA Application ===== */

const STORAGE_KEY = 'homeroom22_assessments';
const DAY_KEYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const WEEKDAY_KO = ['일', '월', '화', '수', '목', '금', '토'];

let currentTab = 'dashboard';
let calYear = 2026;
let calMonth = 7;
let selectedCalDate = null;
let lunchSelectedDate = formatDateKey(new Date());
let noticeFilter = 'all';

/* ===== Utilities ===== */

function formatDateKey(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function parseDateKey(key) {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function formatKoreanDate(d) {
  const days = WEEKDAY_KO;
  return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일 (${days[d.getDay()]})`;
}

function getTodayDayKey() {
  const key = DAY_KEYS[new Date().getDay()];
  return key === 'sun' || key === 'sat' ? null : key;
}

function daysUntil(dateStr) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = parseDateKey(dateStr);
  return Math.ceil((target - today) / (1000 * 60 * 60 * 24));
}

function isSchoolDay(d) {
  const day = d.getDay();
  return day >= 1 && day <= 5;
}

function nextSchoolDay(from) {
  const d = new Date(from);
  for (let i = 0; i < 14; i++) {
    if (isSchoolDay(d)) {
      const key = formatDateKey(d);
      if (LUNCH_MENU[key] || CALENDAR_EVENTS[key]) return d;
      if (isSchoolDay(d) && !LUNCH_MENU[key]?.special) return d;
    }
    d.setDate(d.getDate() + 1);
  }
  return from;
}

function getNextMenuDate(from) {
  const d = new Date(from);
  for (let i = 0; i < 60; i++) {
    const key = formatDateKey(d);
    const menu = LUNCH_MENU[key];
    if (menu && menu.items?.length > 0) return key;
    if (menu?.special && menu.special !== '대체공휴일') return key;
    d.setDate(d.getDate() + 1);
  }
  return formatDateKey(from);
}

/* ===== Tab Navigation ===== */

function switchTab(tab) {
  currentTab = tab;
  document.querySelectorAll('.tab-panel').forEach((p) => p.classList.add('hidden'));
  document.getElementById(`panel-${tab}`)?.classList.remove('hidden');

  document.querySelectorAll('.nav-tab, .mobile-nav').forEach((el) => {
    el.classList.toggle('active', el.dataset.tab === tab);
  });

  if (tab === 'timetable') renderTimetable();
  if (tab === 'calendar') renderCalendar();
  if (tab === 'lunch') renderLunch();
  if (tab === 'notices') renderNotices();
  if (tab === 'dashboard') renderDashboard();

  history.replaceState(null, '', `#${tab}`);
}

function initNavigation() {
  document.querySelectorAll('.nav-tab, .mobile-nav').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      switchTab(el.dataset.tab);
    });
  });

  const hash = location.hash.replace('#', '');
  if (['dashboard', 'notices', 'timetable', 'calendar', 'lunch'].includes(hash)) {
    switchTab(hash);
  } else {
    switchTab('dashboard');
  }
}

/* ===== Dashboard ===== */

function renderDashboard() {
  const now = new Date();
  document.getElementById('headerDate').textContent = formatKoreanDate(now);
  document.getElementById('dashGreeting').textContent = `${formatKoreanDate(now)} · ${CLASS_INFO.fullName}`;

  renderDashTimetable();
  renderDashEvent();
  renderDashLunch();
}

function renderDashTimetable() {
  const container = document.getElementById('dashTimetable');
  const dayKey = getTodayDayKey();

  if (!dayKey) {
    container.innerHTML = '<p class="text-slate-500 text-sm text-center py-6"><i class="fa-solid fa-mug-hot mr-1"></i>주말입니다! 편히 쉬세요.</p>';
    return;
  }

  const schedule = TIMETABLE[dayKey];
  const periods = PERIOD_TIMES;

  const html = schedule
    .map((slot, i) => {
      if (!slot) return '';
      const colors = SUBJECT_COLORS[slot.subject] || { bg: '#334155', border: '#64748b', text: '#e2e8f0' };
      return `
        <div class="flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:bg-slate-50 transition">
          <div class="w-14 text-center shrink-0">
            <div class="text-xs font-bold text-brand-600">${periods[i].period}교시</div>
            <div class="text-[10px] text-slate-400">${periods[i].time}</div>
          </div>
          <div class="w-1 h-10 rounded-full shrink-0" style="background:${colors.border}"></div>
          <div>
            <div class="font-bold text-sm">${slot.subject}</div>
            <div class="text-xs text-slate-500">${slot.teacher} 선생님${slot.changed ? ' · <span class="text-orange-500 font-medium">변동</span>' : ''}</div>
          </div>
        </div>`;
    })
    .filter(Boolean)
    .join('');

  container.innerHTML = html || '<p class="text-slate-500 text-sm text-center py-4">수업이 없습니다.</p>';
}

function renderDashEvent() {
  const container = document.getElementById('dashEvent');
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcoming = Object.entries(CALENDAR_EVENTS)
    .map(([date, events]) => ({ date, events, d: parseDateKey(date) }))
    .filter(({ d }) => d >= today)
    .sort((a, b) => a.d - b.d);

  if (upcoming.length === 0) {
    container.innerHTML = '<p class="text-slate-500 text-sm">예정된 일정이 없습니다.</p>';
    return;
  }

  const next = upcoming[0];
  const days = daysUntil(next.date);
  const dDay = days === 0 ? '오늘' : days > 0 ? `D-${days}` : '지남';

  container.innerHTML = `
    <div class="space-y-3">
      <div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-bold">
        <i class="fa-solid fa-calendar-day"></i> ${dDay}
      </div>
      <p class="font-bold text-slate-800">${formatKoreanDate(next.d)}</p>
      <ul class="space-y-1.5">
        ${next.events.map((e) => `<li class="text-sm text-slate-600 flex items-start gap-2"><i class="fa-solid fa-circle text-[6px] mt-1.5 text-brand-500"></i>${e.text}</li>`).join('')}
      </ul>
      <button class="text-xs text-brand-600 font-medium nav-tab mt-2" data-tab="calendar">전체 일정 →</button>
    </div>`;

  container.querySelector('.nav-tab')?.addEventListener('click', (e) => {
    e.preventDefault();
    switchTab('calendar');
  });
}

function renderDashLunch() {
  const container = document.getElementById('dashLunch');
  let key = formatDateKey(new Date());
  let menu = LUNCH_MENU[key];

  if (!menu || menu.special === '대체공휴일' || (menu.items?.length === 0 && !menu.special)) {
    key = getNextMenuDate(new Date());
    menu = LUNCH_MENU[key];
  }

  container.innerHTML = renderLunchHTML(key, menu);
}

/* ===== Notices (localStorage) ===== */

function loadAssessments() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch (_) { /* ignore */ }
  return [...DEFAULT_ASSESSMENTS];
}

function saveAssessments(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function renderNotices() {
  const list = loadAssessments();
  const container = document.getElementById('noticeList');

  const filtered = list.filter((a) => {
    if (noticeFilter === 'pending') return !a.completed;
    if (noticeFilter === 'done') return a.completed;
    return true;
  });

  if (filtered.length === 0) {
    container.innerHTML = '<p class="col-span-full text-center text-slate-500 py-12">해당하는 수행평가가 없습니다.</p>';
    return;
  }

  container.innerHTML = filtered
    .sort((a, b) => a.deadline.localeCompare(b.deadline))
    .map((a) => {
      const days = daysUntil(a.deadline);
      let dLabel = '';
      if (!a.completed) {
        if (days <= 0) dLabel = '<span class="text-red-600 font-bold">오늘 마감!</span>';
        else if (days <= 3) dLabel = `<span class="text-amber-600 font-bold">D-${days}</span>`;
        else dLabel = `<span class="text-slate-500">D-${days}</span>`;
      }

      return `
        <article class="bg-white rounded-2xl border ${a.completed ? 'border-emerald-200 bg-emerald-50/30' : 'border-slate-200'} p-5 shadow-sm hover:shadow-md transition group">
          <div class="flex items-start gap-3">
            <label class="mt-0.5 shrink-0 cursor-pointer">
              <input type="checkbox" class="assessment-check w-5 h-5 rounded border-slate-300 text-brand-600 focus:ring-brand-500" data-id="${a.id}" ${a.completed ? 'checked' : ''}>
            </label>
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2 mb-1">
                <span class="text-xs font-bold text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full">${a.subject}</span>
                ${a.completed ? '<span class="text-xs font-bold text-emerald-600"><i class="fa-solid fa-check mr-0.5"></i>완료</span>' : ''}
              </div>
              <h3 class="font-bold text-slate-800 ${a.completed ? 'line-through text-slate-400' : ''}">${a.title}</h3>
              ${a.description ? `<p class="text-sm text-slate-500 mt-1">${a.description}</p>` : ''}
              <div class="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
                <span class="text-xs text-slate-500"><i class="fa-regular fa-calendar mr-1"></i>${a.deadline} ${dLabel}</span>
                ${a.id.startsWith('user-') ? `<button class="delete-assessment text-xs text-red-500 opacity-0 group-hover:opacity-100 transition" data-id="${a.id}"><i class="fa-solid fa-trash"></i></button>` : ''}
              </div>
            </div>
          </div>
        </article>`;
    })
    .join('');

  container.querySelectorAll('.assessment-check').forEach((cb) => {
    cb.addEventListener('change', () => {
      const list = loadAssessments();
      const item = list.find((a) => a.id === cb.dataset.id);
      if (item) {
        item.completed = cb.checked;
        saveAssessments(list);
        renderNotices();
      }
    });
  });

  container.querySelectorAll('.delete-assessment').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!confirm('이 수행평가를 삭제하시겠습니까?')) return;
      const list = loadAssessments().filter((a) => a.id !== btn.dataset.id);
      saveAssessments(list);
      renderNotices();
    });
  });
}

function initNotices() {
  document.querySelectorAll('.notice-filter').forEach((btn) => {
    btn.addEventListener('click', () => {
      noticeFilter = btn.dataset.filter;
      document.querySelectorAll('.notice-filter').forEach((b) => {
        b.className = b === btn
          ? 'notice-filter px-4 py-2 rounded-lg text-sm font-medium bg-brand-600 text-white'
          : 'notice-filter px-4 py-2 rounded-lg text-sm font-medium bg-white border border-slate-200 text-slate-600';
      });
      renderNotices();
    });
  });

  const modal = document.getElementById('addModal');
  document.getElementById('openAddModal').addEventListener('click', () => modal.classList.remove('hidden'));
  document.getElementById('closeModal').addEventListener('click', () => modal.classList.add('hidden'));
  document.getElementById('modalBackdrop').addEventListener('click', () => modal.classList.add('hidden'));

  document.getElementById('addForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const list = loadAssessments();
    list.push({
      id: `user-${Date.now()}`,
      subject: fd.get('subject'),
      title: fd.get('title'),
      deadline: fd.get('deadline'),
      description: fd.get('description') || '',
      completed: false,
    });
    saveAssessments(list);
    e.target.reset();
    modal.classList.add('hidden');
    switchTab('notices');
  });
}

/* ===== Timetable ===== */

function renderTimetable() {
  const grid = document.getElementById('timetableGrid');
  let html = '<div class="tt-header">교시</div>';

  DAY_LABELS.forEach((d) => {
    html += `<div class="tt-header day">${d.label}(${d.dateNum})</div>`;
  });

  PERIOD_TIMES.forEach((p, rowIdx) => {
    html += `
      <div class="tt-period">
        <span class="tt-period-num">${p.period}교시</span>
        <span class="tt-period-time">${p.time}</span>
      </div>`;

    DAY_LABELS.forEach((d) => {
      const slot = TIMETABLE[d.key][rowIdx];
      if (!slot) {
        html += '<div class="tt-cell tt-empty">—</div>';
        return;
      }
      const c = SUBJECT_COLORS[slot.subject] || { bg: '#334155', border: '#64748b', text: '#e2e8f0' };
      html += `
        <div class="tt-cell" style="background:${c.bg};border-left-color:${c.border};color:${c.text}">
          <span class="subject">${slot.subject}</span>
          <span class="teacher">${slot.teacher}</span>
          ${slot.changed ? '<span class="changed-tag">변동</span>' : ''}
        </div>`;
    });
  });

  grid.innerHTML = html;
}

/* ===== Calendar ===== */

function renderCalendar() {
  document.getElementById('calMonthLabel').textContent = `${calYear}.${String(calMonth).padStart(2, '0')}`;

  const yearSel = document.getElementById('calYearSelect');
  const monthSel = document.getElementById('calMonthSelect');
  if (yearSel.options.length === 0) {
    [2026].forEach((y) => {
      yearSel.add(new Option(`${y}년`, y));
    });
    for (let m = 1; m <= 12; m++) {
      monthSel.add(new Option(`${String(m).padStart(2, '0')}월`, m));
    }
  }
  yearSel.value = calYear;
  monthSel.value = calMonth;

  const firstDay = new Date(calYear, calMonth - 1, 1);
  const lastDay = new Date(calYear, calMonth, 0);
  const startPad = firstDay.getDay();
  const totalDays = lastDay.getDate();

  const prevLast = new Date(calYear, calMonth - 1, 0).getDate();
  const grid = document.getElementById('calGrid');
  grid.innerHTML = '';

  const todayKey = formatDateKey(new Date());

  for (let i = startPad - 1; i >= 0; i--) {
    const day = prevLast - i;
    grid.appendChild(createCalCell(calYear, calMonth - 1, day, true));
  }

  for (let day = 1; day <= totalDays; day++) {
    grid.appendChild(createCalCell(calYear, calMonth, day, false, todayKey));
  }

  const remaining = 42 - (startPad + totalDays);
  for (let day = 1; day <= remaining; day++) {
    grid.appendChild(createCalCell(calYear, calMonth + 1, day, true));
  }
}

function createCalCell(year, month, day, otherMonth, todayKey) {
  const m = month < 1 ? 12 : month > 12 ? 1 : month;
  const y = month < 1 ? year - 1 : month > 12 ? year + 1 : year;
  const dateKey = `${y}-${String(m).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  const d = parseDateKey(dateKey);
  const dow = d.getDay();

  const cell = document.createElement('div');
  cell.className = 'cal-cell';
  if (otherMonth) cell.classList.add('other-month');
  if (dateKey === todayKey) cell.classList.add('today');
  if (selectedCalDate === dateKey) cell.classList.add('selected');

  const events = CALENDAR_EVENTS[dateKey] || [];
  if (events.some((e) => e.highlight)) cell.classList.add('highlight-exam');

  let dateClass = 'cal-date';
  if (otherMonth) dateClass += ' other';
  else if (dow === 0) dateClass += ' sun';
  else if (dow === 6) dateClass += ' sat';

  cell.innerHTML = `<div class="${dateClass}">${day}</div>`;
  events.forEach((e) => {
    cell.innerHTML += `<div class="cal-event">${e.text}</div>`;
  });
  if (events.some((e) => e.bar)) {
    cell.innerHTML += '<div class="cal-event-bar"></div>';
  }

  cell.addEventListener('click', () => {
    selectedCalDate = dateKey;
    renderCalendar();
    showCalDetail(dateKey, events, d);
  });

  return cell;
}

function showCalDetail(dateKey, events, d) {
  const panel = document.getElementById('calDetail');
  panel.classList.remove('hidden');
  document.getElementById('calDetailTitle').textContent = formatKoreanDate(d);

  const list = document.getElementById('calDetailList');
  if (events.length === 0) {
    list.innerHTML = '<li class="text-sm text-slate-500">등록된 일정이 없습니다.</li>';
    return;
  }

  const typeIcons = { exam: 'fa-file-pen', event: 'fa-star', holiday: 'fa-mug-hot', national: 'fa-flag', vacation: 'fa-umbrella-beach' };
  list.innerHTML = events
    .map((e) => `<li class="flex items-center gap-2 text-sm"><i class="fa-solid ${typeIcons[e.type] || 'fa-circle'} text-brand-500 w-4"></i>${e.text}</li>`)
    .join('');
}

function initCalendar() {
  document.getElementById('calPrev').addEventListener('click', () => {
    calMonth--;
    if (calMonth < 1) { calMonth = 12; calYear--; }
    renderCalendar();
  });
  document.getElementById('calNext').addEventListener('click', () => {
    calMonth++;
    if (calMonth > 12) { calMonth = 1; calYear++; }
    renderCalendar();
  });
  document.getElementById('calToday').addEventListener('click', () => {
    const now = new Date();
    calYear = now.getFullYear();
    calMonth = now.getMonth() + 1;
    selectedCalDate = formatDateKey(now);
    renderCalendar();
    showCalDetail(selectedCalDate, CALENDAR_EVENTS[selectedCalDate] || [], now);
  });
  document.getElementById('calGo').addEventListener('click', () => {
    calYear = +document.getElementById('calYearSelect').value;
    calMonth = +document.getElementById('calMonthSelect').value;
    renderCalendar();
  });
}

/* ===== Lunch Menu ===== */

function renderLunchHTML(key, menu) {
  const d = parseDateKey(key);
  const header = `<p class="text-sm font-semibold text-slate-500 mb-4">${formatKoreanDate(d)}</p>`;

  if (!menu) {
    return header + '<div class="text-center py-10 text-slate-400"><i class="fa-solid fa-ban text-3xl mb-3 block"></i>이 날짜의 급식 정보가 없습니다.</div>';
  }

  if (menu.special === '대체공휴일') {
    return header + `<div class="text-center py-10"><span class="inline-flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-xl font-bold"><i class="fa-solid fa-calendar-xmark"></i>대체공휴일 · 급식 없음</span></div>`;
  }

  if (menu.special === '방학식' || menu.special === '개학식') {
    return header + `
      <div class="text-center py-8">
        <span class="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-xl font-bold mb-4"><i class="fa-solid fa-school"></i>${menu.special}</span>
        ${menu.message ? `<p class="text-slate-600">${menu.message}</p>` : ''}
        ${menu.items?.length ? renderMenuItems(menu) : ''}
      </div>`;
  }

  return header + renderMenuItems(menu);
}

function renderMenuItems(menu) {
  return `
    <div class="grid sm:grid-cols-2 gap-3 mb-5">
      ${menu.items.map((item, i) => `
        <div class="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
          <span class="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 text-xs font-bold flex items-center justify-center shrink-0">${i + 1}</span>
          <span class="text-sm font-medium text-slate-700">${item}</span>
        </div>`).join('')}
    </div>
    <div class="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-100">
      ${menu.kcal ? `<span class="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 text-amber-800 rounded-xl font-bold text-sm"><i class="fa-solid fa-fire"></i>${menu.kcal} kcal</span>` : ''}
      ${menu.note ? `<span class="text-sm text-purple-600 font-medium"><i class="fa-solid fa-heart mr-1"></i>${menu.note}</span>` : ''}
    </div>`;
}

function renderLunch() {
  document.getElementById('lunchDate').value = lunchSelectedDate;
  const menu = LUNCH_MENU[lunchSelectedDate];
  document.getElementById('lunchContent').innerHTML = renderLunchHTML(lunchSelectedDate, menu);
  renderLunchQuickNav();
}

function renderLunchQuickNav() {
  const nav = document.getElementById('lunchQuickNav');
  const keys = Object.keys(LUNCH_MENU).sort();
  nav.innerHTML = keys
    .map((key) => {
      const d = parseDateKey(key);
      const active = key === lunchSelectedDate;
      return `<button class="lunch-quick px-1 py-2 text-[10px] sm:text-xs rounded-lg border ${active ? 'bg-brand-600 text-white border-brand-600' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}" data-date="${key}">${d.getMonth() + 1}/${d.getDate()}</button>`;
    })
    .join('');

  nav.querySelectorAll('.lunch-quick').forEach((btn) => {
    btn.addEventListener('click', () => {
      lunchSelectedDate = btn.dataset.date;
      renderLunch();
    });
  });
}

function initLunch() {
  document.getElementById('lunchDate').addEventListener('change', (e) => {
    lunchSelectedDate = e.target.value;
    renderLunch();
  });
  document.getElementById('lunchPrev').addEventListener('click', () => {
    const d = parseDateKey(lunchSelectedDate);
    d.setDate(d.getDate() - 1);
    lunchSelectedDate = formatDateKey(d);
    renderLunch();
  });
  document.getElementById('lunchNext').addEventListener('click', () => {
    const d = parseDateKey(lunchSelectedDate);
    d.setDate(d.getDate() + 1);
    lunchSelectedDate = formatDateKey(d);
    renderLunch();
  });
  document.getElementById('lunchToday').addEventListener('click', () => {
    lunchSelectedDate = formatDateKey(new Date());
    renderLunch();
  });
}

/* ===== Init ===== */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initNotices();
  initCalendar();
  initLunch();
  renderDashboard();
});
