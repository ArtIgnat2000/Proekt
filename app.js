const PROFILE = "ArtIgnat2000";
const CATEGORY_ORDER = ["learning", "schedule", "games", "other"];

const CATEGORY_INFO = {
  learning: { label: "Учёба", art: "study" },
  schedule: { label: "Расписание", art: "schedule" },
  games: { label: "Игры", art: "games" },
  other: { label: "Другое", art: "other" },
};

const SCHEDULE_PROJECTS = new Set([
  "-1-",
  "Den_S_1V",
  "domashka-bez-slez",
  "DopSchedule",
  "lesson-schedule",
  "meal-schedule",
  "NadyaSchool-timetable",
  "RaspisCan",
  "RaspisCanicyl",
  "schedule",
  "scool_shedule2026",
  "scool_shedule_26_27",
  "Sedule3B",
]);

const GAME_PROJECTS = new Set([
  "containership",
  "Game_snake",
  "It-crismasVI",
  "Scratch",
  "Star_Wars",
]);

const LEARNING_PROJECTS = new Set([
  "1C77",
  "1C83_KA",
  "accent",
  "alphabet",
  "autumn--library-1V",
  "Buffalo4class-",
  "bukvarinsk",
  "bukvarinsk_presentation",
  "Chukchi",
  "dictionary",
  "dictionary_presentation",
  "DZGenerator",
  "ELibPortal",
  "Festival",
  "fraction",
  "lapbookOVZ",
  "library-second-grade-2026",
  "Lyu_Brail",
  "Lyu_Brail2",
  "Math4Class",
  "mentor",
  "mindmap",
  "PrezentBotHelper",
  "PrezentELib",
  "PrezentOIL",
  "Py",
  "school",
  "SchoolBot",
  "School_BOT",
  "slovo2",
  "slovograd",
  "Slovo_Developer",
  "stolbik",
]);

const DISPLAY_NAMES = {
  "-1-": "Расписание 2 «В»",
  accent: "Безударные гласные",
  AttractionsNN: "Достопримечательности НН",
  "autumn--library-1V": "Осенняя библиотека · 1В",
  books: "Книги на лето",
  "Buffalo4class-": "Бизон Буффало · 4 класс",
  Chukchi: "Чукчи — люди настоящей тундры",
  Den_S_1V: "Расписание 1 класса",
  dictionary: "Словарные слова",
  "domashka-bez-slez": "Домашка без слёз",
  DZGenerator: "Генератор домашних заданий",
  ELibPortal: "Школьная библиотека",
  Festival: "Что такое фестиваль?",
  fraction: "Обучение дробям",
  Game_snake: "Змейка",
  HomeSite: "Домашняя страница",
  "It-crismasVI": "IT-Christmas VI",
  "library-second-grade-2026": "Летняя библиотека · 2 класс",
  Lyu_Brail2: "Код Брайля",
  Math4Class: "Число · Math4Class",
  mentor: "Наставник",
  mindmap: "Карта мыслей",
  newyeartradition: "Волшебное путешествие",
  PrezentELib: "Школьная библиотека · презентация",
  PrezentOIL: "Нефть · презентация",
  "quick-shortcut": "Быстрый ярлык",
  schedule: "Школьное расписание",
  SchoolBot: "School Bot",
  scool_shedule_26_27: "Расписание 2026–2027",
  Sedule3B: "Расписание 3 «Б»",
  slovo2: "СЛОВО 2.0",
  slovograd: "Словоград",
  Slovo_Developer: "СЛОВО 2.0 · разработка",
  Star_Wars: "Дуэль на Набу",
  stolbik: "СТОЛБИК",
};

const CURATED_DESCRIPTIONS = {
  "-1-": "Расписание для 2 «В» — школьный проект.",
  accent: "Тренажёр безударных гласных для 2 класса.",
  AttractionsNN: "Путеводитель по достопримечательностям Нижнего Новгорода.",
  "autumn--library-1V": "Книги для чтения на осенних каникулах, 1 «В» класс.",
  books: "Список книг для летнего чтения.",
  "Buffalo4class-": "Интерактивный лэпбук для 4 класса.",
  Chukchi: "Интерактивная презентация о чукчах.",
  Den_S_1V: "Расписание для 1 класса.",
  dictionary: "Словарь словарных слов для школьников 1–11 классов.",
  "domashka-bez-slez": "Расписание уроков для 2 «В» и 4 «Б», календарь каникул и страницы учеников.",
  DZGenerator: "Генератор домашних заданий V-labs для Scratch 3.0.",
  ELibPortal: "Портал школьной библиотеки.",
  Festival: "Презентация о фестивалях с интерактивным глобусом-атласом.",
  fraction: "Интерактивный проект для знакомства с дробями.",
  Game_snake: "Классическая игра «Змейка».",
  HomeSite: "Быстрый доступ к домашним сайтам и полезным ссылкам.",
  "It-crismasVI": "Конкурсный проект на Scratch 3.0 к IT-Christmas VI.",
  "library-second-grade-2026": "Летний список чтения перед 2 классом.",
  Lyu_Brail2: "Интерактивная образовательная презентация о коде Брайля.",
  Math4Class: "Математика с интересом для 1–4 классов.",
  mentor: "Карманный свод и печатные материалы для наставника.",
  mindmap: "Учебный сайт о ментальных картах для детей 8–10 лет.",
  newyeartradition: "Волшебное путешествие о новогодних традициях.",
  PrezentELib: "Презентация школьной библиотеки.",
  PrezentOIL: "Презентация про нефть для школьников.",
  Py: "Материалы курса по машинному обучению на Python.",
  "quick-shortcut": "Инструкция, как добавить сайт на главный экран телефона.",
  schedule: "Школьное расписание.",
  school: "Школа программирования V Labs для детей.",
  SchoolBot: "Telegram-бот для школьников.",
  scool_shedule_26_27: "Школьное расписание · версия 2.2.0.",
  Sedule3B: "Школьное расписание.",
  slovo2: "Офлайн-тренажёр словарных слов для 1–5 классов.",
  slovograd: "Тренажёр по составу слова для учеников 2 класса.",
  Slovo_Developer: "Версия тренажёра «СЛОВО 2.0» для 1–4 классов.",
  Star_Wars: "Спрайты и фоны для Scratch 3.0: дуэль на Набу.",
  stolbik: "Тренажёр сложения и вычитания столбиком для 2 класса.",
};

const CATEGORY_FALLBACKS = {
  learning: "Учебный проект из коллекции ArtIgnat2000.",
  schedule: "Веб-проект с расписанием и полезной школьной информацией.",
  games: "Интерактивный проект, который можно открыть в браузере.",
  other: "Небольшой веб-проект из коллекции ArtIgnat2000.",
};

const ICONS = {
  learning: '<svg viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 5.5v16M8 7h8M8 11h7"/></svg>',
  schedule: '<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="16" rx="2.5"/><path d="M7.5 3v4M16.5 3v4M4 9.5h16M8 13h2M14 13h2M8 17h2"/></svg>',
  games: '<svg viewBox="0 0 24 24"><path d="M7 8h10a4 4 0 0 1 3.8 2.8l1.1 3.6a2.7 2.7 0 0 1-4.4 2.8L15 15H9l-2.5 2.2a2.7 2.7 0 0 1-4.4-2.8l1.1-3.6A4 4 0 0 1 7 8Z"/><path d="M7 10.5v4M5 12.5h4M16.5 11.5h.01M18.5 14h.01"/></svg>',
  other: '<svg viewBox="0 0 24 24"><path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z"/><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15ZM5 2l.7 1.8L7.5 4.5l-1.8.7L5 7l-.7-1.8-1.8-.7 1.8-.7L5 2Z"/></svg>',
};

const state = {
  projects: [],
  type: "sites",
  category: "all",
  query: "",
  sort: "updated",
};

const previewObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const frame = entry.target;
        if (frame.dataset.src && !frame.dataset.loaded) {
          frame.src = frame.dataset.src;
          frame.dataset.loaded = "true";
          delete frame.dataset.src;
        }
        observer.unobserve(frame);
      });
    }, { rootMargin: "260px 0px" })
  : null;

const grid = document.querySelector("#projects-grid");
const searchInput = document.querySelector("#project-search");
const clearSearchButton = document.querySelector("#clear-search");
const categorySelect = document.querySelector("#category-select");
const sortSelect = document.querySelector("#sort-select");
const resultsCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const loadError = document.querySelector("#load-error");

function categoryFor(project) {
  if (SCHEDULE_PROJECTS.has(project.name)) return "schedule";
  if (GAME_PROJECTS.has(project.name)) return "games";
  if (LEARNING_PROJECTS.has(project.name)) return "learning";
  return "other";
}

function titleFor(project) {
  return DISPLAY_NAMES[project.name] || project.name;
}

function descriptionFor(project, category) {
  const curated = CURATED_DESCRIPTIONS[project.name];
  if (curated) return curated;
  if (project.description && project.description.trim()) return project.description.trim();
  return CATEGORY_FALLBACKS[category];
}

function normalize(value) {
  return String(value || "")
    .toLocaleLowerCase("ru-RU")
    .replace(/ё/g, "е")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function russianCount(number, one, few, many) {
  const lastTwo = number % 100;
  const last = number % 10;
  if (lastTwo >= 11 && lastTwo <= 14) return many;
  if (last === 1) return one;
  if (last >= 2 && last <= 4) return few;
  return many;
}

function formatUpdatedAt(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })
    .format(date)
    .replace(/\sг\.$/, "");
}

function safeExternalUrl(value) {
  if (typeof value !== "string" || !value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:") return null;
    if (url.hostname === "github.com" && url.pathname.startsWith(`/${PROFILE}/`)) return url.href;
    if (url.hostname === "artignat2000.github.io" && url.pathname.split("/").filter(Boolean).length >= 1) return url.href;
  } catch {
    return null;
  }
  return null;
}

function makeExternalLink(url, className, label) {
  const link = document.createElement("a");
  link.className = className;
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", label);
  return link;
}

function makeArrowIcon() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 16 16");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML = '<path d="M5 3h8v8M13 3 4 12" />';
  return svg;
}

function shortMark(name) {
  const cleaned = String(name).replace(/[^\p{L}\p{N}]/gu, "");
  return (cleaned.slice(0, 2) || "AG").toLocaleUpperCase("ru-RU");
}

function makePreviewPlaceholder(project, category, isCodeOnly = false) {
  const placeholder = document.createElement("div");
  placeholder.className = `preview-placeholder${isCodeOnly ? " preview-placeholder-code" : ""}`;
  placeholder.setAttribute("aria-hidden", "true");

  const emblem = document.createElement("span");
  emblem.className = "preview-mock-icon";
  emblem.innerHTML = ICONS[category];

  const copy = document.createElement("span");
  copy.className = "preview-mock-copy";

  const kicker = document.createElement("span");
  kicker.className = "preview-mock-kicker";
  kicker.textContent = isCodeOnly ? "ИСХОДНЫЙ КОД" : "МИНИ-ПРЕВЬЮ САЙТА";

  const title = document.createElement("strong");
  title.className = "preview-mock-title";
  title.textContent = titleFor(project);

  const detail = document.createElement("span");
  detail.className = "preview-mock-detail";
  detail.textContent = project.language || "Веб-проект";

  copy.append(kicker, title, detail);

  const bars = document.createElement("span");
  bars.className = "preview-mock-bars";
  bars.setAttribute("aria-hidden", "true");
  bars.innerHTML = "<i></i><i></i><i></i>";

  placeholder.append(emblem, copy, bars);
  return placeholder;
}

function makeProjectCard(project, position) {
  const category = categoryFor(project);
  const categoryInfo = CATEGORY_INFO[category];
  const siteUrl = safeExternalUrl(project.siteUrl);
  const repoUrl = safeExternalUrl(project.repoUrl);
  const card = document.createElement("article");
  card.className = "project-card";

  const art = document.createElement("div");
  art.className = `project-art art-${categoryInfo.art}`;
  art.setAttribute("aria-hidden", "true");

  const previewChrome = document.createElement("div");
  previewChrome.className = "preview-chrome";
  const previewDots = document.createElement("span");
  previewDots.className = "preview-dots";
  previewDots.innerHTML = "<i></i><i></i><i></i>";
  const previewAddress = document.createElement("span");
  previewAddress.className = "preview-address";
  previewAddress.textContent = siteUrl
    ? new URL(siteUrl).hostname + new URL(siteUrl).pathname
    : `github.com/${PROFILE}/${project.name}`;
  const previewState = document.createElement("span");
  previewState.className = `preview-state${siteUrl ? "" : " preview-state-code"}`;
  previewState.textContent = siteUrl ? "LIVE" : "CODE";
  previewChrome.append(previewDots, previewAddress, previewState);

  const previewViewport = document.createElement("div");
  previewViewport.className = "preview-viewport";
  previewViewport.append(makePreviewPlaceholder(project, category, !siteUrl));

  if (siteUrl) {
    const frame = document.createElement("iframe");
    frame.className = "site-preview-frame";
    frame.title = `Предпросмотр сайта «${titleFor(project)}»`;
    frame.loading = "lazy";
    frame.referrerPolicy = "no-referrer";
    frame.setAttribute("sandbox", "allow-scripts");
    frame.setAttribute("scrolling", "no");
    frame.setAttribute("tabindex", "-1");
    frame.dataset.src = siteUrl;
    previewViewport.append(frame);
  }

  const index = document.createElement("span");
  index.className = "art-index";
  index.textContent = String(position + 1).padStart(2, "0");
  art.append(previewChrome, previewViewport, index);

  const body = document.createElement("div");
  body.className = "project-body";

  const overline = document.createElement("div");
  overline.className = "project-overline";

  const language = document.createElement("span");
  language.textContent = project.language || "WEB";

  const status = document.createElement("span");
  status.className = `project-status${siteUrl ? "" : " is-code"}`;
  status.textContent = siteUrl ? "САЙТ" : "ИСХОДНИК";
  overline.append(language, status);

  const title = document.createElement("h3");
  title.className = "project-title";
  title.textContent = titleFor(project);

  const repoName = document.createElement("span");
  repoName.className = "project-repo";
  repoName.textContent = `${PROFILE} / ${project.name}`;

  const description = document.createElement("p");
  description.className = "project-description";
  description.textContent = descriptionFor(project, category);

  const meta = document.createElement("div");
  meta.className = "project-meta";

  const categoryPill = document.createElement("span");
  categoryPill.className = "meta-pill category-pill";
  categoryPill.textContent = categoryInfo.label;
  meta.append(categoryPill);

  const updatedLabel = formatUpdatedAt(project.updatedAt);
  if (updatedLabel) {
    const updated = document.createElement("time");
    updated.className = "project-updated";
    updated.dateTime = project.updatedAt;
    updated.textContent = updatedLabel;
    meta.append(updated);
  }

  body.append(overline, title, repoName, description, meta);

  const actions = document.createElement("div");
  actions.className = `project-actions${siteUrl ? "" : " is-single"}`;

  if (siteUrl) {
    const openSite = makeExternalLink(siteUrl, "project-open", `Открыть сайт «${titleFor(project)}»`);
    openSite.append(document.createTextNode("Открыть сайт"), makeArrowIcon());
    actions.append(openSite);

    if (repoUrl) {
      const source = makeExternalLink(repoUrl, "project-source", `Открыть исходный код проекта «${titleFor(project)}»`);
      source.append(document.createTextNode("Код"), makeArrowIcon());
      actions.append(source);
    }
  } else if (repoUrl) {
    const openRepo = makeExternalLink(repoUrl, "project-open", `Открыть репозиторий «${titleFor(project)}» на GitHub`);
    openRepo.append(document.createTextNode("Открыть репозиторий"), makeArrowIcon());
    actions.append(openRepo);
  }

  card.append(art, body, actions);
  return card;
}

function updateCounts() {
  const total = state.projects.length;
  const sites = state.projects.filter((project) => Boolean(safeExternalUrl(project.siteUrl))).length;
  const codeOnly = total - sites;

  document.querySelector("#stat-sites").textContent = String(sites);
  document.querySelector("#stat-projects").textContent = String(total);
  document.querySelector("#count-all").textContent = String(total);
  document.querySelector("#count-sites").textContent = String(sites);
  document.querySelector("#count-code").textContent = String(codeOnly);
  document.querySelector("#hero-count").textContent = `${total} публичных проектов · ${sites} сайтов с GitHub Pages`;
  document.querySelector("#floating-pages-count").textContent = `${sites} страниц на GitHub Pages`;

  const categoryCounts = new Map();
  state.projects.forEach((project) => {
    const category = categoryFor(project);
    categoryCounts.set(category, (categoryCounts.get(category) || 0) + 1);
  });

  const options = [new Option(`Все направления · ${total}`, "all")];
  CATEGORY_ORDER.forEach((category) => {
    const count = categoryCounts.get(category) || 0;
    if (count) options.push(new Option(CATEGORY_INFO[category].label, category));
  });
  categorySelect.replaceChildren(...options);
}

function sortProjects(projects) {
  return projects.sort((left, right) => {
    if (state.sort === "name") {
      return titleFor(left).localeCompare(titleFor(right), "ru", { sensitivity: "base" });
    }
    return new Date(right.updatedAt).getTime() - new Date(left.updatedAt).getTime();
  });
}

function render() {
  const query = normalize(state.query.trim());
  const visible = state.projects.filter((project) => {
    const hasSite = Boolean(safeExternalUrl(project.siteUrl));
    if (state.type === "sites" && !hasSite) return false;
    if (state.type === "code" && hasSite) return false;

    const category = categoryFor(project);
    if (state.category !== "all" && category !== state.category) return false;

    if (query) {
      const haystack = normalize([
        project.name,
        titleFor(project),
        project.description,
        CURATED_DESCRIPTIONS[project.name],
        project.language,
        CATEGORY_INFO[category].label,
      ].filter(Boolean).join(" "));
      if (!haystack.includes(query)) return false;
    }
    return true;
  });

  sortProjects(visible);
  const fragment = document.createDocumentFragment();
  visible.forEach((project, index) => fragment.append(makeProjectCard(project, index)));
  if (previewObserver) previewObserver.disconnect();
  grid.replaceChildren(fragment);
  const unloadedFrames = grid.querySelectorAll(".site-preview-frame[data-src]");
  if (previewObserver) {
    unloadedFrames.forEach((frame) => previewObserver.observe(frame));
  } else {
    unloadedFrames.forEach((frame) => {
      frame.src = frame.dataset.src;
      frame.dataset.loaded = "true";
      delete frame.dataset.src;
    });
  }
  grid.setAttribute("aria-busy", "false");

  const noun = state.type === "sites"
    ? russianCount(visible.length, "сайт", "сайта", "сайтов")
    : state.type === "code"
      ? russianCount(visible.length, "репозиторий", "репозитория", "репозиториев")
      : russianCount(visible.length, "проект", "проекта", "проектов");
  resultsCount.textContent = query || state.category !== "all"
    ? `Найдено ${visible.length} ${noun}`
    : `Показано ${visible.length} ${noun}`;

  emptyState.hidden = visible.length !== 0;
  grid.hidden = visible.length === 0;
  clearSearchButton.hidden = state.query.length === 0;
}

function setType(type) {
  state.type = type;
  document.querySelectorAll(".filter-button").forEach((button) => {
    const active = button.dataset.type === type;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  render();
}

async function initialize() {
  try {
    const response = await fetch("./projects.json", { headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error(`Не удалось прочитать projects.json (${response.status})`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error("Некорректный формат каталога");

    state.projects = data.filter((project) => project && typeof project.name === "string");
    updateCounts();
    render();
  } catch (error) {
    console.error("Catalog load failed:", error);
    grid.setAttribute("aria-busy", "false");
    loadError.hidden = false;
    resultsCount.textContent = "Каталог временно недоступен";
  }
}

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => setType(button.dataset.type));
});

searchInput.addEventListener("input", () => {
  state.query = searchInput.value;
  render();
});

clearSearchButton.addEventListener("click", () => {
  searchInput.value = "";
  state.query = "";
  searchInput.focus();
  render();
});

categorySelect.addEventListener("change", () => {
  state.category = categorySelect.value;
  render();
});

sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  render();
});

document.querySelector("#reset-filters").addEventListener("click", () => {
  searchInput.value = "";
  state.query = "";
  state.category = "all";
  categorySelect.value = "all";
  setType("all");
});

initialize();
