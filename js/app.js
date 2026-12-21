/* Программа прогресса: загрузка данных и отрисовка экранов. */

const REPO = {
  owner: "iMprov00",
  name: "DevOps-Tracker",
  branch: "main",
};

const REFRESH_MS = 3 * 60 * 1000;
const STATUS_ICONS = {
  "Пройдено": "✅",
  "Пройдено с пробелами": "⚠️",
  "Повторение": "🔁",
  "В процессе": "⏳",
  "Не начато": "⚪",
};
const STAT_ICONS = {
  "Пройдено": "✅",
  "С пробелами": "⚠️",
  "Повторение": "🔁",
  "В процессе": "⏳",
  "Не начато": "⚪",
  "Достижения": "🏆",
  "Последняя запись": "🕒",
};

const state = {
  view: "home",
  topicFilter: "all",
  topicQuery: "",
  glossaryQuery: "",
  glossaryLegacy: false,
  selectedTopic: "",
  openSections: {},
  openSubs: {},
  openReview: {},
  openNotes: {},
  openHistory: {},
  openExtra: {},
  openPrevious: {},
  openAchGroups: {},
  data: null,
  loading: false,
};

const ACHIEVEMENT_GROUPS = [
  "Количество тем",
  "Путь",
  "Linux",
  "Контейнеры",
  "Оркестрация",
  "Данные",
  "Интеграции",
  "Автоматизация",
  "Контрольная точка",
  "Особые",
];
const KNOWN_RULE_TYPES = [
  "progress_file_contains",
  "main_passed_at_least",
  "subsection_all_passed",
  "topics_have_status",
  "progress_id_status_contains",
  "section_all_passed",
  "topics_all_passed",
  "main_percent_at_least",
];

const $ = (id) => document.getElementById(id);
const isLocal = ["127.0.0.1", "localhost"].includes(location.hostname);
let dataSource = isLocal ? "локальная папка" : "GitHub";

function rawUrl(path) {
  const encoded = path.split("/").map(encodeURIComponent).join("/");
  return `https://raw.githubusercontent.com/${REPO.owner}/${REPO.name}/${REPO.branch}/${encoded}?t=${Date.now()}`;
}

function jsdelivrUrl(path) {
  const encoded = path.split("/").map(encodeURIComponent).join("/");
  return `https://cdn.jsdelivr.net/gh/${REPO.owner}/${REPO.name}@${REPO.branch}/${encoded}?t=${Date.now()}`;
}

function localUrl(path) {
  const encoded = path.split("/").map(encodeURIComponent).join("/");
  return `${encoded}?t=${Date.now()}`;
}

async function fetchOkText(url) {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) throw new Error(`Не удалось прочитать ${url}`);
  return response.text();
}

async function fetchText(path) {
  if (isLocal) {
    try {
      const text = await fetchOkText(localUrl(path));
      dataSource = "локальная папка";
      return text;
    } catch (error) {
      // Если локальный файл ещё не скопирован, ниже пробуем GitHub.
    }
  }
  try {
    const text = await fetchOkText(rawUrl(path));
    dataSource = "GitHub";
    return text;
  } catch (error) {
    // Если основной адрес GitHub недоступен, пробуем запасной.
  }
  try {
    const text = await fetchOkText(jsdelivrUrl(path));
    dataSource = "GitHub";
    return text;
  } catch (error) {
    // Если GitHub недоступен, ниже пробуем файлы рядом со страницей.
  }
  dataSource = "локальная папка";
  return fetchOkText(localUrl(path));
}

async function fetchGithubTree() {
  const url = `https://api.github.com/repos/${REPO.owner}/${REPO.name}/git/trees/${REPO.branch}?recursive=1&t=${Date.now()}`;
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) throw new Error("Не удалось получить список файлов репозитория.");
  const json = await response.json();
  return (json.tree || []).filter((item) => item.type === "blob").map((item) => item.path);
}

function flattenJsdelivr(nodes, prefix) {
  const paths = [];
  for (const node of nodes || []) {
    const path = prefix ? `${prefix}/${node.name}` : node.name;
    if (node.type === "directory" || node.type === "dir") {
      paths.push(...flattenJsdelivr(node.files, path));
    } else {
      paths.push(path);
    }
  }
  return paths;
}

async function fetchJsdelivrTree() {
  const url = `https://data.jsdelivr.com/v1/packages/gh/${REPO.owner}/${REPO.name}@${REPO.branch}?t=${Date.now()}`;
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) throw new Error("Не удалось получить запасной список файлов репозитория.");
  const json = await response.json();
  return flattenJsdelivr(json.files, "");
}

async function listLocalDir(dir) {
  const response = await fetch(`${dir.replace(/\/$/, "")}/?t=${Date.now()}`, { cache: "no-store" });
  if (!response.ok) throw new Error(`Не удалось прочитать папку ${dir}`);
  const html = await response.text();
  const doc = new DOMParser().parseFromString(html, "text/html");
  const files = [];
  for (const link of doc.querySelectorAll("a")) {
    const href = link.getAttribute("href") || "";
    if (!href || href.startsWith("?") || href.startsWith("/") || href === "../") continue;
    const decoded = decodeURIComponent(href);
    if (decoded.endsWith("/")) {
      files.push(...await listLocalDir(`${dir.replace(/\/$/, "")}/${decoded}`));
    } else {
      files.push(`${dir.replace(/\/$/, "")}/${decoded}`);
    }
  }
  return files;
}

async function listLocalTree() {
  const [progress, notes] = await Promise.all([
    listLocalDir("progress"),
    listLocalDir("konspekty"),
  ]);
  return [...progress, ...notes];
}

async function fetchTree() {
  if (isLocal) {
    try {
      const paths = await listLocalTree();
      dataSource = "локальная папка";
      return paths;
    } catch (error) {
      // Если локальный список недоступен, ниже пробуем GitHub.
    }
  }
  try {
    const paths = await fetchGithubTree();
    dataSource = "GitHub";
    return paths;
  } catch (error) {
    // Если api.github.com недоступен, берём запасной список файлов.
  }
  try {
    const paths = await fetchJsdelivrTree();
    dataSource = "GitHub";
    return paths;
  } catch (error) {
    dataSource = "локальная папка";
    return listLocalTree();
  }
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

function statusBadge(status) {
  const icon = STATUS_ICONS[status] || "❔";
  return `<em class="badge ${statusClass(status)}">${icon} ${TrackerParse.escapeHtml(status || "не указан")}</em>`;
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

function mainTopics(ctx) {
  return ctx.stats.main || [];
}

function passedCount(list) {
  return list.filter((topic) => topic.status === "Пройдено").length;
}

function formatPercent(value) {
  return `${String(value).replace(".", ",")}%`;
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
    const list = mainTopics(ctx).filter((topic) => topic.subsection === rule.subsection);
    return list.length > 0 && list.every((topic) => topic.status === "Пройдено");
  }
  if (rule.type === "section_all_passed") {
    const list = mainTopics(ctx).filter((topic) => topic.section === rule.section);
    return list.length > 0 && list.every((topic) => topic.status === "Пройдено");
  }
  if (rule.type === "topics_have_status") {
    return (rule.ids || []).every((id) => {
      const topic = mainTopics(ctx).find((item) => item.id === id);
      return topic && topic.status === rule.status;
    });
  }
  if (rule.type === "topics_all_passed") {
    return (rule.ids || []).length > 0 && (rule.ids || []).every((id) => {
      const topic = mainTopics(ctx).find((item) => item.id === id);
      return topic && topic.status === "Пройдено";
    });
  }
  if (rule.type === "main_percent_at_least") {
    if (!ctx.stats.total) return false;
    return (ctx.stats.passed / ctx.stats.total) * 100 >= Number(rule.percent);
  }
  if (rule.type === "progress_id_status_contains") {
    return ctx.records.some((item) => item.topicId === rule.id && String(item.status).toLowerCase().includes(String(rule.contains).toLowerCase()));
  }
  return false;
}

function ruleProgress(rule, ctx) {
  if (!rule || !rule.type) return "";
  if (rule.type === "main_passed_at_least") {
    return `${ctx.stats.passed} из ${Number(rule.count)}`;
  }
  if (rule.type === "main_percent_at_least") {
    return `${formatPercent(ctx.stats.percent)} из ${formatPercent(Number(rule.percent))}`;
  }
  if (rule.type === "subsection_all_passed") {
    const list = mainTopics(ctx).filter((topic) => topic.subsection === rule.subsection);
    return `${passedCount(list)} из ${list.length}`;
  }
  if (rule.type === "section_all_passed") {
    const list = mainTopics(ctx).filter((topic) => topic.section === rule.section);
    return `${passedCount(list)} из ${list.length}`;
  }
  if (rule.type === "topics_all_passed") {
    const ids = rule.ids || [];
    const passed = ids.filter((id) => {
      const topic = mainTopics(ctx).find((item) => item.id === id);
      return topic && topic.status === "Пройдено";
    }).length;
    return `${passed} из ${ids.length}`;
  }
  if (rule.type === "topics_have_status") {
    const ids = rule.ids || [];
    const matched = ids.filter((id) => {
      const topic = mainTopics(ctx).find((item) => item.id === id);
      return topic && topic.status === rule.status;
    }).length;
    return `${matched} из ${ids.length}`;
  }
  return "";
}

function usefulItems(items) {
  return (items || []).filter((item) => item && !/^нет\.?$/i.test(item) && !/^не указан/i.test(item) && !/^пока нет/i.test(item));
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
    achievements = (parsed.achievements || []).map((item) => {
      if (!item.rule || !KNOWN_RULE_TYPES.includes(item.rule.type)) {
        warnings.push(`У достижения ${item.id || item.title || "без названия"} неизвестный тип условия.`);
      }
      return {
        ...item,
        earned: evaluateRule(item.rule, { stats, records }),
        progress: ruleProgress(item.rule, { stats, records }),
      };
    });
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
    source: dataSource,
    sections: groupBySection(stats.main),
  };
}

async function loadData() {
  dataSource = isLocal ? "локальная папка" : "GitHub";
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
  box.innerHTML = `<details><summary>Замечания к данным: ${warnings.length}</summary><ul>${warnings.map((item) => `<li>${TrackerParse.escapeHtml(item)}</li>`).join("")}</ul></details>`;
}

function progressBar(percent, label) {
  return `<div class="meter" role="img" aria-label="${TrackerParse.escapeHtml(label)}"><span style="width:${Math.max(0, Math.min(100, percent))}%"></span></div>`;
}

function fold(id, summary, body, open) {
  return `<details class="fold" data-fold="${TrackerParse.escapeHtml(id)}" ${open ? "open" : ""}>
    <summary>${summary}</summary>
    <div class="fold-body">${body}</div>
  </details>`;
}

function renderHome() {
  const { stats, currentTopics, nextTopic, achievements, records } = state.data;
  const earned = achievements.filter((item) => item.earned).length;
  const last = records[0];
  const sectionCards = state.data.sections.map((section) => {
    const passed = section.subsections.flatMap((item) => item.topics).filter((topic) => topic.status === "Пройдено").length;
    const total = section.subsections.flatMap((item) => item.topics).length;
    const percent = percentOf(passed, total);
    return `<article class="card section-card"><h3>${TrackerParse.escapeHtml(section.title)}</h3><p>${passed} из ${total} · ${percent}%</p>${progressBar(percent, section.title)}</article>`;
  }).join("");

  $("view").innerHTML = `
    <section class="hero card">
      <p class="eyebrow">Цель: ${TrackerParse.escapeHtml(state.data.roadmap.goal || "Уверенный Junior DevOps")}</p>
      <h2>${String(stats.percent).replace(".", ",")}%</h2>
      <p class="hero-count">Пройдено ${stats.passed} из ${stats.total} тем основной шкалы</p>
      ${progressBar(stats.percent, "Общий прогресс")}
      <p class="hint">В процент входят только темы со статусом «Пройдено». Повторение и пробелы показаны отдельно.</p>
    </section>
    <section class="stats-grid">
      ${[
        ["Пройдено", stats.passed],
        ["С пробелами", stats.gaps],
        ["Повторение", stats.repeat],
        ["В процессе", stats.progress],
        ["Не начато", stats.idle],
        ["Достижения", `${earned} из ${achievements.length}`],
        ["Последняя запись", last ? formatDate(last.date) : "нет"],
      ].map(([label, value]) => `<article class="card"><span class="stat-icon">${STAT_ICONS[label]}</span><span class="stat-label">${label}</span><strong>${value}</strong></article>`).join("")}
    </section>
    <section class="card">
      <h3>Где Максим сейчас</h3>
      ${currentTopics.map((topic) => `<p>${statusBadge(topic.status)} <button class="linkish" data-open-topic="${TrackerParse.escapeHtml(topic.id)}">${TrackerParse.escapeHtml(topic.title)}</button></p>`).join("") || "<p>Текущие темы не указаны.</p>"}
      <h3>Следующая тема</h3>
      ${nextTopic ? `<p><button class="linkish" data-open-topic="${TrackerParse.escapeHtml(nextTopic.id)}">${TrackerParse.escapeHtml(nextTopic.title)}</button></p><p class="hint">${TrackerParse.escapeHtml(nextTopic.summary || "")}</p>` : "<p>Все темы основной шкалы уже начаты или закрыты.</p>"}
    </section>
    <section>
      <h3>Разделы роадмапа</h3>
      <div class="section-grid">${sectionCards}</div>
    </section>
  `;
}

function topicVisible(topic) {
  const byStatus = state.topicFilter === "all" || topic.status === state.topicFilter;
  const query = state.topicQuery.trim().toLowerCase();
  const byQuery = !query || topic.title.toLowerCase().includes(query) || topic.id.toLowerCase().includes(query);
  return byStatus && byQuery;
}

function renderTopics() {
  const filters = ["all", ...TrackerParse.KNOWN_STATUSES];
  const labels = { all: "Все" };
  const selected = state.selectedTopic ? state.data.topicById.get(state.selectedTopic) : null;
  const currentSection = state.data.currentTopics[0]?.section;
  if (!Object.keys(state.openSections).length && currentSection) {
    state.openSections[currentSection] = true;
  }

  const list = state.data.sections.map((section) => {
    const subsections = section.subsections.map((subsection) => {
      const topics = subsection.topics.filter(topicVisible);
      if (!topics.length) return "";
      const passed = topics.filter((topic) => topic.status === "Пройдено").length;
      const key = `${section.title}::${subsection.title}`;
      const open = Boolean(state.openSubs[key]) || Boolean(state.topicQuery);
      return fold(key, `<span class="fold-title">${TrackerParse.escapeHtml(subsection.title)}</span><span class="fold-meta">${passed}/${topics.length}</span>`, topics.map((topic) => `
        <button class="topic-row" data-open-topic="${TrackerParse.escapeHtml(topic.id)}">
          <span>${STATUS_ICONS[topic.status] || "❔"} ${TrackerParse.escapeHtml(topic.title)}</span>
          ${statusBadge(topic.status)}
        </button>`).join(""), open);
    }).join("");
    if (!subsections) return "";
    const topics = section.subsections.flatMap((item) => item.topics).filter(topicVisible);
    if (!topics.length) return "";
    const passed = topics.filter((topic) => topic.status === "Пройдено").length;
    const open = Boolean(state.openSections[section.title]) || Boolean(state.topicQuery);
    return `<section class="card">${fold(`section:${section.title}`, `<span class="fold-title">${TrackerParse.escapeHtml(section.title)}</span><span class="fold-meta">${passed}/${topics.length} · ${percentOf(passed, topics.length)}%</span>`, subsections, open)}</section>`;
  }).join("");

  $("view").innerHTML = `
    <div class="toolbar">
      <input id="topic-search" class="search-input" type="search" placeholder="Поиск по названию темы" value="${TrackerParse.escapeHtml(state.topicQuery)}">
    </div>
    <div class="filters">${filters.map((item) => `<button class="${state.topicFilter === item ? "active" : ""}" data-filter="${item}">${item === "all" ? "Все" : `${STATUS_ICONS[item]} ${item}`}</button>`).join("")}</div>
    ${selected ? renderTopicDetail(selected) : ""}
    ${list || "<p>По этому фильтру тем нет.</p>"}
  `;
  const input = $("topic-search");
  if (input) {
    input.addEventListener("input", () => {
      state.topicQuery = input.value;
      renderTopics();
      const again = $("topic-search");
      again.focus();
      again.setSelectionRange(again.value.length, again.value.length);
    });
  }
}

function renderTopicDetail(topic) {
  const url = TrackerParse.mentorUrl(topic, state.data.roadmap);
  const records = recordsForTopic(topic.id);
  const notes = notesForTopic(topic.id);
  return `<article class="card detail">
    <button class="ghost" data-close-topic>Закрыть</button>
    <h3>${TrackerParse.escapeHtml(topic.title)}</h3>
    <p>${statusBadge(topic.status)}</p>
    <p>${TrackerParse.escapeHtml(topic.summary || "")}</p>
    ${topic.note ? `<p class="hint">${TrackerParse.escapeHtml(topic.note)}</p>` : ""}
    <p class="mono">${TrackerParse.escapeHtml(topic.id)}</p>
    ${url ? `<p><a href="${url}" target="_blank" rel="noopener">Открыть тему в репозитории ментора</a></p>` : "<p class=\"hint\">Отдельной ссылки на репозиторий ментора нет.</p>"}
    <h4>Конспекты</h4>
    ${notes.length ? notes.map((note) => fold(`topic-note:${note.path}`, TrackerParse.escapeHtml(note.title), `<div class="md">${TrackerParse.renderMarkdown(note.raw)}</div>`, false)).join("") : "<p>Конспекта пока нет.</p>"}
    <h4>Записи проверок</h4>
    ${records.length ? records.map(renderRecord).join("") : "<p>Записей по этой теме пока нет.</p>"}
  </article>`;
}

function renderRecord(record) {
  return fold(`record:${record.path}`, `${formatDate(record.date)} · ${TrackerParse.escapeHtml(record.title)}`, `
    <p>Статус в записи: ${TrackerParse.escapeHtml(record.status || "не указан")}</p>
    <p><strong>Что засчитано</strong></p><ul>${(record.credited.length ? record.credited : ["Нет пунктов."]).map((item) => `<li>${TrackerParse.escapeHtml(item)}</li>`).join("")}</ul>
    <p><strong>Что не засчитано</strong></p><ul>${(record.rejected.length ? record.rejected : ["Нет пунктов."]).map((item) => `<li>${TrackerParse.escapeHtml(item)}</li>`).join("")}</ul>
    <p><strong>Слабые места</strong></p><ul>${(record.weak.length ? record.weak : ["Не указаны."]).map((item) => `<li>${TrackerParse.escapeHtml(item)}</li>`).join("")}</ul>
  `, false);
}

function reviewTopics(status) {
  return state.data.stats.main.filter((topic) => topic.status === status);
}

function renderReviewGroup(status) {
  const topics = reviewTopics(status);
  return `<section class="card">
    <h3>${STATUS_ICONS[status]} ${status}: ${topics.length}</h3>
    ${topics.map((topic) => {
      const records = recordsForTopic(topic.id);
      const weak = usefulItems(records.flatMap((record) => record.weak));
      const rejected = usefulItems(records.flatMap((record) => record.rejected));
      const open = Boolean(state.openReview[topic.id]);
      return fold(`review:${topic.id}`, `
        <span>${STATUS_ICONS[topic.status]}</span>
        <span class="fold-title">${TrackerParse.escapeHtml(topic.title)}</span>
        ${statusBadge(topic.status)}
        <span class="fold-meta">слабые: ${weak.length} · не засчитано: ${rejected.length}</span>
      `, `
        <p>${TrackerParse.escapeHtml(topic.summary || "")}</p>
        <p><strong>Слабые места</strong></p>
        <ul>${(weak.length ? weak : ["В записях слабые места не указаны."]).map((item) => `<li>${TrackerParse.escapeHtml(item)}</li>`).join("")}</ul>
        <p><strong>Незасчитанные пункты</strong></p>
        <ul>${(rejected.length ? rejected : ["Незасчитанные пункты в записях не указаны."]).map((item) => `<li>${TrackerParse.escapeHtml(item)}</li>`).join("")}</ul>
      `, open);
    }).join("") || "<p>В этой группе тем нет.</p>"}
  </section>`;
}

function renderReview() {
  $("view").innerHTML = `
    <div class="list-actions">
      <button type="button" data-review-all="1">Развернуть всё</button>
      <button type="button" data-review-all="0">Свернуть всё</button>
    </div>
    ${renderReviewGroup("Повторение")}
    ${renderReviewGroup("Пройдено с пробелами")}
  `;
}

function noteHaystack(note) {
  return [note.title, note.summary, note.terms.join(" "), note.commands.join(" "), note.raw].join(" ").toLowerCase();
}

function cleanSummary(text) {
  return String(text || "")
    .replace(/Лабораторная:\s*`?[^`\n]+`?/gi, "")
    .replace(/konspekty\/\S+/gi, "")
    .trim();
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
    ${filtered.map((note) => fold(`note:${note.path}`, `<span class="fold-title">${TrackerParse.escapeHtml(note.title)}</span>`, `
      <p class="hint">${TrackerParse.escapeHtml(note.path)}</p>
      <p>${TrackerParse.escapeHtml(cleanSummary(note.summary) || "Краткого абзаца нет, откройте конспект целиком.")}</p>
      ${note.commands.length ? `<p><strong>Команды:</strong> ${note.commands.slice(0, 8).map((item) => `<code>${TrackerParse.escapeHtml(item)}</code>`).join(" ")}</p>` : ""}
      <div class="md">${TrackerParse.renderMarkdown(note.raw)}</div>
    `, Boolean(state.openNotes[note.path]))).join("") || "<p>Ничего не найдено.</p>"}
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

function achievementCard(item) {
  const progress = !item.earned && item.progress ? `<p class="ach-progress">${TrackerParse.escapeHtml(item.progress)}</p>` : "";
  return `
    <article class="card ach-card ${item.earned ? "earned" : "locked"}">
      <span class="ach-icon">${TrackerParse.escapeHtml(item.icon || "🏅")}${item.earned ? "" : " 🔒"}</span>
      <h3>${TrackerParse.escapeHtml(item.title)}</h3>
      <p>${item.earned ? "Получено" : "Ещё не получено"}</p>
      ${progress}
      <p class="hint">${TrackerParse.escapeHtml(item.condition)}</p>
    </article>
  `;
}

function renderAchievements() {
  const items = state.data.achievements;
  const earned = items.filter((item) => item.earned).length;
  const percent = percentOf(earned, items.length);
  const grouped = new Map();
  for (const item of items) {
    const group = item.group || "Особые";
    if (!grouped.has(group)) grouped.set(group, []);
    grouped.get(group).push(item);
  }
  const groupNames = [
    ...ACHIEVEMENT_GROUPS.filter((name) => grouped.has(name)),
    ...[...grouped.keys()].filter((name) => !ACHIEVEMENT_GROUPS.includes(name)),
  ];
  if (!Object.keys(state.openAchGroups).length) {
    for (const name of groupNames) {
      state.openAchGroups[name] = grouped.get(name).some((item) => item.earned);
    }
  }
  $("view").innerHTML = `
    <section class="card">
      <h3>Получено ${earned} из ${items.length}</h3>
      ${progressBar(percent, "Достижения")}
    </section>
    ${groupNames.map((name) => {
      const groupItems = [...grouped.get(name)].sort((a, b) => Number(b.earned) - Number(a.earned));
      const groupEarned = groupItems.filter((item) => item.earned).length;
      return fold(
        `ach-group:${name}`,
        `<span class="fold-title">${TrackerParse.escapeHtml(name)}</span><span class="fold-meta">${groupEarned} из ${groupItems.length}</span>`,
        `<section class="ach-grid">${groupItems.map(achievementCard).join("")}</section>`,
        Boolean(state.openAchGroups[name]),
      );
    }).join("")}
  `;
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
    ${topics.map((topic) => fold(`extra:${topic.id}`, `<span class="fold-title">${TrackerParse.escapeHtml(topic.title)}</span>${statusBadge(topic.status)}`, `<p>${TrackerParse.escapeHtml(topic.summary || "")}</p>`, Boolean(state.openExtra[topic.id]))).join("")}
  `;
}

function renderPrevious() {
  $("view").innerHTML = `
    <section class="card">
      <h3>Ранее сданные задания</h3>
      <p>Это прошлый формат обучения. Он не влияет на основной процент и не считается сдачей лабораторных ментора.</p>
      ${state.data.previousItems.map((item, index) => fold(`prev-item:${index}`, `<span class="fold-title">${TrackerParse.escapeHtml(item)}</span>`, `<p>${TrackerParse.escapeHtml(item)}</p>`, Boolean(state.openPrevious[`item:${index}`]))).join("")}
    </section>
    <section class="card">
      <h3>Записи прошлого трека</h3>
      ${state.data.previousRecords.map(renderRecord).join("") || "<p>Записей нет.</p>"}
    </section>
  `;
}

function renderHistory() {
  $("view").innerHTML = state.data.records.map((record) => fold(
    `history:${record.path}`,
    `<span class="fold-title">${formatDate(record.date)} · ${TrackerParse.escapeHtml(record.title)}</span><em class="badge ${statusClass(record.status)}">${TrackerParse.escapeHtml(record.status || "не указан")}</em>`,
    `
      <p class="hint">${TrackerParse.escapeHtml(record.path)}</p>
      <p>${TrackerParse.escapeHtml(record.topicId || record.topicField || "идентификатор не указан")}</p>
      <p>Статус в записи: ${TrackerParse.escapeHtml(record.status || "не указан")}</p>
      <p><strong>Что засчитано</strong></p><ul>${(record.credited.length ? record.credited : ["Нет пунктов."]).map((item) => `<li>${TrackerParse.escapeHtml(item)}</li>`).join("")}</ul>
      <p><strong>Что не засчитано</strong></p><ul>${(record.rejected.length ? record.rejected : ["Нет пунктов."]).map((item) => `<li>${TrackerParse.escapeHtml(item)}</li>`).join("")}</ul>
    `,
    Boolean(state.openHistory[record.path]),
  )).join("");
}

function rememberFolds() {
  document.querySelectorAll("[data-fold]").forEach((node) => {
    const id = node.dataset.fold;
    const open = node.open;
    if (id.startsWith("section:")) state.openSections[id.slice(8)] = open;
    else if (id.startsWith("review:")) state.openReview[id.slice(7)] = open;
    else if (id.startsWith("note:")) state.openNotes[id.slice(5)] = open;
    else if (id.startsWith("history:")) state.openHistory[id.slice(8)] = open;
    else if (id.startsWith("extra:")) state.openExtra[id.slice(6)] = open;
    else if (id.startsWith("prev-item:")) state.openPrevious[`item:${id.slice(10)}`] = open;
    else if (id.startsWith("ach-group:")) state.openAchGroups[id.slice(10)] = open;
    else if (id.includes("::")) state.openSubs[id] = open;
  });
}

function render() {
  if (!state.data) return;
  renderWarnings();
  $("updated").textContent = `Обновлено: ${state.data.updatedAt} (Барнаул) · ${state.data.source}`;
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
  $("status-line").textContent = isLocal ? "Загружаю данные из локальной копии репозитория…" : "Загружаю данные из репозитория…";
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
    rememberFolds();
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
    return;
  }
  const reviewAll = event.target.closest("[data-review-all]");
  if (reviewAll) {
    const open = reviewAll.dataset.reviewAll === "1";
    state.data.stats.main
      .filter((topic) => topic.status === "Повторение" || topic.status === "Пройдено с пробелами")
      .forEach((topic) => { state.openReview[topic.id] = open; });
    render();
  }
});

document.addEventListener("toggle", (event) => {
  if (event.target.matches("[data-fold]")) rememberFolds();
}, true);

$("refresh").addEventListener("click", refresh);
$("theme").addEventListener("click", () => {
  setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});

initTheme();
refresh();
setInterval(refresh, REFRESH_MS);
