/**
 * Academic Homepage Renderer & Interactive Controller
 * Zero external dependencies — works both offline (file://) and on GitHub Pages.
 */

(function () {
  "use strict";

  const DATA = window.SITE_DATA;
  if (!DATA) return;

  // 内置高清矢量图标库（无外部 CDN 依赖，校园网/离线秒开）
  const ICONS = {
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    location: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    fingerprint: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/><path d="M14 13.12c0 2.38 0 6.38-1 8.88"/><path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"/><path d="M2 12a10 10 0 0 1 18-6"/><path d="M2 16h.01"/><path d="M21.8 16c.2-2 .131-5.354 0-6"/><path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"/><path d="M8.65 22c.21-.66.45-1.32.57-2"/><path d="M9 6.8a6 6 0 0 1 9 5.2v2"/></svg>',
    scholar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>',
    orcid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 9v7"/><circle cx="8" cy="6.5" r="0.6" fill="currentColor"/><path d="M11.5 16V9h2.6a3.5 3.5 0 0 1 0 7h-2.6Z"/></svg>',
    dblp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
    cv: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    key: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg>',
    network: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M10.7 7.2 6.3 15.8M13.3 7.2l4.4 8.6M7.5 18h9"/></svg>',
    blocks: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1.5"/><rect width="7" height="7" x="14" y="3" rx="1.5"/><rect width="7" height="7" x="14" y="14" rx="1.5"/><rect width="7" height="7" x="3" y="14" rx="1.5"/><path d="M10 6.5h4M17.5 10v4M10 17.5h4M6.5 10v4"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>',
    cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    grad: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
    briefcase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>',
    pdf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>',
    quote: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>'
  };

  // 界面固定词条字典
  const UI_STRINGS = {
    en: {
      navAbout: "About",
      navNews: "News",
      navPubs: "Publications",
      navEduHonors: "Education & Honors",
      aboutTitle: "About Me",
      newsTitle: "Recent News",
      pubsTitle: "Publications",
      pubsNote: "* indicates equal contribution or corresponding author.",
      filterSelected: "Selected",
      filterAll: "All",
      eduTitle: "Education",
      honorsTitle: "Honors & Awards",
      copyBtn: "Copy",
      copiedEmail: "Email copied to clipboard",
      copiedBib: "BibTeX copied to clipboard",
      copyBibBtn: "Copy BibTeX",
      lastUpdated: "Last updated:",
      backToTop: "Back to top ↑"
    },
    zh: {
      navAbout: "关于我",
      navNews: "最新动态",
      navPubs: "学术论文",
      navEduHonors: "教育与荣誉",
      aboutTitle: "个人简介",
      newsTitle: "最新动态",
      pubsTitle: "学术论文",
      pubsNote: "* 表示共同第一作者或通讯作者。",
      filterSelected: "精选论文",
      filterAll: "全部",
      eduTitle: "教育背景",
      honorsTitle: "荣誉奖项",
      copyBtn: "复制",
      copiedEmail: "邮箱地址已复制到剪贴板",
      copiedBib: "BibTeX 引用已复制到剪贴板",
      copyBibBtn: "复制 BibTeX",
      lastUpdated: "最后更新：",
      backToTop: "回到顶部 ↑"
    }
  };

  let state = {
    lang: loadSaved("ias_homepage_lang") || (DATA.settings && DATA.settings.defaultLang) || "en",
    theme: document.documentElement.getAttribute("data-theme") || "dark",
    pubFilter: "selected",
    activeBibtex: ""
  };

  function loadSaved(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function saveVal(key, val) {
    try {
      localStorage.setItem(key, val);
    } catch (e) {}
  }

  // 多语言字段解析器：兼容 { en, zh } 对象或单语字符串
  function t(val) {
    if (val == null) return "";
    if (typeof val === "string") return val;
    return val[state.lang] || val.en || val.zh || "";
  }

  function ui(key) {
    return (UI_STRINGS[state.lang] && UI_STRINGS[state.lang][key]) || UI_STRINGS.en[key] || key;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(successMsg));
      return;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch (e) {}
    document.body.removeChild(ta);
  }

  // 渲染顶部导航与控制按钮
  function renderNavbar() {
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    const nameStr = t(DATA.profile.name);
    const instStr = t(DATA.profile.institution);
    document.title = `${nameStr} · ${instStr}`;

    document.getElementById("nav-name").textContent = nameStr;
    document.getElementById("lang-toggle-label").textContent = state.lang === "en" ? "中文" : "EN";
    document.getElementById("theme-toggle").innerHTML =
      state.theme === "dark" ? ICONS.sun : ICONS.moon;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = ui(el.getAttribute("data-i18n"));
    });
  }

  // 渲染左侧个人信息毛玻璃卡片
  function renderProfile() {
    const p = DATA.profile;
    const linksHtml = (p.links || [])
      .filter((item) => item.url)
      .map(
        (item) => `
        <a class="social-pill" href="${escapeHtml(item.url)}" target="_blank" rel="noopener">
          ${ICONS[item.icon] || ICONS.link}
          <span>${escapeHtml(t(item.label))}</span>
        </a>`
      )
      .join("");

    const pgpHtml = p.pgpFingerprint
      ? `<div class="profile-meta-item">
           ${ICONS.fingerprint}
           <span class="pgp-badge">${escapeHtml(p.pgpFingerprint)}</span>
         </div>`
      : "";

    document.getElementById("profile-card").innerHTML = `
      <div class="profile-avatar-wrap">
        <img class="profile-avatar" src="${escapeHtml(p.avatar)}" alt="${escapeHtml(t(p.name))}" />
      </div>
      <h1 class="profile-name">${escapeHtml(t(p.name))}</h1>
      ${p.altName ? `<div class="profile-alt-name">${escapeHtml(t(p.altName))}</div>` : ""}
      <div class="profile-role">${escapeHtml(t(p.role))}</div>
      <a class="profile-inst" href="${escapeHtml(p.institutionUrl || "#")}" target="_blank" rel="noopener">
        ${escapeHtml(t(p.institution))}
      </a>

      <div class="profile-meta-list">
        ${
          p.office
            ? `<div class="profile-meta-item">
                 ${ICONS.location}
                 <span>${escapeHtml(t(p.office))}</span>
               </div>`
            : ""
        }
        ${
          p.emailDisplay
            ? `<div class="profile-meta-item">
                 ${ICONS.email}
                 <span>${escapeHtml(p.emailDisplay)}</span>
                 ${
                   p.emailRaw
                     ? `<button type="button" class="email-copy-btn" id="copy-email-btn">${escapeHtml(ui("copyBtn"))}</button>`
                     : ""
                 }
               </div>`
            : ""
        }
        ${pgpHtml}
      </div>

      <div class="social-links">${linksHtml}</div>
    `;

    const copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn && p.emailRaw) {
      copyBtn.addEventListener("click", () => copyText(p.emailRaw, ui("copiedEmail")));
    }
  }

  // 渲染右侧个人简介与研究兴趣 Bento 卡片
  function renderBioAndInterests() {
    const p = DATA.profile;
    const statusHtml = p.statusBadge
      ? `<span class="status-pill"><span class="status-pill-dot"></span>${escapeHtml(t(p.statusBadge))}</span>`
      : "";

    const paragraphs = (p.bio || []).map((para) => `<p>${t(para)}</p>`).join("");

    document.getElementById("bio-card").innerHTML = `
      <div class="bio-header">
        <h2 class="section-eyebrow">${ICONS.user}<span>${escapeHtml(ui("aboutTitle"))}</span></h2>
        ${statusHtml}
      </div>
      <div class="bio-content">${paragraphs}</div>
    `;

    document.getElementById("interests-grid").innerHTML = (p.interests || [])
      .map(
        (item) => `
        <div class="glass-card interest-card">
          <div class="interest-icon">${ICONS[item.icon] || ICONS.shield}</div>
          <div>
            <h3 class="interest-title">${escapeHtml(t(item.title))}</h3>
            <p class="interest-desc">${escapeHtml(t(item.desc))}</p>
          </div>
        </div>`
      )
      .join("");
  }

  // 渲染最新动态
  function renderNews() {
    document.getElementById("news-heading").innerHTML =
      `${ICONS.sparkles}<span>${escapeHtml(ui("newsTitle"))}</span>`;

    document.getElementById("news-list").innerHTML = (DATA.news || [])
      .map((item) => {
        const badgeMod =
          item.tagType === "accent"
            ? "news-badge--accent"
            : item.tagType === "gold"
              ? "news-badge--gold"
              : "";
        return `
          <li class="news-item">
            <span class="news-date">${escapeHtml(item.date)}</span>
            <span class="news-badge ${badgeMod}">${escapeHtml(t(item.tag))}</span>
            <span class="news-text">${t(item.content)}</span>
          </li>`;
      })
      .join("");
  }

  // 渲染学术论文与筛选器
  function renderPublications() {
    document.getElementById("pubs-heading").innerHTML =
      `${ICONS.book}<span>${escapeHtml(ui("pubsTitle"))}</span>`;
    const pubs = DATA.publications || [];
    const hasCoFirstMark = pubs.some((p) =>
      (p.authors || []).some((a) => /[*†‡#]+$/.test(a.trim()))
    );
    document.getElementById("pubs-note").textContent = hasCoFirstMark ? ui("pubsNote") : "";
    const tagSet = new Set();
    pubs.forEach((p) => (p.tags || []).forEach((tag) => tagSet.add(tag)));

    const filters = [
      { key: "selected", label: ui("filterSelected") },
      { key: "all", label: `${ui("filterAll")} (${pubs.length})` },
      ...Array.from(tagSet).map((tag) => ({ key: `tag:${tag}`, label: tag }))
    ];

    const filterContainer = document.getElementById("pub-filters");
    filterContainer.innerHTML = filters
      .map(
        (f) => `
        <button
          type="button"
          class="filter-btn ${state.pubFilter === f.key ? "active" : ""}"
          data-filter="${escapeHtml(f.key)}"
        >${escapeHtml(f.label)}</button>`
      )
      .join("");

    filterContainer.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.pubFilter = btn.getAttribute("data-filter");
        renderPublications();
      });
    });

    const highlightSet = new Set(
      ((DATA.settings && DATA.settings.highlightAuthors) || []).map((n) => n.toLowerCase().trim())
    );

    const visiblePubs = pubs.filter((p) => {
      if (state.pubFilter === "selected") return Boolean(p.selected);
      if (state.pubFilter === "all") return true;
      if (state.pubFilter.startsWith("tag:")) {
        const tag = state.pubFilter.slice(4);
        return (p.tags || []).includes(tag);
      }
      return true;
    });

    const listEl = document.getElementById("pub-list");
    listEl.innerHTML = visiblePubs
      .map((p, idx) => {
        const authorsHtml = (p.authors || [])
          .map((author) => {
            const cleanName = author.replace(/[*†‡#]+$/g, "").trim().toLowerCase();
            const isMe = highlightSet.has(cleanName);
            return isMe
              ? `<span class="pub-author-me">${escapeHtml(author)}</span>`
              : escapeHtml(author);
          })
          .join(", ");

        const badgeColorClass =
          p.venueColor === "indigo"
            ? "pub-venue-badge--indigo"
            : p.venueColor === "cyan"
              ? "pub-venue-badge--cyan"
              : "";

        const links = p.links || {};
        const actionBtns = [];
        if (links.paper) {
          actionBtns.push(
            `<a class="pub-btn" href="${escapeHtml(links.paper)}" target="_blank" rel="noopener">${ICONS.link}<span>DOI / Paper</span></a>`
          );
        }
        if (links.pdf) {
          actionBtns.push(
            `<a class="pub-btn" href="${escapeHtml(links.pdf)}" target="_blank" rel="noopener">${ICONS.pdf}<span>PDF</span></a>`
          );
        }
        if (links.code) {
          actionBtns.push(
            `<a class="pub-btn" href="${escapeHtml(links.code)}" target="_blank" rel="noopener">${ICONS.github}<span>Code</span></a>`
          );
        }
        if (links.project) {
          actionBtns.push(
            `<a class="pub-btn" href="${escapeHtml(links.project)}" target="_blank" rel="noopener">${ICONS.link}<span>Project</span></a>`
          );
        }
        if (links.slides) {
          actionBtns.push(
            `<a class="pub-btn" href="${escapeHtml(links.slides)}" target="_blank" rel="noopener">${ICONS.layers}<span>Slides</span></a>`
          );
        }
        if (p.bibtex) {
          actionBtns.push(
            `<button type="button" class="pub-btn" data-bib-idx="${idx}">${ICONS.quote}<span>BibTeX</span></button>`
          );
        }

        return `
          <article class="glass-card pub-card">
            <div class="pub-thumb-wrap">
              <img class="pub-thumb" src="${escapeHtml(p.image || "./assets/paper-ndss27-apid.svg")}" alt="${escapeHtml(p.title)}" loading="lazy" />
              ${
                p.venueShort
                  ? `<span class="pub-venue-badge ${badgeColorClass}">${escapeHtml(p.venueShort)}</span>`
                  : ""
              }
            </div>
            <div class="pub-body">
              <h3 class="pub-title">${escapeHtml(p.title)}</h3>
              <div class="pub-authors">${authorsHtml}</div>
              <div class="pub-venue-line">
                <span>${escapeHtml(t(p.venue))}</span>
                ${p.status ? `<span class="pub-status">${escapeHtml(t(p.status))}</span>` : ""}
                ${p.award ? `<span class="pub-award">${escapeHtml(t(p.award))}</span>` : ""}
              </div>
              ${p.summary ? `<p class="pub-summary">${escapeHtml(t(p.summary))}</p>` : ""}
              <div class="pub-actions">${actionBtns.join("")}</div>
            </div>
          </article>`;
      })
      .join("");

    listEl.querySelectorAll("[data-bib-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pub = visiblePubs[Number(btn.getAttribute("data-bib-idx"))];
        if (pub && pub.bibtex) openBibtexModal(pub.bibtex);
      });
    });
  }

  // 渲染教育背景与荣誉奖项
  function renderEducationAndHonors() {
    document.getElementById("edu-heading").innerHTML =
      `${ICONS.grad}<span>${escapeHtml(ui("eduTitle"))}</span>`;

    document.getElementById("edu-timeline").innerHTML = (DATA.education || [])
      .map(
        (e) => `
        <div class="timeline-item">
          <div class="timeline-period">${escapeHtml(t(e.period))}</div>
          <h3 class="timeline-title">${escapeHtml(t(e.degree))}</h3>
          <div class="timeline-org">${escapeHtml(t(e.school))}</div>
          ${e.detail ? `<div class="timeline-detail">${escapeHtml(t(e.detail))}</div>` : ""}
        </div>`
      )
      .join("");

    document.getElementById("honors-heading").innerHTML =
      `${ICONS.award}<span>${escapeHtml(ui("honorsTitle"))}</span>`;

    document.getElementById("honors-list").innerHTML = (DATA.honors || [])
      .map(
        (h) => `
        <li class="honor-item">
          <span class="honor-year">${escapeHtml(h.year)}</span>
          <div>
            <span class="honor-main">${escapeHtml(t(h.title))}</span>
            ${h.issuer ? `<span class="honor-issuer">· ${escapeHtml(t(h.issuer))}</span>` : ""}
          </div>
        </li>`
      )
      .join("");
  }

  // 渲染页脚
  function renderFooter() {
    const year = new Date().getFullYear();
    const updated = DATA.settings && DATA.settings.lastUpdated ? t(DATA.settings.lastUpdated) : "";
    document.getElementById("site-footer").innerHTML = `
      <div>© ${year} ${escapeHtml(t(DATA.profile.name))} · ${escapeHtml(t(DATA.profile.institution))}</div>
      <div>
        ${updated ? `<span>${escapeHtml(ui("lastUpdated"))} ${escapeHtml(updated)} · </span>` : ""}
        <a href="#top">${escapeHtml(ui("backToTop"))}</a>
      </div>
    `;
  }

  // BibTeX 弹窗逻辑
  const modalEl = document.getElementById("bibtex-modal");
  const modalPreEl = document.getElementById("bibtex-content");
  const modalCopyBtn = document.getElementById("bibtex-copy");

  function openBibtexModal(bib) {
    state.activeBibtex = bib;
    modalPreEl.textContent = bib;
    modalCopyBtn.innerHTML = `${ICONS.copy}<span>${escapeHtml(ui("copyBibBtn"))}</span>`;
    modalEl.classList.add("open");
  }

  function closeBibtexModal() {
    modalEl.classList.remove("open");
  }

  function renderAll() {
    renderNavbar();
    renderProfile();
    renderBioAndInterests();
    renderNews();
    renderPublications();
    renderEducationAndHonors();
    renderFooter();
  }

  // 事件绑定
  document.getElementById("lang-toggle").addEventListener("click", () => {
    state.lang = state.lang === "en" ? "zh" : "en";
    saveVal("ias_homepage_lang", state.lang);
    renderAll();
  });

  document.getElementById("theme-toggle").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    saveVal("ias_homepage_theme", state.theme);
    renderNavbar();
  });

  document.getElementById("bibtex-close").addEventListener("click", closeBibtexModal);
  modalEl.addEventListener("click", (e) => {
    if (e.target === modalEl) closeBibtexModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalEl.classList.contains("open")) {
      closeBibtexModal();
    }
  });
  modalCopyBtn.addEventListener("click", () => {
    if (state.activeBibtex) {
      copyText(state.activeBibtex, ui("copiedBib"));
    }
  });

  // 导航栏滚动高亮 (Scroll Spy)
  const sections = ["about", "news", "publications", "education"];
  window.addEventListener(
    "scroll",
    () => {
      const scrollPos = window.scrollY + 140;
      let current = "about";
      for (const id of sections) {
        const sec = document.getElementById(id);
        if (sec && sec.offsetTop <= scrollPos) {
          current = id;
        }
      }
      document.querySelectorAll("#nav-links a").forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
      });
    },
    { passive: true }
  );

  renderAll();
})();
