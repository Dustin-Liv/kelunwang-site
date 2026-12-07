const TRACKS = [
  { id: 'main', name: '主线任务', prefix: 'M' },
  { id: 'side', name: '支线任务', prefix: 'S' },
];
const STATUS = { red: 'Not started', amber: 'In progress', green: 'Done' };
const DAY = 86_400_000;
const shortDate = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
const fullDate = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC' });
const monthName = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const timestamp = new Intl.DateTimeFormat('en-US', {
  month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false,
  timeZone: 'Asia/Hong_Kong',
});
const INSPECTION_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>';

const escape = value => String(value).replace(/[&<>"]/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;',
})[character]);
const parse = date => new Date(`${date}T00:00:00Z`);
const iso = date => date.toISOString().slice(0, 10);
const trackStyle = id => id === 'main' ? 'var(--main)' : 'var(--side)';
const milestoneClass = event => event.key ? ' key' : '';
const dateLabel = date => shortDate.format(parse(date));

function currentDate() {
  const override = new URLSearchParams(location.search).get('today');
  if (override && /^\d{4}-\d{2}-\d{2}$/.test(override)) {
    const date = parse(override);
    if (Number.isFinite(+date) && iso(date) === override) return date;
  }
  const now = new Date();
  return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
}

function trackInfo(tasks) {
  return TRACKS.map(track => {
    const entries = tasks.filter(task => task.track === track.id);
    return {
      ...track,
      entries: entries.map((task, index) => ({ ...task, code: track.prefix + (index + 1) })),
    };
  });
}

function progressOverview(tracker, tracks, today) {
  const { start, end } = tracker.period;
  const span = (parse(end) - parse(start)) / DAY;
  const elapsedDays = (today - parse(start)) / DAY;
  const elapsed = Math.max(0, Math.min(100, Math.round(elapsedDays / span * 100)));
  const dayNumber = Math.max(0, Math.min(span + 1, elapsedDays + 1));
  const daysLeft = Math.max(0, span - elapsedDays);
  const edge = elapsed < 12 ? ' edge-l' : elapsed > 88 ? ' edge-r' : '';
  const bars = tracks.map(({ id, name, entries }, index) => {
    const value = entries.length
      ? Math.round(entries.reduce((sum, task) => sum + tracker.statusWeights[task.status], 0) / entries.length)
      : null;
    const difference = value - elapsed;
    const pace = value === null ? '<span class="pace none">No tasks</span>' :
      `<span class="pace ${difference >= 0 ? 'ahead' : 'behind'}">${difference >= 0 ? 'Ahead by' : 'Behind by'} ${Math.abs(difference)} pts</span>`;
    const row = index + 2;
    return `<div class="pl" style="--c:${trackStyle(id)};grid-row:${row}">
        <span class="tn" lang="zh-Hans"><i></i>${name}</span>
        <b class="pct">${value === null ? '–' : value + '%'}</b><span class="pace-in">${pace}</span>
      </div>
      <div class="bar" style="--c:${trackStyle(id)};grid-row:${row}" aria-hidden="true"><i style="width:${value ?? 0}%"></i></div>
      <span class="pace-out" style="grid-row:${row}">${pace}</span>`;
  }).join('');
  const stats = Object.entries(STATUS).map(([key, label]) => {
    const [main, side] = tracks.map(t => t.entries.filter(task => task.status === key).length);
    return `<div class="stat s-${key}"><div class="num">${main + side}</div>
      <div class="nm"><i class="dot"></i>${label}</div><div class="sub" lang="zh-Hans">主线 ${main} · 支线 ${side}</div></div>`;
  }).join('');
  return `<section class="top" aria-label="Overview">
    <div class="card">
      <div class="ov-row"><div class="lbl">Progress</div>
        <div class="ov-meta">Day <b>${dayNumber}</b> of ${span + 1}<br><b>${daysLeft}</b> days to defense</div></div>
      <div class="bars"><div class="tickcol"><span class="tick${edge}" style="left:${elapsed}%"><span>Today · ${elapsed}% of time</span></span></div>
        ${bars}<div class="ov-foot"><span>${dateLabel(start)}<span class="yr"> · Start</span></span>
          <span>${dateLabel(end)}<span class="yr"> · Defense</span></span></div></div>
      <p class="ov-note">Progress: Not started ${tracker.statusWeights.red}%, In progress ${tracker.statusWeights.amber}%, Done ${tracker.statusWeights.green}%, averaged within each track. Ahead/Behind compares it with the time elapsed.</p>
    </div>
    <div class="card"><div class="lbl">Task status</div><div class="stat-grid">${stats}</div></div>
  </section>`;
}

function tasksHTML(tracks, today, comments) {
  return tracks.map(({ entries, name, id }) => {
    const last = entries.reduce((max, task) => task.due > max ? task.due : max, '');
    const cards = entries.map(task => {
      const overdue = task.due < today && task.status !== 'green';
      return `<article class="task" style="--c:${trackStyle(id)}">
        <div class="task-top"><div class="tmain"><span class="code">${task.code}</span>
          <time class="due${overdue ? ' over' : ''}" datetime="${task.due}">Due ${dateLabel(task.due)}${overdue ? ' · overdue' : ''}</time>
          <div class="t" lang="zh-Hans">${escape(task.title)}</div></div>
          <div class="right"><span class="status s-${task.status}"><i class="dot"></i>${STATUS[task.status]}</span>
            <button type="button" class="cbtn" data-comment="${escape(task.uid)}" aria-expanded="false" aria-label="Comments on ${task.code}">${INSPECTION_ICON}${comments(task.uid).length}</button></div></div>
          ${task.note ? `<div class="note-text" lang="zh-Hans">${escape(task.note)}</div>` : ''}
          ${task.noteTs ? `<p class="stamp">Updated ${timestamp.format(task.noteTs)}</p>` : ''}
        </article>`;
    }).join('');
    return `<section class="group"><h2 class="group-h"><i class="sw" style="background:${trackStyle(id)}"></i>
      <span class="gt" lang="zh-Hans">${name}</span><small>${entries.length} task${entries.length === 1 ? '' : 's'}${last ? ' · wrap-up ' + dateLabel(last) : ''}</small>
      </h2><div class="tasks">${cards || '<p class="empty">No tasks.</p>'}</div></section>`;
  }).join('');
}

function calendarHTML(month, today, events, tasks) {
  const first = new Date(Date.UTC(month.year, month.month - 1, 1));
  const leading = (first.getUTCDay() + 6) % 7;
  const dayCount = new Date(Date.UTC(month.year, month.month, 0)).getUTCDate();
  const cells = Array.from({ length: Math.ceil((leading + dayCount) / 7) * 7 }, (_, index) => {
    const day = index - leading + 1;
    if (day < 1 || day > dayCount) return '<span class="day out" aria-hidden="true"></span>';
    const date = new Date(+first + (day - 1) * DAY);
    const key = iso(date);
    const due = tasks.filter(task => task.due === key);
    const milestones = events.filter(event => event.date === key);
    const chips = due.map(task => `<span class="chip s-${task.status}" style="--c:${trackStyle(task.track)}">
      <span>${task.code}</span><em lang="zh-Hans">${escape(task.title)}</em></span>`).join('');
    const marks = milestones.map(event => `<span class="evt${milestoneClass(event)}" lang="zh-Hans">${escape(event.label)}</span>
      <i class="evdot${milestoneClass(event)}"></i>`).join('');
    const classes = ['day', key === today ? 'today' : '', key < today ? 'past' : '', index % 7 >= 5 ? 'wknd' : ''].join(' ');
    const label = fullDate.format(date) + (due.length ? `, ${due.length} due` : '');
    return `<button type="button" class="${classes}" data-date="${key}" aria-label="${label}" aria-expanded="false"${key === today ? ' aria-current="date"' : ''}>
      <span class="n"><b>${day}</b></span>${marks}${chips}</button>`;
  }).join('');
  const weekdays = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(day => `<span class="dow">${day}</span>`).join('');
  return `<section class="cal-col"><div class="card"><div class="cal-h"><h2 class="h2">${monthName.format(first)}</h2>
    <div class="cal-legend"><span lang="zh-Hans"><i class="tr" style="background:var(--main)"></i>主线任务</span>
      <span lang="zh-Hans"><i class="tr" style="background:var(--side)"></i>支线任务</span><span><i class="ev"></i>Milestone</span></div></div>
    <div class="grid">${weekdays}</div><div class="grid" id="cal">${cells}</div>
    <p class="cal-help">Each task appears on its due date, coloured by its current status.</p>
  </div></section>`;
}

function dayDetails(date, tasks, events, comments) {
  const due = tasks.filter(task => task.due === date);
  const marks = events.filter(event => event.date === date).map(event =>
    `<p class="pev${milestoneClass(event)}" lang="zh-Hans">${escape(event.label)}</p>`).join('');
  const items = due.map(task => `<li style="--c:${trackStyle(task.track)}">
    <div class="h"><small>${task.code}</small><span lang="zh-Hans">${escape(task.title)}</span></div>
    <span class="pill s-${task.status}">${STATUS[task.status]}</span> <span class="muted">${comments(task.uid).length} comments</span>
    ${task.note ? `<div class="m" lang="zh-Hans">${escape(task.note)}</div>` : ''}</li>`).join('');
  return `<h3 id="detail-title">${fullDate.format(parse(date))}</h3>
    <p class="sub">${due.length ? `${due.length} task${due.length === 1 ? '' : 's'} due` : 'No task due'}</p>
    ${marks}${items ? `<ul class="plist">${items}</ul>` : ''}`;
}

function commentDetails(task, entries) {
  const list = entries.map(entry => `<li><div class="who"><span>${timestamp.format(entry.ts)}${entry.edited ? ' · edited' : ''}</span></div>
    <div class="txt">${escape(entry.text)}</div></li>`).join('');
  return `<h3 id="detail-title">Comments · ${task.code}</h3><p class="sub" lang="zh-Hans">${escape(task.title)}</p>
    ${list ? `<ul class="clist">${list}</ul>` : '<p class="muted">No comments yet.</p>'}
    <p class="muted">Read-only snapshot.</p>`;
}

function wireDetails(root, tasks, events, comments, signal) {
  const dialog = root.querySelector('dialog');
  const mobile = matchMedia('(max-width: 640px)');
  let active;
  let pinned = false;
  let timer;

  function close(restoreFocus = false) {
    clearTimeout(timer);
    const previous = active;
    active = undefined;
    pinned = false;
    previous?.setAttribute('aria-expanded', 'false');
    previous?.classList.remove('sel');
    if (dialog.open) dialog.close();
    if (restoreFocus) previous?.focus({ preventScroll: true });
  }

  function open(anchor, pin) {
    clearTimeout(timer);
    if (active === anchor && dialog.open && !pin) return;
    close();
    const date = anchor.dataset.date;
    const detail = date ? dayDetails(date, tasks, events, comments) :
      commentDetails(tasks.find(task => task.uid === anchor.dataset.comment), comments(anchor.dataset.comment));
    dialog.innerHTML = `<button class="x" type="button" aria-label="Close">×</button>${detail}`;
    active = anchor;
    pinned = pin;
    anchor.setAttribute('aria-expanded', 'true');
    anchor.classList.toggle('sel', pin && Boolean(date));
    if (mobile.matches) {
      dialog.showModal();
      return;
    }
    if (pin) dialog.show();
    else dialog.setAttribute('open', '');
    const bounds = anchor.getBoundingClientRect();
    const { offsetWidth: width, offsetHeight: height } = dialog;
    const fitsRight = bounds.right + 8 + width <= innerWidth - 8;
    dialog.style.left = Math.max(8, Math.min(fitsRight ? bounds.right + 8 : bounds.left - width - 8, innerWidth - width - 8)) + 'px';
    dialog.style.top = Math.max(8, Math.min(bounds.top, innerHeight - height - 8)) + 'px';
    if (pin) dialog.querySelector('button').focus({ preventScroll: true });
  }

  for (const button of root.querySelectorAll('[data-date], [data-comment]')) {
    button.addEventListener('pointerenter', event => {
      clearTimeout(timer);
      if (mobile.matches || event.pointerType !== 'mouse' || pinned) return;
      timer = setTimeout(() => open(button, false), button.dataset.comment ? 120 : 0);
    });
    button.addEventListener('pointerleave', () => {
      clearTimeout(timer);
      if (!pinned) timer = setTimeout(close, 280);
    });
    button.addEventListener('click', () => open(button, true));
  }
  dialog.addEventListener('pointerenter', () => clearTimeout(timer));
  dialog.addEventListener('pointerleave', () => {
    if (!pinned) timer = setTimeout(close, 280);
  });
  dialog.addEventListener('click', event => {
    const bounds = dialog.getBoundingClientRect();
    const backdrop = event.target === dialog &&
      (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom);
    if (event.target.closest('.x') || backdrop) close(true);
  });
  dialog.addEventListener('cancel', event => { event.preventDefault(); close(true); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && dialog.open) close(true);
  }, { signal });
  document.addEventListener('click', event => {
    const path = event.composedPath();
    if (dialog.open && !path.includes(dialog) && !path.includes(active)) close();
  }, { signal });
  window.addEventListener('resize', () => close(), { signal });
  signal.addEventListener('abort', () => close(), { once: true });
}

export function renderProgress(container, { tracker, posts }, signal) {
  const today = currentDate();
  const tracks = trackInfo(tracker.tasks);
  const tasks = tracks.flatMap(track => track.entries);
  const comments = uid => tracker.comments[uid] ?? [];
  const host = document.createElement('div');
  const view = host.attachShadow({ mode: 'open' });
  const stylesheet = new URL('./tracker.css', import.meta.url);
  const updates = posts.length ? `<section class="card updates"><h2 class="h2">Updates</h2>${posts.map(post =>
    `<article><time datetime="${post.date}">${dateLabel(post.date)}</time><h3>${escape(post.title)}</h3><p>${escape(post.body)}</p></article>`).join('')}</section>` : '';
  view.innerHTML = `<link rel="stylesheet" href="${stylesheet.href}"><header>
    <h1 tabindex="-1">Internship Tracker</h1>
    <p>Hong Kong Cash PB research · ${dateLabel(tracker.period.start)} – ${dateLabel(tracker.period.end)}, ${tracker.month.year}</p>
  </header>
  ${progressOverview(tracker, tracks, today)}
  <div class="main"><div id="list">${tasksHTML(tracks, iso(today), comments)}</div>
    ${calendarHTML(tracker.month, iso(today), tracker.events, tasks)}</div>
  ${updates}<dialog class="pop" aria-labelledby="detail-title"></dialog>`;
  container.replaceChildren(host);
  wireDetails(view, tasks, tracker.events, comments, signal);
  return view.querySelector('h1');
}
