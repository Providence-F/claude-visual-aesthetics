/* ==========================================================================
   《Claude 影像美学研究》 / Visual Aesthetics of Claude
   Bilingual (ZH + EN) Core App Router, Screening Room & Lightbox
   ========================================================================== */

(function () {
  "use strict";

  let zhLoadingPromise = null;
  let cjkFontsLoaded = false;

  function ensureChineseResources() {
    if (!cjkFontsLoaded) {
      cjkFontsLoaded = true;
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;600;700&family=Noto+Serif+SC:wght@400;500;600&display=swap";
      link.media = "print";
      link.onload = function () { this.media = "all"; };
      document.head.appendChild(link);
    }
    if (window.RESEARCH_DATA) return Promise.resolve(window.RESEARCH_DATA);
    if (zhLoadingPromise) return zhLoadingPromise;
    zhLoadingPromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "data/monograph_v2.js?v=4";
      s.onload = () => resolve(window.RESEARCH_DATA);
      s.onerror = reject;
      document.head.appendChild(s);
    });
    return zhLoadingPromise;
  }

  const UI = {
    zh: {
      siteTitle: "Claude 影像美学研究",
      navHome: "总览",
      navIndex: "目录",
      navContacts: "接触印相",
      langToggle: "EN",
      darkLabel: "深色",
      lightLabel: "浅色",
      eyebrow: "实证美学研究 · 五支模型发布片 · 99.55 秒逐帧测绘",
      leadStrong: "五支模型发布片的视觉与声音结构拆解。",
      leadBody: "这五支十几秒到二十几秒的短片不依赖算力奇观，而是建立在一套高度克制的编辑纪律之上：视线被钉在同一个空间锚点，跨世纪人类档案在暗场与暖纸间彼此托住，并在结尾留出足够长的一段安静。",
      unmute: "开启声音",
      mute: "静音",
      pause: "暂停",
      play: "播放",
      secVolsTitle: "八个相互咬合的研究维度",
      secVolsLead: "从空间骨架与色彩光学切入，依次解剖博物馆档案、零特效硬切与无缝闭环，再由有机声景和字体谱系走入人文哲思。所有图表均以网页矢量原生绘制，画面均取自纯净原片。",
      volNum: (n) => `第 ${n} 卷`,
      minRead: (m) => `约 ${m} 分钟`,
      wordCount: (c) => `约 ${c.toLocaleString()} 字`,
      secLedgerTitle: "五支原片物理实测总账",
      secLedgerLead: "所有指标源自本地无压缩原片逐帧视觉核查、CIE Lab 像素采样（剔除 L* ≤ 20 暗背景遮罩）与 500 次蒙特卡洛随机基线对照。",
      th: ["影片", "规格与片长", "镜头数 / 中位镜长", "核心空间锚点", "亮区彩度 C*", "近黑占比", "音画同步率", "结尾留白"],
      secWallTitle: "五支原片接触印相墙",
      secWallLead: "去除原始逐镜表里生硬的黑条压字与尾部空洞，按整行整列重新编排纯净原片帧序列，直观感受每支作品的几何秩序、色彩呼吸与节奏律动。",
      openRawSheet: "查看完整未删减逐镜原表 ↗",
      rawSheetCap: (f) => `${f.name} · 完整未删减逐镜编号总表（${f.spec}）`,
      backHome: "← 返回总览",
      contactsTitle: "五支原片接触印相全集",
      contactsLead: "按整行整列重新编排的纯净原片接触印相墙——剥离生硬的时间戳黑条与尾部黑洞，直观并置五支作品的空间骨架、色度跃迁与视觉韵律。点击任意印相墙可 1:1 放大检视。",
      contactsNavLabel: "接触印相总览",
      volOf: (n) => `第 ${n} 卷 / 共 08 卷`,
      tocHeading: "本卷节次",
      prevVol: (n) => `← 上一卷 · 第 ${n} 卷`,
      nextVol: (n) => `下一卷 · 第 ${n} 卷 →`,
      backDir: "← 返回",
      backName: "总览与实测总账",
      endDir: "全书终卷 →",
      endName: "五支原片接触印相全集",
      footerNote: "全部实测数据源自对五支本地原片的逐帧视觉检查、CIE Lab 像素采样、蒙特卡洛音画同步基线对照与音频能量分析。文中所有数据图均以矢量形式原生绘制，视觉样本均取自无字原片帧与 1:1 原画质微距切片。",
      footerOverview: "总览与实测总账",
      footerContacts: "五片接触印相墙",
      lbZoomIn: "1:1 放大",
      lbZoomOut: "适配屏幕",
      lbClose: "关闭",
    },
    en: {
      siteTitle: "Visual Aesthetics of Claude",
      navHome: "Overview",
      navIndex: "Index",
      navContacts: "Contact Sheets",
      langToggle: "中文",
      darkLabel: "Dark",
      lightLabel: "Light",
      eyebrow: "Empirical Film Study · Five Model Launch Films · 99.55 Seconds Measured Frame by Frame",
      leadStrong: "An eight-volume visual and acoustic anatomy of five launch films.",
      leadBody: "Running ninety-nine seconds end to end, these short motion title cards rely not on computational spectacle, but on strict editorial discipline: locking eye-trace to a single spatial anchor, holding cross-century archives between darkroom and cotton paper, and reserving generous silence at the close.",
      unmute: "Unmute",
      mute: "Mute",
      pause: "Pause",
      play: "Play",
      secVolsTitle: "Eight Interlocking Dimensions",
      secVolsLead: "Beginning with spatial geometry and color optics, moving through museology, zero-VFX hard cuts, and seamless loops, and concluding with organic soundscapes, typography, and brand philosophy. Every chart is drawn in native vector SVG; every frame is sampled cleanly from the master films.",
      volNum: (n) => `Vol. ${n}`,
      minRead: (m) => `${m} min read`,
      wordCount: (c) => `~${c.toLocaleString()} words`,
      secLedgerTitle: "Empirical Measurements Across Five Films",
      secLedgerLead: "All figures come from direct frame-by-frame inspection of uncompressed master files, CIE Lab sampling (excluding dark masks L* ≤ 20), and 500-trial Monte Carlo audiovisual sync baselines.",
      th: ["Film", "Format & Duration", "Shots / Median", "Spatial Anchor", "Lit Chroma C*", "Near-Black", "A/V Cut Sync", "Closing Ma"],
      secWallTitle: "Re-Composed Film Contact Walls",
      secWallLead: "Stripped of harsh black timestamp overlays and empty trailing grid holes, each film's sequence is re-composed into a clean museum contact sheet showing horizon continuity, chromatic rhythm, and pacing at a glance.",
      openRawSheet: "Inspect full raw shot sheet ↗",
      rawSheetCap: (f) => `${f.name} — Complete Uncut Shot Sheet (${f.spec})`,
      backHome: "← Back to Overview",
      contactsTitle: "Complete Film Contact Sheets",
      contactsLead: "Balanced, borderless contact walls extracted cleanly from all five launch films — placing geometry, chromatic modulation, and montage rhythm side by side. Click any wall to inspect at 1:1 resolution.",
      contactsNavLabel: "Contact Sheets",
      volOf: (n) => `Volume ${n} of 08`,
      tocHeading: "On This Volume",
      prevVol: (n) => `← Previous · Vol. ${n}`,
      nextVol: (n) => `Next · Vol. ${n} →`,
      backDir: "← Return",
      backName: "Overview & Empirical Ledger",
      endDir: "Exhibition →",
      endName: "Complete Film Contact Sheets",
      footerNote: "All empirical measurements derive from frame-by-frame inspection of local uncompressed master files, CIE Lab pixel sampling, Monte Carlo audiovisual sync baselines, and harmonic-percussive audio analysis. All charts are rendered natively in vector SVG paired with text-free master frames and 1:1 native-pixel macro crops.",
      footerOverview: "Overview & Ledger",
      footerContacts: "Film Contact Sheets",
      lbZoomIn: "Zoom 1:1",
      lbZoomOut: "Fit screen",
      lbClose: "Close",
    },
  };

  const stage = document.getElementById("stage");
  const progressBar = document.getElementById("progressBar");
  const indexDrawer = document.getElementById("indexDrawer");
  const indexToggleBtn = document.getElementById("indexToggleBtn");
  const indexDrawerList = document.getElementById("indexDrawerList");
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const langToggleBtn = document.getElementById("langToggleBtn");
  const footerVolLinks = document.getElementById("footerVolLinks");

  let tocObserver = null;
  let videoObserver = null;
  let currentLang = "en";
  let currentRoute = "home";

  function getData() {
    if (currentLang === "zh" && window.RESEARCH_DATA) return window.RESEARCH_DATA;
    return window.RESEARCH_DATA_EN || window.RESEARCH_DATA;
  }

  function observeVideos(root) {
    if (videoObserver) videoObserver.disconnect();
    const vids = Array.from(root.querySelectorAll("video[autoplay]"));
    if (!vids.length || !("IntersectionObserver" in window)) return;
    videoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const v = e.target;
          if (e.isIntersecting) {
            if (v.dataset.userPaused !== "1") v.play().catch(() => {});
          } else {
            if (!v.paused) v.pause();
          }
        });
      },
      { threshold: 0.08 }
    );
    vids.forEach((v) => videoObserver.observe(v));
  }

  function optimizeImages(root) {
    root.querySelectorAll("img").forEach((img) => {
      if (!img.hasAttribute("decoding")) img.setAttribute("decoding", "async");
    });
  }

  function makeHash(routeName, lang = currentLang) {
    return lang === "zh" ? `#zh/${routeName}` : `#${routeName}`;
  }

  /* --- Theme Toggle --- */
  function syncThemeLabel() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const t = UI[currentLang];
    themeToggleBtn.textContent = isDark ? t.lightLabel : t.darkLabel;
  }
  function applyTheme(mode) {
    document.documentElement.setAttribute("data-theme", mode);
    localStorage.setItem("claude_research_theme", mode);
    syncThemeLabel();
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", mode === "dark" ? "#141413" : "#FAF9F5");
  }
  applyTheme(localStorage.getItem("claude_research_theme") === "dark" ? "dark" : "light");

  themeToggleBtn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  /* --- Language Chrome Sync --- */
  function syncChrome(activeRoute) {
    const t = UI[currentLang];
    const D = getData();
    document.documentElement.setAttribute("lang", currentLang === "en" ? "en" : "zh-CN");
    document.getElementById("mastheadTitle").textContent = t.siteTitle;
    document.getElementById("mastheadTitle").href = makeHash("home");
    document.getElementById("navHome").textContent = t.navHome;
    document.getElementById("navHome").href = makeHash("home");
    indexToggleBtn.textContent = t.navIndex;
    document.getElementById("navContacts").textContent = t.navContacts;
    document.getElementById("navContacts").href = makeHash("contacts");
    langToggleBtn.textContent = t.langToggle;
    syncThemeLabel();

    document.getElementById("footerTitle").textContent = t.siteTitle;
    document.getElementById("footerNote").textContent = t.footerNote;
    document.getElementById("lbCloseBtn").textContent = t.lbClose;

    footerVolLinks.innerHTML =
      `<a href="${makeHash("home")}">${t.footerOverview}</a><a href="${makeHash("contacts")}">${t.footerContacts}</a>` +
      D.volumes.map((v) => `<a href="${makeHash(v.slug)}">${v.num} · ${v.title}</a>`).join("");

    indexDrawerList.innerHTML = D.volumes
      .map(
        (v) => `
        <a href="${makeHash(v.slug)}" class="drawer-vol ${activeRoute === v.slug ? "active" : ""}">
          <div class="drawer-vol-num">${t.volNum(v.num)} · ${t.minRead(v.read_min)}</div>
          <div class="drawer-vol-title">${v.title}</div>
        </a>`
      )
      .join("");
  }

  langToggleBtn.addEventListener("click", () => {
    const nextLang = currentLang === "en" ? "zh" : "en";
    window.location.hash = makeHash(currentRoute, nextLang);
  });

  function closeDrawer() {
    indexDrawer.hidden = true;
    indexToggleBtn.setAttribute("aria-expanded", "false");
  }
  indexToggleBtn.addEventListener("click", () => {
    const open = indexDrawer.hidden;
    indexDrawer.hidden = !open;
    indexToggleBtn.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("click", (e) => {
    if (!indexDrawer.hidden && !indexDrawer.contains(e.target) && !indexToggleBtn.contains(e.target)) closeDrawer();
  });

  /* --- Progress Hairline --- */
  function updateProgress() {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    progressBar.style.width = (max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0).toFixed(1) + "%";
  }
  window.addEventListener("scroll", updateProgress, { passive: true });

  /* --- Lightbox --- */
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbCaption = document.getElementById("lbCaption");
  const lbStage = document.getElementById("lbStage");
  const lbZoomBtn = document.getElementById("lbZoomBtn");

  function openLightbox(src, caption) {
    const t = UI[currentLang];
    lbImg.src = src;
    lbImg.alt = caption || "";
    lbCaption.textContent = caption || "";
    lbStage.classList.remove("zoomed");
    lbZoomBtn.textContent = t.lbZoomIn;
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    lb.hidden = true;
    document.body.style.overflow = "";
  }
  function toggleZoom() {
    const t = UI[currentLang];
    const z = lbStage.classList.toggle("zoomed");
    lbZoomBtn.textContent = z ? t.lbZoomOut : t.lbZoomIn;
  }
  lbZoomBtn.addEventListener("click", toggleZoom);
  lbImg.addEventListener("click", toggleZoom);
  document.getElementById("lbCloseBtn").addEventListener("click", closeLightbox);
  lb.addEventListener("click", (e) => {
    if (e.target === lb || e.target === lbStage) closeLightbox();
  });

  function bindZoomables(root) {
    root.querySelectorAll("[data-zoom]").forEach((el) => {
      el.addEventListener("click", () => openLightbox(el.dataset.zoom, el.dataset.caption || el.alt || ""));
    });
  }

  /* --- Render Home --- */
  function renderHome() {
    const D = getData();
    const t = UI[currentLang];
    const f0 = D.films[0];

    stage.innerHTML = `
      <section class="container-spread cover-hero">
        <div class="cover-eyebrow">${t.eyebrow}</div>
        <h1 class="cover-h1">${t.siteTitle}</h1>
        <p class="cover-statement">
          <strong>${t.leadStrong}</strong> ${t.leadBody}
        </p>

        <div class="hero-screening-stage">
          <div class="hero-video-wrap">
            <video id="heroVideo" src="media/videos/${f0.key}.mp4" poster="media/posters/${f0.key}.webp" autoplay loop muted playsinline preload="metadata"></video>
          </div>
          <div class="hero-screening-bar">
            <div class="film-tabs" id="heroFilmTabs">
              ${D.films.map((f, i) => `<button type="button" class="film-tab ${i === 0 ? "active" : ""}" data-film="${f.key}">${f.name}</button>`).join("")}
            </div>
            <div class="screening-controls">
              <span id="heroFilmSpec">${f0.spec} · ${f0.shots}</span>
              <button type="button" class="text-btn" id="heroMuteBtn">${t.unmute}</button>
              <button type="button" class="text-btn" id="heroPlayBtn">${t.pause}</button>
            </div>
          </div>
        </div>
      </section>

      <section class="container-spread home-section">
        <div class="section-head">
          <h2 class="section-h2">${t.secVolsTitle}</h2>
          <p class="section-lead">${t.secVolsLead}</p>
        </div>
        <div class="volumes-editorial-grid">
          ${D.volumes
            .map(
              (v) => `
              <a href="${makeHash(v.slug)}" class="vol-entry">
                <div class="vol-entry-top">
                  <span>${t.volNum(v.num)}</span>
                  <span>${t.minRead(v.read_min)}</span>
                </div>
                <div class="vol-entry-media">
                  <img src="${v.hero_img}" alt="${v.title}" loading="lazy" />
                </div>
                <h3 class="vol-entry-title">${v.title}</h3>
                <p class="vol-entry-summary">${v.summary}</p>
              </a>`
            )
            .join("")}
        </div>
      </section>

      <section class="container-spread home-section">
        <div class="section-head">
          <h2 class="section-h2">${t.secLedgerTitle}</h2>
          <p class="section-lead">${t.secLedgerLead}</p>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>${t.th.map((h) => `<th>${h}</th>`).join("")}</tr>
            </thead>
            <tbody>
              ${D.films
                .map(
                  (f) => `
                  <tr>
                    <td>${f.name}</td>
                    <td><code>${f.spec}</code></td>
                    <td>${f.shots} · ${f.med_shot}</td>
                    <td>${f.anchor}</td>
                    <td>${f.chroma}</td>
                    <td>${f.near_black}</td>
                    <td>${f.sync}</td>
                    <td>${f.silence_pct}%</td>
                  </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </section>

      <section class="darkroom-band" id="contactsBand">
        <div class="container-spread">
          <div class="section-head" style="margin-bottom: 1.75rem;">
            <h2 class="section-h2">${t.secWallTitle}</h2>
            <p class="section-lead">${t.secWallLead}</p>
          </div>
          <div class="film-tabs" id="wallTabs">
            ${D.films.map((f, i) => `<button type="button" class="film-tab ${i === 0 ? "active" : ""}" data-wall="${f.key}">${f.name}</button>`).join("")}
          </div>
          <div class="contact-wall-stage">
            <img id="wallImg" class="contact-wall-img" src="media/strips/${f0.key}_wall.webp" alt="${f0.wall_caption}" data-zoom="media/strips/${f0.key}_wall.webp" data-caption="${f0.wall_caption}" />
            <div class="contact-wall-bar">
              <span id="wallCaption">${f0.wall_caption}</span>
              <button type="button" class="text-btn" id="openRawSheetBtn">${t.openRawSheet}</button>
            </div>
          </div>
        </div>
      </section>
    `;

    const heroVideo = document.getElementById("heroVideo");
    const heroSpec = document.getElementById("heroFilmSpec");
    const heroMuteBtn = document.getElementById("heroMuteBtn");
    const heroPlayBtn = document.getElementById("heroPlayBtn");

    document.querySelectorAll("#heroFilmTabs .film-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        const f = D.films.find((x) => x.key === btn.dataset.film);
        if (!f) return;
        document.querySelectorAll("#heroFilmTabs .film-tab").forEach((b) => b.classList.toggle("active", b === btn));
        const wasMuted = heroVideo.muted;
        heroVideo.src = `media/videos/${f.key}.mp4`;
        heroVideo.poster = `media/posters/${f.key}.webp`;
        heroVideo.muted = wasMuted;
        heroVideo.play().catch(() => {});
        heroSpec.textContent = `${f.spec} · ${f.shots}`;
        heroPlayBtn.textContent = t.pause;
      });
    });

    heroMuteBtn.addEventListener("click", () => {
      heroVideo.muted = !heroVideo.muted;
      heroMuteBtn.textContent = heroVideo.muted ? t.unmute : t.mute;
      if (!heroVideo.muted) heroVideo.play().catch(() => {});
    });
    heroPlayBtn.addEventListener("click", () => {
      if (heroVideo.paused) {
        heroVideo.dataset.userPaused = "0";
        heroVideo.play().catch(() => {});
        heroPlayBtn.textContent = t.pause;
      } else {
        heroVideo.dataset.userPaused = "1";
        heroVideo.pause();
        heroPlayBtn.textContent = t.play;
      }
    });

    const wallImg = document.getElementById("wallImg");
    const wallCap = document.getElementById("wallCaption");
    const openRawBtn = document.getElementById("openRawSheetBtn");
    let currentWallFilm = f0;

    document.querySelectorAll("#wallTabs .film-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        const f = D.films.find((x) => x.key === btn.dataset.wall);
        if (!f) return;
        currentWallFilm = f;
        document.querySelectorAll("#wallTabs .film-tab").forEach((b) => b.classList.toggle("active", b === btn));
        wallImg.src = `media/strips/${f.key}_wall.webp`;
        wallImg.alt = f.wall_caption;
        wallImg.dataset.zoom = `media/strips/${f.key}_wall.webp`;
        wallImg.dataset.caption = f.wall_caption;
        wallCap.textContent = f.wall_caption;
      });
    });

    openRawBtn.addEventListener("click", () => {
      openLightbox(currentWallFilm.raw_sheet, t.rawSheetCap(currentWallFilm));
    });

    bindZoomables(stage);
    optimizeImages(stage);
    observeVideos(stage);
  }

  /* --- Render Contacts Page --- */
  function renderContactsPage() {
    const D = getData();
    const t = UI[currentLang];
    stage.innerHTML = `
      <section class="container-spread cover-hero" style="padding-bottom: 2rem;">
        <div class="cover-eyebrow"><a href="${makeHash("home")}">${t.backHome}</a> · ${t.contactsNavLabel}</div>
        <h1 class="cover-h1">${t.contactsTitle}</h1>
        <p class="cover-statement">${t.contactsLead}</p>
      </section>
      <section class="container-spread" style="padding-bottom: 5rem;">
        ${D.films
          .map(
            (f) => `
            <div class="exhibit-mount" style="max-width: 100%; margin: 0 0 3.5rem;">
              <div class="exhibit-header">
                <div>
                  <h2 class="exhibit-title" style="font-size: 1.25rem;">${f.name}</h2>
                  <p class="exhibit-sub">${f.spec} · ${f.shots} · ${f.med_shot} · ${f.anchor}</p>
                </div>
                <button type="button" class="text-btn raw-sheet-btn" data-src="${f.raw_sheet}" data-cap="${t.rawSheetCap(f)}">${t.openRawSheet}</button>
              </div>
              <img src="media/strips/${f.key}_wall.webp" alt="${f.wall_caption}" class="contact-wall-img" data-zoom="media/strips/${f.key}_wall.webp" data-caption="${f.wall_caption}" />
            </div>`
          )
          .join("")}
      </section>
    `;
    stage.querySelectorAll(".raw-sheet-btn").forEach((b) => {
      b.addEventListener("click", () => openLightbox(b.dataset.src, b.dataset.cap));
    });
    bindZoomables(stage);
    optimizeImages(stage);
    observeVideos(stage);
  }

  /* --- Render Volume Spread --- */
  function renderVolume(slug) {
    const D = getData();
    const t = UI[currentLang];
    const idx = D.volumes.findIndex((v) => v.slug === slug);
    if (idx < 0) {
      renderHome();
      return;
    }
    const v = D.volumes[idx];
    const prev = idx > 0 ? D.volumes[idx - 1] : null;
    const next = idx < D.volumes.length - 1 ? D.volumes[idx + 1] : null;

    stage.innerHTML = `
      <header class="vol-masthead">
        <div class="vol-kicker-row">
          <a href="${makeHash("home")}">${t.backHome}</a>
          <span>${t.volOf(v.num)}</span>
          <span>${t.wordCount(v.char_count)} · ${t.minRead(v.read_min)}</span>
        </div>
        <h1 class="vol-h1">${v.title}</h1>
        <p class="vol-dek">${v.summary}</p>
        <div class="vol-opener-bleed">
          <img src="${v.hero_img}" alt="${v.title}" data-zoom="${v.hero_img}" data-caption="${t.volNum(v.num)} · ${v.title}" />
        </div>
      </header>

      <div class="reading-grid">
        <aside class="reading-toc" aria-label="${t.tocHeading}">
          <div class="toc-heading">${t.tocHeading}</div>
          <ul class="toc-list">
            ${v.toc.map((x) => `<li><a href="#${x.id}" class="toc-link lvl-${x.level}" data-target="${x.id}">${x.text}</a></li>`).join("")}
          </ul>
        </aside>

        <div class="reading-main">
          <article class="article-body" id="articleBody">
            ${v.html}
            <div class="end-mark" aria-hidden="true"></div>
          </article>

          <nav class="chapter-pager">
            ${
              prev
                ? `<a href="${makeHash(prev.slug)}" class="pager-link prev"><div class="pager-dir">${t.prevVol(prev.num)}</div><div class="pager-name">${prev.title}</div></a>`
                : `<a href="${makeHash("home")}" class="pager-link prev"><div class="pager-dir">${t.backDir}</div><div class="pager-name">${t.backName}</div></a>`
            }
            ${
              next
                ? `<a href="${makeHash(next.slug)}" class="pager-link next"><div class="pager-dir">${t.nextVol(next.num)}</div><div class="pager-name">${next.title}</div></a>`
                : `<a href="${makeHash("contacts")}" class="pager-link next"><div class="pager-dir">${t.endDir}</div><div class="pager-name">${t.endName}</div></a>`
            }
          </nav>
        </div>
      </div>
    `;

    // Rewrite internal volume links to stay in active language
    stage.querySelectorAll("a.inline-ref").forEach((a) => {
      const href = a.getAttribute("href");
      if (href && href.startsWith("#")) {
        const cleanSlug = href.replace(/^#(en|zh)\//, "").replace(/^#/, "");
        a.setAttribute("href", makeHash(cleanSlug, currentLang));
      }
    });

    if (window.mountResearchExhibits) {
      window.mountResearchExhibits(stage, D, currentLang);
    }
    bindZoomables(stage);
    optimizeImages(stage);
    observeVideos(stage);
    setupTocScrollSpy();
  }

  function setupTocScrollSpy() {
    if (tocObserver) tocObserver.disconnect();
    const links = Array.from(document.querySelectorAll(".toc-link"));
    if (!links.length) return;
    links.forEach((lnk) => {
      lnk.addEventListener("click", (e) => {
        e.preventDefault();
        const target = document.getElementById(lnk.dataset.target);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    const heads = links.map((l) => document.getElementById(l.dataset.target)).filter(Boolean);
    tocObserver = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting);
        if (vis.length) {
          const id = vis[0].target.id;
          links.forEach((l) => l.classList.toggle("active", l.dataset.target === id));
        }
      },
      { rootMargin: "-90px 0px -65% 0px", threshold: 0.1 }
    );
    heads.forEach((h) => tocObserver.observe(h));
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!lb.hidden) closeLightbox();
      closeDrawer();
    } else if ((e.key === "d" || e.key === "D") && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
      themeToggleBtn.click();
    }
  });

  async function route() {
    closeDrawer();
    let raw = (window.location.hash || "").slice(1);
    if (raw.startsWith("zh/")) {
      currentLang = "zh";
      raw = raw.slice(3) || "home";
    } else if (raw === "zh") {
      currentLang = "zh";
      raw = "home";
    } else if (raw.startsWith("en/")) {
      currentLang = "en";
      raw = raw.slice(3) || "home";
    } else if (raw === "en" || raw === "") {
      currentLang = "en";
      raw = "home";
    } else {
      currentLang = "en";
    }
    currentRoute = raw;

    if (currentLang === "zh" && !window.RESEARCH_DATA) {
      await ensureChineseResources();
    } else if (currentLang === "zh") {
      ensureChineseResources();
    }

    syncChrome(currentRoute);
    const D = getData();
    const t = UI[currentLang];

    document.querySelectorAll(".masthead-nav .nav-link[data-nav]").forEach((el) => {
      const n = el.dataset.nav;
      el.classList.toggle("active", (n === "home" && currentRoute === "home") || (n === "contacts" && currentRoute === "contacts"));
    });

    if (currentRoute === "contacts") {
      document.title = `${t.contactsTitle} · ${t.siteTitle}`;
      renderContactsPage();
    } else if (currentRoute.startsWith("vol-")) {
      const found = D.volumes.find((v) => v.slug === currentRoute);
      document.title = found ? `${found.title} · ${t.siteTitle}` : t.siteTitle;
      renderVolume(currentRoute);
    } else {
      document.title = t.siteTitle;
      renderHome();
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    updateProgress();
  }

  window.addEventListener("hashchange", route);
  route();
})();
