/* Программа прогресса: загрузка данных с GitHub и отрисовка экранов. */

const REPO = {
  owner: "iMprov00",
  name: "DevOps-Tracker",
  branch: "main",
};

const REFRESH_MS = 3 * 60 * 1000;
const state = {
  view: "home",
  topicFilter: "all",
  glossaryQuery: "",
  glossaryLegacy: false,
  selectedTopic: "",
  data: null,
  loading: false,
};

const $ = (id) => document.getElementById(id);

function rawUrl(path) {
  const encoded = path.split("/").map(encodeURIComponent).join("/");
  return `https://raw.githubusercontent.com/${REPO.owner}/${REPO.name}/${REPO.branch}/${encoded}?t=${Date.now()}`;
}

async function fetchText(path) {
  try {
    const response = await fetch(rawUrl(path), { cache: "no-store" });
    if (response.ok) return response.text();
  } catch (error) {
    // Если GitHub недоступен, ниже пробуем локальную копию рядом со страницей.
  }
  const local = await fetch(path, { cache: "no-store" });
  if (!local.ok) throw new Error(`Не удалось прочитать ${path}`);
  return local.text();
}

async function fetchTree() {
  const url = `https://api.github.com/repos/${REPO.owner}/${REPO.name}/git/trees/${REPO.branch}?recursive=1&t=${Date.now()}`;
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) throw new Error("Не удалось получить список файлов репозитория.");
  const json = await response.json();
  return (json.tree || []).filter((item) => item.type === "blob").map((item) => item.path);
}

async function mapLimit(items, limit, worker) {
  const result = new Array(items.length);
  let index = 0;
  async function run() {
    while (index < items.length) {
      const current = index;
      index += 1;
      result[current] = await worker(items[current], current);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, run));
  return result;
}

function barnaulNow() {
  return new Intl.DateTimeFormat("ru-RU", {
    timeZone: "Asia/Barnaul",
    dateStyle: "short",
    timeStyle: "short",
  }).format(new Date());
}

function formatDate(iso) {
  if (!iso) return "дата не указана";
  const [year, month, day] = iso.split("-");
  return `${day}.${month}.${year}`;
}

function percentOf(part, total) {
  if (!total) return 0;
  return Math.round((part / total) * 1000) / 10;
}

function statusClass(status) {
  return {
    "Пройдено": "ok",
    "Пройдено с пробелами": "gap",
    "Повторение": "repeat",
    "В процессе": "work",
    "Не начато": "idle",
  }[status] || "warn";
}

function isPreviousId(id) {
  return String(id || "").startsWith("previous/");
}

function computeProgress(topics) {
  const main = topics.filter((topic) => topic.scale === "main");
  const additional = topics.filter((topic) => topic.scale === "additional");
  const count = (list, status) => list.filter((topic) => topic.status === status).length;
  const passed = count(main, "Пройдено");
  return {
    main,
    additional,
    passed,
    total: main.length,
    percent: percentOf(passed, main.length),
    gaps: count(main, "Пройдено с пробелами"),
    repeat: count(main, "Повторение"),
    progress: count(main, "В процессе"),
    idle: count(main, "Не начато"),
    additionalPassed: count(additional, "Пройдено"),
    additionalTotal: additional.length,
    additionalPercent: percentOf(count(additional, "Пройдено"), additional.length),
  };
}

function groupBySection(topics) {
  const sections = [];
  for (const topic of topics) {
    let section = sections.find((item) => item.title === topic.section);
    if (!section) {
      section = { title: topic.section, subsections: [] };
      sections.push(section);
    }
    let subsection = section.subsections.find((item) => item.title === topic.subsection);
    if (!subsection) {
      subsection = { title: topic.subsection, topics: [] };
      section.subsections.push(subsection);
    }
    subsection.topics.push(topic);
  }
  return sections;
}

function evaluateRule(rule, ctx) {
  if (!rule || !rule.type) return false;
  if (rule.type === "progress_file_contains") {
    const file = ctx.records.find((item) => item.path === rule.file);
    return Boolean(file && String(file.raw).includes(rule.contains));
  }
  if (rule.type === "main_passed_at_least") {
    return ctx.stats.passed >= Number(rule.count);
  }
  if (rule.type === "subsection_all_passed") {
    const list = ctx.stats.main.filter((topic) => topic.subsection === rule.subsection);
    return list.length > 0 && list.every((topic) => topic.status === "Пройдено");
  }
  if (rule.type === "topics_have_status") {
    return (rule.ids || []).every((id) => {
      const topic = ctx.stats.main.find((item) => item.id === id);
      return topic && topic.status === rule.status;
    });
  }
  if (rule.type === "progress_id_status_contains") {
    return ctx.records.some((item) => item.topicId === rule.id && String(item.status).toLowerCase().includes(String(rule.contains).toLowerCase()));
  }
  return false;
}

function buildModel(payload) {
  const warnings = [];
  const roadmap = TrackerParse.parseRoadmap(payload.roadmapRaw);
  const topics = roadmap.topics.map((topic) => ({ ...topic }));
  const topicById = new Map(topics.map((topic) => [topic.id, topic]));
  const knownIds = new Set(topics.map((topic) => topic.id));

  for (const topic of topics) {
    if (!TrackerParse.KNOWN_STATUSES.includes(topic.status)) {
      warnings.push(`У темы ${topic.id} неизвестный статус: «${topic.status}».`);
    }
  }

  const records = [];
  for (const file of payload.progressFiles) {
    try {
      const record = TrackerParse.parseProgressFile(file.path, file.raw);
      records.push(record);
      if (!record.topicId) {
        warnings.push(`В файле ${file.path} нет идентификатора темы. Запись показана в истории, но к теме не привязана.`);
      } else if (!knownIds.has(record.topicId) && !isPreviousId(record.topicId)) {
        warnings.push(`В файле ${file.path} неизвестный идентификатор темы: ${record.topicId}.`);
      }
      if (record.status && !TrackerParse.KNOWN_STATUSES.includes(record.status) && record.topicId && !isPreviousId(record.topicId)) {
        warnings.push(`В файле ${file.path} статус записи «${record.status}» не из обычного списка. Текущий статус темы всё равно берётся из роадмапа.`);
      }
    } catch (error) {
      warnings.push(`Не удалось разобрать файл ${file.path}: ${error.message}`);
    }
  }

  records.sort((a, b) => String(b.date).localeCompare(String(a.date)) || a.path.localeCompare(b.path));

  const notes = payload.noteFiles.map((file) => TrackerParse.parseKonspekt(file.path, file.raw, topics));
  const stats = computeProgress(topics);
  const recorded = roadmap.progress || {};
  const recordedPercent = Number(recorded.percent);
  if (Number(recorded.passed) !== stats.passed || Number(recorded.total) !== stats.total || Number(recorded.gaps) !== stats.gaps || Number(recorded.repeat) !== stats.repeat) {
    warnings.push("Числа прогресса в roadmap.yaml не совпадают с подсчётом по статусам тем. Программа показывает свой подсчёт.");
  } else if (Number.isFinite(recordedPercent) && Math.abs(recordedPercent - stats.percent) > 0.05) {
    warnings.push(`Процент в файле (${recordedPercent}) отличается от вычисленного (${stats.percent}).`);
  }

  const currentIds = (roadmap.current || []).map((item) => (typeof item === "string" ? item : item.id));
  const currentTopics = currentIds.map((id) => topicById.get(id)).filter(Boolean);
  const lastCurrentOrder = currentTopics.reduce((max, topic) => Math.max(max, Number(topic.order) || 0), 0);
  const nextTopic = stats.main.find((topic) => topic.status === "Не начато" && Number(topic.order) > lastCurrentOrder)
    || stats.main.find((topic) => topic.status === "Не начато");

  let achievements = [];
  try {
    const parsed = jsyaml.load(payload.achievementsRaw);
    achievements = (parsed.achievements || []).map((item) => ({
      ...item,
      earned: evaluateRule(item.rule, { stats, records }),
    }));
  } catch (error) {
    warnings.push(`Не удалось прочитать achievements.yaml: ${error.message}`);
  }

  return {
    roadmap,
    topics,
    topicById,
    records,
    notes,
    stats,
    warnings,
    currentTopics,
    nextTopic,
    achievements,
    previousItems: TrackerParse.parsePreviousTasks(payload.roadmapMd),
    previousRecords: records.filter((item) => isPreviousId(item.topicId) || String(item.topicField).includes("ранее сданные")),
    updatedAt: barnaulNow(),
    sections: groupBySection(stats.main),
  };
}

async function loadData() {
  const paths = await fetchTree();
  const progressPaths = paths.filter((path) => path.startsWith("progress/") && path.endsWith(".md"));
  const notePaths = paths.filter((path) => path.startsWith("konspekty/") && path.endsWith(".md") && !path.endsWith("README.md"));
  const [roadmapRaw, roadmapMd, achievementsRaw] = await Promise.all([
    fetchText("roadmap/roadmap.yaml"),
    fetchText("roadmap/ROADMAP.md"),
    fetchText("achievements.yaml"),
  ]);
  const progressFiles = await mapLimit(progressPaths, 8, async (path) => ({ path, raw: await fetchText(path) }));
  const noteFiles = await mapLimit(notePaths, 8, async (path) => ({ path, raw: await fetchText(path) }));
  return buildModel({ roadmapRaw, roadmapMd, achievementsRaw, progressFiles, noteFiles });
}

function notesForTopic(topicId) {
  return state.data.notes.filter((note) => note.topicIds.includes(topicId));
}

function recordsForTopic(topicId) {
  return state.data.records.filter((record) => record.topicId === topicId);
}

function renderWarnings() {
  const box = $("warnings");
  const warnings = state.data?.warnings || [];
  if (!warnings.length) {
    box.hidden = true;
    box.innerHTML = "";
    return;
  }
  box.hidden = false;
  box.innerHTML = `<details><summary>Есть замечания к данным: ${warnings.length}</summary><ul>${warnings.map((item) => `<li>${TrackerParse.escapeHtml(item)}</li>`).join("")}</ul></details>`;
}

function progressBar(percent, label) {
  return `<div class="meter" role="img" aria-label="${TrackerParse.escapeHtml(label)}"><span style="width:${Math.max(0, Math.min(100, percent))}%"></span></div>`;
}

function renderHome() {
  const { stats, currentTopics, nextTopic, achievements, records } = state.data;
  const earned = achievements.filter((item) => item.earned).length;
  const last = records[0];
  const sectionCards = state.data.sections.map((section) => {
    const passed = section.subsections.flatMap((item) => item.topics).filter((topic) => topic.status === "Пройдено").length;
    const total = section.subsections.flatMap((item) => item.topics).length;
    const percent = percentOf(passed, total);
    return `<article class="card"><h3>${TrackerParse.escapeHtml(section.title)}</h3><p>${passed} из ${total} · ${percent}%</p>${progressBar(percent, section.title)}</article>`;
  }).join("");

  $("view").innerHTML = `
    <section class="hero card">
      <p class="eyebrow">Цель: ${TrackerParse.escapeHtml(state.data.roadmap.goal || "Уверенный Junior DevOps")}</p>
      <h2>${stats.percent}%</h2>
      <p class="hero-count">Пройдено ${stats.passed} из ${stats.total} тем основной шкалы</p>
      ${progressBar(stats.percent, "Общий прогресс")}
      <p class="hint">В процент входят только темы со статусом «Пройдено». Повторение и пробелы показаны отдельно.</p>
    </section>
    <section class="stats-grid">
      <article class="card"><span>Пройдено</span><strong>${stats.passed}</strong></article>
      <article class="card"><span>С пробелами</span><strong>${stats.gaps}</strong></article>
      <article class="card"><span>Повторение</span><strong>${stats.repeat}</strong></article>
      <article class="card"><span>В процессе</span><strong>${stats.progress}</strong></article>
      <article class="card"><span>Не начато</span><strong>${stats.idle}</strong></article>
      <article class="card"><span>Достижения</span><strong>${earned} из ${achievements.length}</strong></article>
      <article class="card"><span>Последняя запись</span><strong>${last ? formatDate(last.date) : "нет"}</strong></article>
    </section>
    <section class="card">
      <h3>Где Максим сейчас</h3>
      ${currentTopics.map((topic) => `<p><button class="linkish" data-open-topic="${TrackerParse.escapeHtml(topic.id)}">${TrackerParse.escapeHtml(topic.title)}</button> — ${TrackerParse.escapeHtml(topic.status)}</p>`).join("") || "<p>Текущие темы не указаны.</p>"}
      <h3>Следующая тема</h3>
      ${nextTopic ? `<p><button class="linkish" data-open-topic="${TrackerParse.escapeHtml(nextTopic.id)}">${TrackerParse.escapeHtml(nextTopic.title)}</button></p><p class="hint">${TrackerParse.escapeHtml(nextTopic.summary || "")}</p>` : "<p>Все темы основной шкалы уже начаты или закрыты.</p>"}
    </section>
    <section>
      <h3>Разделы роадмапа</h3>
      <div class="section-grid">${sectionCards}</div>
    </section>
  `;
}

function topicMatchesFilter(topic) {
  return state.topicFilter === "all" || topic.status === state.topicFilter;
}

function renderTopics() {
  const filters = ["all", ...TrackerParse.KNOWN_STATUSES];
  const labels = { all: "Все" };
  const selected = state.selectedTopic ? state.data.topicById.get(state.selectedTopic) : null;
  const list = state.data.sections.map((section) => {
    const blocks = section.subsections.map((subsection) => {
      const topics = subsection.topics.filter(topicMatchesFilter);
      if (!topics.length) return "";
      return `<div class="subsection"><h4>${TrackerParse.escapeHtml(subsection.title)}</h4>${topics.map((topic) => `
        <button class="topic-row" data-open-topic="${TrackerParse.escapeHtml(topic.id)}">
          <span>${TrackerParse.escapeHtml(topic.title)}</span>
          <em class="badge ${statusClass(topic.status)}">${TrackerParse.escapeHtml(topic.status)}</em>
        </button>`).join("")}</div>`;
    }).join("");
    return blocks ? `<section class="card"><h3>${TrackerParse.escapeHtml(section.title)}</h3>${blocks}</section>` : "";
  }).join("");

  $("view").innerHTML = `
    <div class="filters">${filters.map((item) => `<button class="${state.topicFilter === item ? "active" : ""}" data-filter="${item}">${labels[item] || item}</button>`).join("")}</div>
    ${selected ? renderTopicDetail(selected) : ""}
    ${list || "<p>По этому фильтру тем нет.</p>"}
  `;
}

function renderTopicDetail(topic) {
  const url = TrackerParse.mentorUrl(topic, state.data.roadmap);
  const records = recordsForTopic(topic.id);
  const notes = notesForTopic(topic.id);
  return `<article class="card detail">
    <button class="ghost" data-close-topic>Закрыть</button>
    <h3>${TrackerParse.escapeHtml(topic.title)}</h3>
    <p><em class="badge ${statusClass(topic.status)}">${TrackerParse.escapeHtml(topic.status)}</em></p>
    <p>${TrackerParse.escapeHtml(topic.summary || "")}</p>
    ${topic.note ? `<p class="hint">${TrackerParse.escapeHtml(topic.note)}</p>` : ""}
    <p class="mono">${TrackerParse.escapeHtml(topic.id)}</p>
    ${url ? `<p><a href="${url}" target="_blank" rel="noopener">Открыть тему в репозитории ментора</a></p>` : "<p class=\"hint\">Отдельной ссылки на репозиторий ментора нет.</p>"}
    <h4>Конспекты</h4>
    ${notes.length ? notes.map((note) => `<details><summary>${TrackerParse.escapeHtml(note.title)}</summary><div class="md">${TrackerParse.renderMarkdown(note.raw)}</div></details>`).join("") : "<p>Конспекта пока нет.</p>"}
    <h4>Записи проверок</h4>
    ${records.length ? records.map(renderRecord).join("") : "<p>Записей по этой теме пока нет.</p>"}
  </article>`;
}

function renderRecord(record) {
  return `<details class="record"><summary>${formatDate(record.date)} · ${TrackerParse.escapeHtml(record.title)}</summary>
    <p>Статус в записи: ${TrackerParse.escapeHtml(record.status || "не указан")}</p>
    <p><strong>Что засчитано</strong></p><ul>${(record.credited.length ? record.credited : ["Нет пунктов."]).map((item) => `<li>${TrackerParse.escapeHtml(item)}</li>`).join("")}</ul>
    <p><strong>Что не засчитано</strong></p><ul>${(record.rejected.length ? record.rejected : ["Нет пунктов."]).map((item) => `<li>${TrackerParse.escapeHtml(item)}</li>`).join("")}</ul>
    <p><strong>Слабые места</strong></p><ul>${(record.weak.length ? record.weak : ["Не указаны."]).map((item) => `<li>${TrackerParse.escapeHtml(item)}</li>`).join("")}</ul>
  </details>`;
}

function renderReview() {
  const topics = state.data.stats.main.filter((topic) => topic.status === "Пройдено с пробелами" || topic.status === "Повторение");
  $("view").innerHTML = topics.map((topic) => {
    const records = recordsForTopic(topic.id);
    const weak = records.flatMap((record) => record.weak);
    const rejected = records.flatMap((record) => record.rejected);
    return `<article class="card">
      <h3><button class="linkish" data-open-topic="${TrackerParse.escapeHtml(topic.id)}">${TrackerParse.escapeHtml(topic.title)}</button></h3>
      <p><em class="badge ${statusClass(topic.status)}">${TrackerParse.escapeHtml(topic.status)}</em></p>
      <p>${TrackerParse.escapeHtml(topic.summary || "")}</p>
      <p><strong>Слабые места</strong></p>
      <ul>${(weak.length ? weak : ["В записях слабые места не указаны."]).map((item) => `<li>${TrackerParse.escapeHtml(item)}</li>`).join("")}</ul>
      <p><strong>Незасчитанные пункты</strong></p>
      <ul>${(rejected.length ? rejected : ["Незасчитанные пункты в записях не указаны."]).map((item) => `<li>${TrackerParse.escapeHtml(item)}</li>`).join("")}</ul>
    </article>`;
  }).join("") || "<p>Тем для повторения сейчас нет.</p>";
}

function noteHaystack(note) {
  return [note.title, note.summary, note.terms.join(" "), note.commands.join(" "), note.raw].join(" ").toLowerCase();
}

function renderGlossary() {
  const query = state.glossaryQuery.trim().toLowerCase();
  const notes = state.data.notes.filter((note) => note.legacy === state.glossaryLegacy);
  const filtered = query ? notes.filter((note) => noteHaystack(note).includes(query)) : notes;
  $("view").innerHTML = `
    <div class="toolbar">
      <input id="glossary-search" type="search" placeholder="Тема, термин или команда" value="${TrackerParse.escapeHtml(state.glossaryQuery)}">
      <button class="${state.glossaryLegacy ? "" : "active"}" data-legacy="0">Основные конспекты</button>
      <button class="${state.glossaryLegacy ? "active" : ""}" data-legacy="1">Ранее, прежний формат</button>
    </div>
    ${filtered.map((note) => `<article class="card">
      <h3>${TrackerParse.escapeHtml(note.title)}</h3>
      <p class="hint">${TrackerParse.escapeHtml(note.path)}</p>
      <p>${TrackerParse.escapeHtml(note.summary || "Краткого абзаца нет, откройте конспект целиком.")}</p>
      ${note.commands.length ? `<p><strong>Команды:</strong> ${note.commands.slice(0, 8).map((item) => `<code>${TrackerParse.escapeHtml(item)}</code>`).join(" ")}</p>` : ""}
      <details><summary>Открыть конспект</summary><div class="md">${TrackerParse.renderMarkdown(note.raw)}</div></details>
    </article>`).join("") || "<p>Ничего не найдено.</p>"}
  `;
  const input = $("glossary-search");
  if (input) {
    input.addEventListener("input", () => {
      state.glossaryQuery = input.value;
      renderGlossary();
      const again = $("glossary-search");
      again.focus();
      again.setSelectionRange(again.value.length, again.value.length);
    });
  }
}

function renderAchievements() {
  $("view").innerHTML = state.data.achievements.map((item) => `
    <article class="card ${item.earned ? "earned" : "locked"}">
      <h3>${TrackerParse.escapeHtml(item.title)}</h3>
      <p>${item.earned ? "Получено" : "Ещё не получено"}</p>
      <p class="hint">${TrackerParse.escapeHtml(item.condition)}</p>
    </article>
  `).join("") || "<p>Список достижений пуст.</p>";
}

function renderExtra() {
  const { stats } = state.data;
  const topics = state.data.topics.filter((topic) => topic.scale === "additional");
  $("view").innerHTML = `
    <section class="card">
      <h3>Дополнительно</h3>
      <p>Эти материалы не меняют основной процент.</p>
      <p>${stats.additionalPassed} из ${stats.additionalTotal} · ${stats.additionalPercent}%</p>
      ${progressBar(stats.additionalPercent, "Дополнительно")}
    </section>
    ${topics.map((topic) => `<article class="card"><h3>${TrackerParse.escapeHtml(topic.title)}</h3><p><em class="badge ${statusClass(topic.status)}">${TrackerParse.escapeHtml(topic.status)}</em></p><p>${TrackerParse.escapeHtml(topic.summary || "")}</p></article>`).join("")}
  `;
}

function renderPrevious() {
  $("view").innerHTML = `
    <section class="card">
      <h3>Ранее сданные задания</h3>
      <p>Это прошлый формат обучения. Он не влияет на основной процент и не считается сдачей лабораторных ментора.</p>
      <ul>${state.data.previousItems.map((item) => `<li>${TrackerParse.escapeHtml(item)}</li>`).join("")}</ul>
    </section>
    <section>
      <h3>Записи прошлого трека</h3>
      ${state.data.previousRecords.map(renderRecord).join("") || "<p>Записей нет.</p>"}
    </section>
  `;
}

function renderHistory() {
  $("view").innerHTML = state.data.records.map((record) => `
    <article class="card">
      <p class="hint">${formatDate(record.date)} · ${TrackerParse.escapeHtml(record.path)}</p>
      <h3>${TrackerParse.escapeHtml(record.title)}</h3>
      <p>${TrackerParse.escapeHtml(record.topicId || record.topicField || "идентификатор не указан")}</p>
      <p>Статус в записи: ${TrackerParse.escapeHtml(record.status || "не указан")}</p>
    </article>
  `).join("");
}

function render() {
  if (!state.data) return;
  renderWarnings();
  $("updated").textContent = `Обновлено: ${state.data.updatedAt} (Барнаул)`;
  document.querySelectorAll("[data-view]").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === state.view);
  });
  if (state.view === "home") renderHome();
  if (state.view === "topics") renderTopics();
  if (state.view === "review") renderReview();
  if (state.view === "glossary") renderGlossary();
  if (state.view === "achievements") renderAchievements();
  if (state.view === "extra") renderExtra();
  if (state.view === "previous") renderPrevious();
  if (state.view === "history") renderHistory();
}

async function refresh() {
  if (state.loading) return;
  state.loading = true;
  $("refresh").disabled = true;
  $("status-line").textContent = "Загружаю данные из репозитория…";
  try {
    state.data = await loadData();
    $("status-line").textContent = "";
    render();
  } catch (error) {
    $("status-line").textContent = `Не получилось обновить данные: ${error.message}`;
  } finally {
    state.loading = false;
    $("refresh").disabled = false;
  }
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("tracker-theme", theme);
  $("theme").textContent = theme === "dark" ? "Светлая тема" : "Тёмная тема";
}

function initTheme() {
  const saved = localStorage.getItem("tracker-theme");
  const theme = saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  setTheme(theme);
}

document.addEventListener("click", (event) => {
  const viewButton = event.target.closest("[data-view]");
  if (viewButton) {
    state.view = viewButton.dataset.view;
    render();
    return;
  }
  const filter = event.target.closest("[data-filter]");
  if (filter) {
    state.topicFilter = filter.dataset.filter;
    render();
    return;
  }
  const open = event.target.closest("[data-open-topic]");
  if (open) {
    state.selectedTopic = open.dataset.openTopic;
    state.view = "topics";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  if (event.target.closest("[data-close-topic]")) {
    state.selectedTopic = "";
    render();
    return;
  }
  const legacy = event.target.closest("[data-legacy]");
  if (legacy) {
    state.glossaryLegacy = legacy.dataset.legacy === "1";
    render();
  }
});

$("refresh").addEventListener("click", refresh);
$("theme").addEventListener("click", () => {
  setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});

initTheme();
refresh();
setInterval(refresh, REFRESH_MS);
