/* Разбор роадмапа, записей прогресса и конспектов. */

const KNOWN_STATUSES = [
  "Не начато",
  "В процессе",
  "Повторение",
  "Пройдено",
  "Пройдено с пробелами",
];

const STATUS_FIELDS = [
  "Статус после занятия",
  "Статус после проверки",
  "Статус раздела",
  "Статус",
];

const ID_FIELDS = ["Идентификатор темы", "Идентификатор"];

function escapeHtml(text) {
  return String(text ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function stripTicks(value) {
  return String(value ?? "")
    .trim()
    .replace(/^`+|`+$/g, "")
    .trim();
}

function normalizeDate(value) {
  const text = String(value ?? "");
  const iso = text.match(/(\d{4}-\d{2}-\d{2})/);
  if (iso) return iso[1];
  const ru = text.match(/(\d{2})\.(\d{2})\.(\d{4})/);
  if (ru) return `${ru[3]}-${ru[2]}-${ru[1]}`;
  return "";
}

function dateFromFilename(path) {
  const name = path.split("/").pop() || "";
  const match = name.match(/^(\d{4}-\d{2}-\d{2})/);
  return match ? match[1] : "";
}

function looksLikeTopicId(value) {
  const text = stripTicks(value);
  return /^(labs\/|previous\/|[a-z0-9._-]+\/)/i.test(text) || text.includes("/");
}

function mentorUrl(topic, roadmap) {
  const path = String(topic.path || topic.id || "").split("#")[0];
  if (!path || path.startsWith("previous/")) return "";
  const repo = String(roadmap.mentor_repo || "https://github.com/dedanimalfarm/lern").replace(/\/$/, "");
  const branch = roadmap.mentor_branch || "main";
  return `${repo}/tree/${branch}/${path}`;
}

function parseRoadmap(raw) {
  const data = jsyaml.load(raw);
  if (!data || !Array.isArray(data.topics)) {
    throw new Error("В roadmap.yaml нет списка тем.");
  }
  return data;
}

function fieldValue(lines, names) {
  for (const name of names) {
    const prefix = `- ${name}:`;
    for (const line of lines) {
      if (line.startsWith(prefix)) {
        return stripTicks(line.slice(prefix.length));
      }
    }
  }
  return "";
}

function collectSection(lines, titles) {
  const wanted = titles.map((title) => title.toLowerCase());
  const items = [];
  let active = false;
  for (const line of lines) {
    const heading = line.match(/^#{2,3}\s+(.+)$/);
    if (heading) {
      const title = heading[1].trim().toLowerCase();
      active = wanted.includes(title);
      continue;
    }
    if (!active) continue;
    const bullet = line.match(/^\s*[-*]\s+(.+)$/);
    if (bullet) items.push(bullet[1].trim());
  }
  return items;
}

function parseProgressFile(path, raw) {
  const lines = String(raw ?? "").replace(/\r\n/g, "\n").split("\n");
  const titleLine = lines.find((line) => line.startsWith("# "));
  const title = titleLine ? titleLine.slice(2).trim() : path.split("/").pop();
  const date = normalizeDate(fieldValue(lines, ["Дата"])) || dateFromFilename(path);
  let topicId = fieldValue(lines, ID_FIELDS);
  const topicField = fieldValue(lines, ["Тема"]);
  if (!topicId && looksLikeTopicId(topicField)) {
    topicId = stripTicks(topicField);
  }
  const status = fieldValue(lines, STATUS_FIELDS);
  return {
    path,
    title,
    date,
    topicId,
    topicField,
    status,
    credited: collectSection(lines, ["Что засчитано"]),
    rejected: collectSection(lines, ["Что не засчитано"]),
    weak: collectSection(lines, ["Слабые места"]),
    summary: collectSection(lines, ["Краткое содержание для повторения"]),
    raw,
  };
}

function extractCommands(raw) {
  const commands = [];
  const blocks = String(raw ?? "").matchAll(/```(?:bash|sh|shell)?\n([\s\S]*?)```/g);
  for (const block of blocks) {
    for (const line of block[1].split("\n")) {
      const clean = line.replace(/#.*$/, "").trim();
      if (clean) commands.push(clean);
    }
  }
  const inline = String(raw ?? "").matchAll(/`([^`\n]{2,80})`/g);
  for (const item of inline) {
    const value = item[1].trim();
    if (/^[a-z0-9./_|[\]-]+(\s|$)/i.test(value) || value.includes(" ")) {
      commands.push(value);
    }
  }
  return [...new Set(commands)].slice(0, 40);
}

function extractTerms(raw) {
  const terms = [];
  const headings = String(raw ?? "").matchAll(/^#{1,3}\s+(.+)$/gm);
  for (const item of headings) terms.push(item[1].replace(/[`*]/g, "").trim());
  const bold = String(raw ?? "").matchAll(/\*\*([^*]{2,60})\*\*/g);
  for (const item of bold) terms.push(item[1].trim());
  return [...new Set(terms)].slice(0, 40);
}

function firstParagraph(raw) {
  const lines = String(raw ?? "").replace(/\r\n/g, "\n").split("\n");
  const parts = [];
  for (const line of lines) {
    if (!line.trim() || line.startsWith("#") || line.startsWith("```") || line.startsWith(">") || line.startsWith("|") || line.startsWith("- ")) {
      if (parts.length) break;
      continue;
    }
    parts.push(line.trim());
    if (parts.join(" ").length > 220) break;
  }
  return parts.join(" ");
}

function topicIdsFromNote(path, raw, topics) {
  const ids = new Set();
  const text = String(raw ?? "");
  const lab = text.match(/Лабораторная:\s*`([^`]+)`/);
  if (lab) ids.add(lab[1]);
  for (const topic of topics) {
    if (text.includes(topic.id) || text.includes(topic.path)) ids.add(topic.id);
  }
  const file = path.split("/").pop() || "";
  const numbered = file.match(/^(\d+)[.-]/);
  if (numbered && path.startsWith("konspekty/") && !path.includes("ранее-linux")) {
    const num = String(Number(numbered[1]));
    const found = topics.find((topic) => topic.id.includes(`/${num}.`) || topic.id.includes(`/${numbered[1]}.`));
    if (found) ids.add(found.id);
  }
  if (path.includes("linux-processes-00")) ids.add("labs/linux-processes/00-basics");
  if (path.includes("linux-processes-01")) ids.add("labs/linux-processes/01-lab");
  return [...ids];
}

function parseKonspekt(path, raw, topics) {
  const titleMatch = String(raw ?? "").match(/^#\s+(.+)$/m);
  return {
    path,
    title: titleMatch ? titleMatch[1].replace(/[`*]/g, "").trim() : path.split("/").pop(),
    legacy: path.includes("/ранее-linux/"),
    mentor: path.includes("/mentor/"),
    summary: firstParagraph(raw),
    commands: extractCommands(raw),
    terms: extractTerms(raw),
    topicIds: topicIdsFromNote(path, raw, topics),
    raw,
  };
}

function parsePreviousTasks(roadmapMd) {
  const lines = String(roadmapMd ?? "").replace(/\r\n/g, "\n").split("\n");
  const start = lines.findIndex((line) => line.trim() === "## Ранее сданные задания");
  if (start < 0) return [];
  const items = [];
  for (let i = start + 1; i < lines.length; i += 1) {
    if (lines[i].startsWith("## ")) break;
    const bullet = lines[i].match(/^\s*[-*]\s+(.+)$/);
    if (bullet) items.push(bullet[1].trim());
  }
  return items;
}

function renderMarkdown(raw) {
  const text = String(raw ?? "").replace(/\r\n/g, "\n");
  const lines = text.split("\n");
  const html = [];
  let inCode = false;
  let code = [];
  let listType = "";
  let inTable = false;

  const closeList = () => {
    if (listType) {
      html.push(listType === "ol" ? "</ol>" : "</ul>");
      listType = "";
    }
  };
  const closeTable = () => {
    if (inTable) {
      html.push("</tbody></table>");
      inTable = false;
    }
  };
  const inline = (value) => {
    let out = escapeHtml(value);
    out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
    out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    out = out.replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    return out;
  };

  for (const line of lines) {
    if (line.startsWith("```")) {
      closeList();
      closeTable();
      if (inCode) {
        html.push(`<pre><code>${escapeHtml(code.join("\n"))}</code></pre>`);
        code = [];
        inCode = false;
      } else {
        inCode = true;
      }
      continue;
    }
    if (inCode) {
      code.push(line);
      continue;
    }
    if (/^\|/.test(line)) {
      closeList();
      const cells = line.split("|").slice(1, -1).map((cell) => cell.trim());
      if (cells.every((cell) => /^:?-+:?$/.test(cell))) continue;
      if (!inTable) {
        html.push("<table><tbody>");
        inTable = true;
      }
      html.push(`<tr>${cells.map((cell) => `<td>${inline(cell)}</td>`).join("")}</tr>`);
      continue;
    }
    closeTable();
    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    if (heading) {
      closeList();
      const level = heading[1].length;
      html.push(`<h${level}>${inline(heading[2])}</h${level}>`);
      continue;
    }
    if (/^>\s?/.test(line)) {
      closeList();
      html.push(`<blockquote>${inline(line.replace(/^>\s?/, ""))}</blockquote>`);
      continue;
    }
    const ul = line.match(/^\s*[-*]\s+(.+)$/);
    if (ul) {
      if (listType !== "ul") {
        closeList();
        html.push("<ul>");
        listType = "ul";
      }
      html.push(`<li>${inline(ul[1])}</li>`);
      continue;
    }
    const ol = line.match(/^\s*\d+\.\s+(.+)$/);
    if (ol) {
      if (listType !== "ol") {
        closeList();
        html.push("<ol>");
        listType = "ol";
      }
      html.push(`<li>${inline(ol[1])}</li>`);
      continue;
    }
    closeList();
    if (!line.trim()) continue;
    html.push(`<p>${inline(line)}</p>`);
  }
  closeList();
  closeTable();
  if (inCode) html.push(`<pre><code>${escapeHtml(code.join("\n"))}</code></pre>`);
  return html.join("");
}

window.TrackerParse = {
  KNOWN_STATUSES,
  escapeHtml,
  mentorUrl,
  parseRoadmap,
  parseProgressFile,
  parseKonspekt,
  parsePreviousTasks,
  renderMarkdown,
};
