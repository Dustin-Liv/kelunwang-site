const shortDate = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
const longDate = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC' });
const monthName = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function dateLabel(date, format = shortDate) {
  return format.format(new Date(`${date}T00:00:00Z`));
}

function progressBar(value, label, status) {
  const bar = element('progress', `citic-meter ${status}`);
  bar.max = 100;
  bar.value = value;
  bar.setAttribute('aria-label', label);
  return bar;
}

function sectionTitle(title) {
  return element('h2', 'citic-section-title', title);
}

function renderSummary(plan) {
  const { asOf, timeElapsed, wrapUp, main } = plan;
  const percentage = Math.round(main.reduce((total, task) => total + task.progress, 0) / main.length);
  const summary = element('dl', 'citic-summary');
  for (const [label, value, note] of [
    ['Main track progress', `${percentage}%`, 'Equal-weight estimate'],
    ['Internship time elapsed', `${timeElapsed}%`, `As of ${dateLabel(asOf)}`],
    ['Target wrap-up', dateLabel(wrapUp), 'Workstream deliverables'],
  ]) {
    const stat = element('div', 'citic-stat');
    const term = element('dt', '', label);
    const detail = element('dd');
    detail.append(element('strong', '', value), element('span', '', note));
    stat.append(term, detail);
    summary.append(stat);
  }
  return summary;
}

function renderTaskList(tasks, track, label) {
  const heading = element('h3', `citic-track-heading ${track}`);
  heading.append(element('span', 'citic-track-dot'), document.createTextNode(label));
  const list = element('ul', 'citic-tasks');
  for (const task of tasks) {
    const { title, date, progress } = task;
    const [status, statusLabel] = progress === 100 ? ['complete', 'Complete']
      : progress === 0 ? ['not-started', 'Not started'] : ['pending', 'Pending'];
    const item = element('li', 'citic-task');
    const top = element('div', 'citic-task-top');
    const name = element('strong', '', title);
    name.lang = 'zh-Hans';
    top.append(name, element('span', `citic-badge ${status}`, statusLabel));
    const meta = element('div', 'citic-task-meta');
    const due = element('time', '', `Due ${dateLabel(date)}`);
    due.dateTime = date;
    meta.append(due, element('span', '', `${progress}%`));
    item.append(top, meta, progressBar(progress, title, status));
    list.append(item);
  }
  const group = element('div', 'citic-track');
  group.append(heading, list);
  return group;
}

function renderChecklist(plan) {
  const panel = element('section', 'citic-card citic-checklist');
  panel.append(sectionTitle('Checklist'), renderTaskList(plan.main, 'main-track', 'Main track'),
    renderTaskList(plan.side, 'side-track', 'Side track · PB workbench'));
  return panel;
}

function renderCalendar({ month, asOf, main, side, milestones }) {
  const monthStart = new Date(`${month}-01T00:00:00Z`);
  const firstColumn = (monthStart.getUTCDay() + 6) % 7;
  const days = new Date(Date.UTC(monthStart.getUTCFullYear(), monthStart.getUTCMonth() + 1, 0)).getUTCDate();
  const tracks = [
    { key: 'main-track', label: 'Main track', entries: main },
    { key: 'side-track', label: 'Side track', entries: side },
    { key: 'milestone', label: 'Milestone', entries: milestones },
  ];
  const schedule = new Map();
  const legend = element('ul', 'citic-calendar-legend');
  for (const { key, label, entries } of tracks) {
    const item = element('li', key);
    item.append(element('span', 'citic-track-dot'), document.createTextNode(label));
    legend.append(item);
    for (const entry of entries) {
      const events = schedule.get(entry.date) ?? [];
      events.push({ ...entry, key, label });
      schedule.set(entry.date, events);
    }
  }

  const panel = element('section', 'citic-card citic-calendar');
  const grid = element('div', 'citic-calendar-grid');
  const details = element('div', 'citic-day-details');
  const dateButtons = new Map();
  const help = element('p', 'citic-calendar-help', 'Hover, focus, or tap a marked date to view its schedule.');
  const title = sectionTitle('Calendar');
  const monthHeading = element('h3', 'citic-month', monthName.format(monthStart));
  let active;

  function selectDate(date) {
    if (active === date) return;
    dateButtons.get(active)?.setAttribute('aria-pressed', 'false');
    dateButtons.get(date).setAttribute('aria-pressed', 'true');
    active = date;
    const dateTitle = element('h4', '', dateLabel(date, longDate));
    const list = element('ul');
    for (const event of schedule.get(date)) {
      const item = element('li', event.key);
      const eventTitle = element('strong', '', event.title);
      const description = element('p', '', event.detail);
      eventTitle.lang = description.lang = 'zh-Hans';
      item.append(element('span', 'citic-event-type', event.label), eventTitle, description);
      list.append(item);
    }
    details.replaceChildren(dateTitle, list);
  }

  for (const day of ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']) {
    grid.append(element('span', 'citic-weekday', day));
  }
  for (let index = 0; index < firstColumn; index += 1) {
    const blank = element('span', 'citic-day-blank');
    blank.setAttribute('aria-hidden', 'true');
    grid.append(blank);
  }
  for (let day = 1; day <= days; day += 1) {
    const date = `${month}-${String(day).padStart(2, '0')}`;
    const events = schedule.get(date);
    const cell = element(events ? 'button' : 'span', 'citic-day');
    cell.append(element('span', '', day));
    if (date === asOf) cell.classList.add('snapshot-day');
    if (events) {
      const markers = element('span', 'citic-day-markers');
      markers.setAttribute('aria-hidden', 'true');
      for (const track of new Set(events.map(event => event.key))) {
        markers.append(element('span', `citic-track-dot ${track}`));
      }
      cell.type = 'button';
      cell.setAttribute('aria-label', `${dateLabel(date, longDate)} · ${events.map(event => event.title).join('、')}`);
      cell.setAttribute('aria-pressed', 'false');
      cell.append(markers);
      dateButtons.set(date, cell);
      cell.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse') selectDate(date);
      });
      cell.addEventListener('focus', () => selectDate(date));
      cell.addEventListener('click', event => {
        selectDate(date);
        if (event.pointerType === 'touch') details.scrollIntoView({ block: 'nearest' });
      });
    }
    grid.append(cell);
  }

  const dates = Array.from(dateButtons.keys());
  if (dates.length) selectDate(dates.find(date => date >= asOf) ?? dates[0]);
  panel.append(title, monthHeading, legend, grid, help, details);
  return panel;
}

function renderUpdates(posts) {
  const updates = element('section', 'citic-card citic-updates');
  updates.append(sectionTitle('Updates'));
  for (const { date, title, body } of posts) {
    const article = element('article', 'citic-post');
    const time = element('time', '', dateLabel(date, longDate));
    time.dateTime = date;
    const heading = element('h3', '', title);
    article.append(time, heading);
    for (const text of body.trim().split(/\r?\n\s*\r?\n/)) {
      article.append(element('p', '', text));
    }
    updates.append(article);
  }
  return updates;
}

export function renderProgress(container, { plan, posts }) {
  const layout = element('div', 'citic-dashboard-grid');
  layout.append(renderChecklist(plan), renderCalendar(plan));
  container.replaceChildren(renderSummary(plan), layout);
  if (posts.length) container.append(renderUpdates(posts));
}
