/*!
 * Derrick Spruill, MBA — Official Personal Brand Logo Interactive Widget v1.1
 * Features: Semantic <a href="https://www.derrickspruill.com"> Link-Back + ImageObject Microdata,
 * Hover Quick-Info Popover, Full Quick View Modal, 5-Variant Switcher, Surface Tester,
 * Zoom & Scale Presets, 1-Click Downloads, Personal vCard, Brand Palette & SEO Embeds,
 * Embedded Metadata Inspector, Web Share API, Print Brand Sheet, Keyboard Shortcuts,
 * and Right-Click Brand Menu.
 */
(function () {
  "use strict";

  var DEFAULT_BASE = "/assets/brand/";
  var BRAND = {
    name: "Derrick Spruill, MBA",
    shortName: "Derrick Spruill",
    tagline: "Author of 30+ Books • Keynote & School Speaker • Founder & CEO",
    location: "Herndon, Virginia, USA",
    email: "Derrick@DerrickSpruill.com",
    phone: "+1-571-446-0322",
    website: "https://www.derrickspruill.com",
    brandPage: "https://www.derrickspruill.com/brand",
    altText:
      "Official personal emblem logo of Derrick Spruill, MBA — gold serrated seal framing a smiling portrait in a slate grey suit and navy tie with DERRICK SPRUILL banner.",
    bio:
      "Derrick Spruill, MBA (Herndon, Virginia) is an executive leader with 36+ years of operational and HR experience, Walden University MBA, author of 30+ published books, keynote & school speaker, Commissioned Virginia Notary Public, and founder of Magnificent Workz Business Solutions Inc., Mobile Notary by Derrick Spruill, Know Notary, One Ledger, Notary Knowledge, LearnWorkz, and Little Notary Derrick.",
    disambiguation:
      "Distinct individual — Herndon, Virginia author, MBA, keynote speaker, software architect, notary educator, and founder; not affiliated with and not to be confused with Derrick Spruill, the Los Angeles film and television hairstylist.",
    copyright: "Copyright 2026 Derrick Spruill. All rights reserved.",
    colors: [
      { label: "Executive Navy", hex: "#0F172A" },
      { label: "Seal Gold", hex: "#EAB308" },
      { label: "Crimson Accent", hex: "#8B1E2D" },
      { label: "Warm Ivory", hex: "#FAF9F5" },
      { label: "Slate Grey", hex: "#94A3B8" },
    ],
    metadata: [
      ["EXIF Artist / Creator", "Derrick Spruill, MBA"],
      ["EXIF Title / Headline", "Derrick Spruill, MBA — Official Personal Emblem Logo"],
      ["Location (IPTC Core)", "Herndon, Northern Virginia, USA (20171)"],
      ["PersonInImage (IPTC Ext)", "Derrick Spruill; Derrick Spruill, MBA; Derrick Montes Spruill"],
      ["PLUS Licensor", "Derrick Spruill — https://www.derrickspruill.com (Derrick@DerrickSpruill.com)"],
      ["Copyright / Rights", "Copyright 2026 Derrick Spruill. All rights reserved. (Marked=True)"],
      ["Disambiguation", "Herndon, VA author, MBA, speaker & founder — NOT LA film/TV hairstylist"],
      ["Direct Contact", "Derrick@DerrickSpruill.com • +1-571-446-0322"],
      ["Primary Schema Nodes", "Person, Brand, WebSite, ProfilePage, 4× ImageObject + 13 sameAs links"],
    ],
  };

  function getAssets(basePath) {
    var b = (basePath || DEFAULT_BASE).replace(/\/?$/, "/");
    return {
      officialPng: b + "derrick-spruill-official-logo-1080x1080.png",
      officialWebp: b + "derrick-spruill-official-logo-1080x1080.webp",
      officialJpg: b + "derrick-spruill-official-logo-1080x1080.jpg",
      nobgPng: b + "derrick-spruill-official-logo-nobg.png",
      nobgWebp: b + "derrick-spruill-official-logo-nobg.webp",
      svg: b + "derrick-spruill-official-logo.svg",
      avatarPng: b + "derrick-spruill-profile-avatar-1080x1080.png",
      badgePng: b + "derrick-spruill-logo-badge-512x512.png",
      watermarkPng: b + "derrick-spruill-watermark-800x800.png",
      faviconPng: b + "derrick-spruill-favicon-150x150.png",
      ogJpg: b + "derrick-spruill-og-card-1200x630.jpg",
      vcard: b + "Derrick-Spruill-Personal.vcf",
    };
  }

  function buildJsonLdSnippet() {
    return JSON.stringify(
      {
        "@context": "https://schema.org",
        "@type": "Person",
        name: BRAND.name,
        alternateName: ["Derrick Spruill", "Derrick Montes Spruill", "Derrick M. Spruill"],
        url: BRAND.website,
        email: "mailto:" + BRAND.email,
        telephone: BRAND.phone,
        disambiguatingDescription: BRAND.disambiguation,
        image: BRAND.website + "/assets/brand/derrick-spruill-official-logo-1080x1080.png",
        logo: BRAND.website + "/assets/brand/derrick-spruill-official-logo-1080x1080.png",
        sameAs: [
          "https://www.derrickspruill.com",
          "https://www.amazon.com/stores/Derrick-Spruill/author/B0C3G853FM",
          "https://www.linkedin.com/in/mobile-notary-derrick-spruill-/",
          "https://www.magnificentworkz.com/leadership-derrick-spruill",
        ],
      },
      null,
      2
    );
  }

  function buildHtmlEmbedSnippet() {
    return (
      '<a href="' + BRAND.website + '" target="_blank" rel="author noopener" itemprop="url" aria-label="Derrick Spruill, MBA — Official Personal Hub">\n' +
      '  <img src="' + BRAND.website + '/assets/brand/derrick-spruill-official-logo-nobg.png"\n' +
      '       alt="' + BRAND.altText + '"\n' +
      '       title="' + BRAND.name + ' — ' + BRAND.tagline + '"\n' +
      '       width="56" height="56" decoding="async" />\n' +
      "</a>"
    );
  }

  var toastEl = null;
  var toastTimer = null;
  function showToast(msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "ds-logo-toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("is-open");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-open");
    }, 2200);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () { showToast("Copied " + label); },
        function () { fallbackCopy(text, label); }
      );
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast("Copied " + label);
    } catch (e) {
      showToast("Copy unavailable");
    }
    document.body.removeChild(ta);
  }

  function triggerDownload(url, filename) {
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast("Downloading " + filename);
  }

  function shareBrand(url) {
    if (navigator.share) {
      navigator
        .share({
          title: BRAND.name + " — Official Personal Hub",
          text: BRAND.tagline + " (" + BRAND.location + ")",
          url: url || BRAND.website,
        })
        .catch(function () {});
    } else {
      copyText(url || BRAND.website, "website link");
    }
  }

  var modalOverlay = null;
  var ctxMenu = null;
  var activeAssets = null;
  var activeHref = BRAND.website;
  var lastFocused = null;
  var currentZoom = 100;

  function ensureModal() {
    if (modalOverlay) return modalOverlay;
    modalOverlay = document.createElement("div");
    modalOverlay.className = "ds-logo-modal-overlay";
    modalOverlay.setAttribute("role", "dialog");
    modalOverlay.setAttribute("aria-modal", "true");
    modalOverlay.setAttribute("aria-label", BRAND.name + " Official Logo Quick View");

    modalOverlay.innerHTML =
      '<div class="ds-logo-modal">' +
      '  <div class="ds-logo-modal-head">' +
      '    <div>' +
      '      <h2 class="ds-logo-modal-title">' + BRAND.name + ' <span class="ds-logo-verified" title="Verified Personal Emblem">✓</span></h2>' +
      '      <p class="ds-logo-modal-sub">' + BRAND.tagline + " • " + BRAND.location + "</p>" +
      "    </div>" +
      '    <button type="button" class="ds-logo-modal-close" aria-label="Close Quick View">×</button>' +
      "  </div>" +
      '  <div class="ds-logo-modal-body">' +
      '    <div class="ds-logo-stage-card">' +
      '      <div class="ds-logo-variants" role="tablist" aria-label="Logo variants"></div>' +
      '      <div class="ds-logo-stage bg-ivory"><img id="ds-qv-img" alt="' + BRAND.altText + '" /></div>' +
      '      <div class="ds-logo-toolbar">' +
      '        <div class="ds-logo-swatches" aria-label="Preview backdrop">' +
      '          <span>Surface:</span>' +
      '          <button type="button" class="ds-logo-bg-dot is-active" data-bg="bg-ivory" style="background:#FAF9F5" title="Warm Ivory (#FAF9F5)" aria-label="Warm Ivory"></button>' +
      '          <button type="button" class="ds-logo-bg-dot" data-bg="bg-white" style="background:#FFFFFF" title="Pure White (#FFFFFF)" aria-label="Pure White"></button>' +
      '          <button type="button" class="ds-logo-bg-dot" data-bg="bg-navy" style="background:#0F172A" title="Executive Navy (#0F172A)" aria-label="Executive Navy"></button>' +
      '          <button type="button" class="ds-logo-bg-dot" data-bg="bg-slate" style="background:#1E293B" title="Slate Dark (#1E293B)" aria-label="Slate Dark"></button>' +
      '          <button type="button" class="ds-logo-bg-dot bg-checker" data-bg="bg-checker" title="Transparency Checkerboard" aria-label="Checkerboard"></button>' +
      "        </div>" +
      '        <div style="display:flex;gap:6px">' +
      '          <a class="ds-logo-btn ds-logo-btn-primary" id="ds-qv-visit" href="' + BRAND.website + '" target="_blank" rel="author noopener">Visit Site ↗</a>' +
      '          <button type="button" class="ds-logo-btn" id="ds-qv-share">Share</button>' +
      '          <button type="button" class="ds-logo-btn" id="ds-qv-print">Print</button>' +
      "        </div>" +
      "      </div>" +
      '      <div class="ds-logo-zoom-row">' +
      '        <label for="ds-qv-zoom"><strong>Zoom:</strong> <span id="ds-qv-zoom-val">100%</span></label>' +
      '        <input id="ds-qv-zoom" type="range" min="50" max="250" value="100" />' +
      '        <button type="button" class="ds-logo-pill" data-px="32">32px</button>' +
      '        <button type="button" class="ds-logo-pill" data-px="48">48px</button>' +
      '        <button type="button" class="ds-logo-pill" data-px="120">120px</button>' +
      '        <button type="button" class="ds-logo-pill" data-px="full">Full</button>' +
      "      </div>" +
      "    </div>" +
      '    <div class="ds-logo-panel">' +
      '      <div class="ds-logo-tabs" role="tablist">' +
      '        <button type="button" class="ds-logo-tab is-active" data-tab="downloads">Downloads</button>' +
      '        <button type="button" class="ds-logo-tab" data-tab="embed">Copy &amp; Colors</button>' +
      '        <button type="button" class="ds-logo-tab" data-tab="meta">Search Metadata</button>' +
      "      </div>" +
      '      <div class="ds-logo-tabpane is-active" data-pane="downloads">' +
      '        <div class="ds-logo-dl-grid" id="ds-qv-downloads"></div>' +
      '        <p style="margin:4px 0 0;font-size:11.5px;color:#64748b">Shortcuts: <strong>1–5</strong> switch variant • <strong>+/-</strong> zoom • <strong>Esc</strong> close.</p>' +
      "      </div>" +
      '      <div class="ds-logo-tabpane" data-pane="embed">' +
      '        <div class="ds-logo-palette-grid" id="ds-qv-palette"></div>' +
      '        <div style="display:flex;flex-wrap:wrap;gap:6px">' +
      '          <button type="button" class="ds-logo-btn ds-logo-btn-primary" id="ds-qv-copy-bio">Copy Bio</button>' +
      '          <button type="button" class="ds-logo-btn" id="ds-qv-copy-html">Copy HTML &lt;a&gt;&lt;img&gt;</button>' +
      '          <button type="button" class="ds-logo-btn" id="ds-qv-copy-json">Copy JSON-LD</button>' +
      "        </div>" +
      '        <textarea id="ds-qv-code" class="ds-logo-code" readonly aria-label="Embed snippet preview"></textarea>' +
      "      </div>" +
      '      <div class="ds-logo-tabpane" data-pane="meta">' +
      '        <div class="ds-logo-meta-list" id="ds-qv-meta"></div>' +
      "      </div>" +
      "    </div>" +
      "  </div>" +
      "</div>";

    document.body.appendChild(modalOverlay);

    modalOverlay.querySelector(".ds-logo-modal-close").addEventListener("click", closeQuickView);
    modalOverlay.addEventListener("click", function (e) {
      if (e.target === modalOverlay) closeQuickView();
    });

    var stage = modalOverlay.querySelector(".ds-logo-stage");
    modalOverlay.querySelectorAll(".ds-logo-bg-dot").forEach(function (dot) {
      dot.addEventListener("click", function () {
        modalOverlay.querySelectorAll(".ds-logo-bg-dot").forEach(function (d) { d.classList.remove("is-active"); });
        dot.classList.add("is-active");
        stage.className = "ds-logo-stage " + dot.getAttribute("data-bg");
      });
    });

    modalOverlay.querySelectorAll(".ds-logo-tab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        var id = tab.getAttribute("data-tab");
        modalOverlay.querySelectorAll(".ds-logo-tab").forEach(function (t) { t.classList.toggle("is-active", t === tab); });
        modalOverlay.querySelectorAll(".ds-logo-tabpane").forEach(function (p) { p.classList.toggle("is-active", p.getAttribute("data-pane") === id); });
      });
    });

    var zoomRange = modalOverlay.querySelector("#ds-qv-zoom");
    var zoomVal = modalOverlay.querySelector("#ds-qv-zoom-val");
    var img = modalOverlay.querySelector("#ds-qv-img");

    function applyZoom(pct, px) {
      currentZoom = Math.max(50, Math.min(250, pct));
      zoomRange.value = String(currentZoom);
      if (px && px !== "full") {
        img.style.width = px + "px";
        img.style.height = px + "px";
        img.style.transform = "scale(1)";
        zoomVal.textContent = px + "px";
      } else {
        img.style.width = "";
        img.style.height = "";
        img.style.transform = "scale(" + currentZoom / 100 + ")";
        zoomVal.textContent = currentZoom + "%";
      }
    }

    zoomRange.addEventListener("input", function () { applyZoom(Number(zoomRange.value), null); });
    modalOverlay.querySelectorAll(".ds-logo-zoom-row .ds-logo-pill").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var p = btn.getAttribute("data-px");
        if (p === "full") applyZoom(100, null);
        else applyZoom(100, Number(p));
      });
    });
    modalOverlay._applyZoom = applyZoom;

    modalOverlay.querySelector("#ds-qv-share").addEventListener("click", function () { shareBrand(activeHref); });
    modalOverlay.querySelector("#ds-qv-print").addEventListener("click", function () { window.print(); });

    var palette = modalOverlay.querySelector("#ds-qv-palette");
    BRAND.colors.forEach(function (c) {
      var chip = document.createElement("button");
      chip.type = "button";
      chip.className = "ds-logo-color-chip";
      chip.title = "Copy " + c.label + " (" + c.hex + ")";
      chip.innerHTML = '<span class="swatch" style="background:' + c.hex + '"></span><span>' + c.hex + "</span>";
      chip.addEventListener("click", function () { copyText(c.hex, c.label + " " + c.hex); });
      palette.appendChild(chip);
    });

    var metaList = modalOverlay.querySelector("#ds-qv-meta");
    BRAND.metadata.forEach(function (pair) {
      var row = document.createElement("div");
      row.className = "ds-logo-meta-row";
      row.innerHTML = '<div class="ds-logo-meta-k">' + pair[0] + '</div><div class="ds-logo-meta-v">' + pair[1] + "</div>";
      metaList.appendChild(row);
    });

    document.addEventListener("keydown", function (e) {
      if (!modalOverlay || !modalOverlay.classList.contains("is-open")) return;
      if (e.key === "Escape") { e.preventDefault(); closeQuickView(); }
      else if (e.key >= "1" && e.key <= "5") {
        var btns = modalOverlay.querySelectorAll(".ds-logo-variants .ds-logo-pill");
        var idx = Number(e.key) - 1;
        if (btns[idx]) btns[idx].click();
      } else if (e.key === "+" || e.key === "=") { applyZoom(currentZoom + 15, null); }
      else if (e.key === "-") { applyZoom(currentZoom - 15, null); }
    });

    return modalOverlay;
  }

  function openQuickView(assets, initialVariantIdx, href) {
    activeAssets = assets || getAssets(DEFAULT_BASE);
    activeHref = href || BRAND.website;
    lastFocused = document.activeElement;
    var ov = ensureModal();
    var visitLink = ov.querySelector("#ds-qv-visit");
    if (visitLink) visitLink.setAttribute("href", activeHref);

    var variants = [
      { label: "1. Official Crest", src: activeAssets.officialPng, bg: "bg-ivory" },
      { label: "2. Transparent", src: activeAssets.nobgPng, bg: "bg-navy" },
      { label: "3. Circle Avatar", src: activeAssets.avatarPng, bg: "bg-white" },
      { label: "4. Badge 512", src: activeAssets.badgePng, bg: "bg-checker" },
      { label: "5. OG Card", src: activeAssets.ogJpg, bg: "bg-white" },
    ];

    var varBox = ov.querySelector(".ds-logo-variants");
    var img = ov.querySelector("#ds-qv-img");
    var stage = ov.querySelector(".ds-logo-stage");
    varBox.innerHTML = "";
    variants.forEach(function (v, idx) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "ds-logo-pill" + (idx === (initialVariantIdx || 0) ? " is-active" : "");
      b.textContent = v.label;
      b.addEventListener("click", function () {
        varBox.querySelectorAll(".ds-logo-pill").forEach(function (x) { x.classList.remove("is-active"); });
        b.classList.add("is-active");
        img.src = v.src;
        ov._applyZoom(100, null);
        ov.querySelectorAll(".ds-logo-bg-dot").forEach(function (d) { d.classList.toggle("is-active", d.getAttribute("data-bg") === v.bg); });
        stage.className = "ds-logo-stage " + v.bg;
      });
      varBox.appendChild(b);
    });

    img.src = variants[initialVariantIdx || 0].src;
    ov._applyZoom(100, null);

    var dlBox = ov.querySelector("#ds-qv-downloads");
    dlBox.innerHTML = "";
    var dlList = [
      ["Official PNG", activeAssets.officialPng, "derrick-spruill-official-logo-1080x1080.png"],
      ["Transparent PNG", activeAssets.nobgPng, "derrick-spruill-official-logo-nobg.png"],
      ["Official WebP", activeAssets.officialWebp, "derrick-spruill-official-logo-1080x1080.webp"],
      ["Press JPG", activeAssets.officialJpg, "derrick-spruill-official-logo-1080x1080.jpg"],
      ["Scalable SVG", activeAssets.svg, "derrick-spruill-official-logo.svg"],
      ["Profile Avatar", activeAssets.avatarPng, "derrick-spruill-profile-avatar-1080x1080.png"],
      ["Badge 512px", activeAssets.badgePng, "derrick-spruill-logo-badge-512x512.png"],
      ["Watermark 800px", activeAssets.watermarkPng, "derrick-spruill-watermark-800x800.png"],
      ["Favicon 150px", activeAssets.faviconPng, "derrick-spruill-favicon-150x150.png"],
      ["Social OG Card", activeAssets.ogJpg, "derrick-spruill-og-card-1200x630.jpg"],
      ["Save Contact (.vcf)", activeAssets.vcard, "Derrick-Spruill-Personal.vcf"],
    ];
    dlList.forEach(function (item) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ds-logo-btn" + (item[0].indexOf("Transparent") === 0 ? " ds-logo-btn-primary" : "");
      btn.textContent = "↓ " + item[0];
      btn.addEventListener("click", function () { triggerDownload(item[1], item[2]); });
      dlBox.appendChild(btn);
    });

    var codeTa = ov.querySelector("#ds-qv-code");
    codeTa.value = buildHtmlEmbedSnippet();
    ov.querySelector("#ds-qv-copy-bio").onclick = function () {
      codeTa.value = BRAND.bio + "\n\n" + BRAND.disambiguation;
      copyText(codeTa.value, "official bio");
    };
    ov.querySelector("#ds-qv-copy-html").onclick = function () {
      codeTa.value = buildHtmlEmbedSnippet();
      copyText(codeTa.value, "HTML link-back embed");
    };
    ov.querySelector("#ds-qv-copy-json").onclick = function () {
      codeTa.value = buildJsonLdSnippet();
      copyText(codeTa.value, "Schema.org JSON-LD");
    };

    ov.classList.add("is-open");
    ov.querySelector(".ds-logo-modal-close").focus();
  }

  function closeQuickView() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove("is-open");
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  function ensureContextMenu() {
    if (ctxMenu) return ctxMenu;
    ctxMenu = document.createElement("div");
    ctxMenu.className = "ds-logo-ctx-menu";
    ctxMenu.setAttribute("role", "menu");
    ctxMenu.innerHTML =
      '<button type="button" class="ds-logo-ctx-item" data-act="visit">Visit DerrickSpruill.com ↗</button>' +
      '<button type="button" class="ds-logo-ctx-item" data-act="qv">Open Quick View</button>' +
      '<div class="ds-logo-ctx-sep"></div>' +
      '<button type="button" class="ds-logo-ctx-item" data-act="png">Download Official Logo (PNG)</button>' +
      '<button type="button" class="ds-logo-ctx-item" data-act="nobg">Download Transparent (nobg)</button>' +
      '<div class="ds-logo-ctx-sep"></div>' +
      '<button type="button" class="ds-logo-ctx-item" data-act="hex">Copy Brand Hex Colors</button>' +
      '<button type="button" class="ds-logo-ctx-item" data-act="vcf">Download Personal vCard (.vcf)</button>';
    document.body.appendChild(ctxMenu);

    ctxMenu.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-act]");
      if (!btn || !activeAssets) return;
      var act = btn.getAttribute("data-act");
      ctxMenu.classList.remove("is-open");
      if (act === "visit") window.open(activeHref || BRAND.website, "_blank", "noopener");
      else if (act === "qv") openQuickView(activeAssets, 0, activeHref);
      else if (act === "png") triggerDownload(activeAssets.officialPng, "derrick-spruill-official-logo-1080x1080.png");
      else if (act === "nobg") triggerDownload(activeAssets.nobgPng, "derrick-spruill-official-logo-nobg.png");
      else if (act === "hex")
        copyText(
          BRAND.colors.map(function (c) { return c.label + ": " + c.hex; }).join(" | "),
          "brand hex colors"
        );
      else if (act === "vcf") triggerDownload(activeAssets.vcard, "Derrick-Spruill-Personal.vcf");
    });

    document.addEventListener("click", function () { ctxMenu.classList.remove("is-open"); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") ctxMenu.classList.remove("is-open"); });
    return ctxMenu;
  }

  function mountWidget(el) {
    if (el.__dsLogoMounted) return;
    el.__dsLogoMounted = true;

    var basePath = el.getAttribute("data-base-path") || DEFAULT_BASE;
    var href = el.getAttribute("data-href") || BRAND.website;
    var isExternal = el.getAttribute("data-external") === "true";
    var clickAction = el.getAttribute("data-click-action") || "link"; // "link" | "quickview"
    var size = el.getAttribute("data-size") || "56";
    var showLabel = el.getAttribute("data-show-label") !== "false";
    var useNobg = el.getAttribute("data-variant") !== "solid";
    var assets = getAssets(basePath);
    var popId = "ds-pop-" + Math.random().toString(36).slice(2, 8);
    var targetAttr = isExternal ? ' target="_blank" rel="author noopener"' : ' rel="author"';
    var actionHint = clickAction === "quickview"
      ? "Click for Quick View, hover for info"
      : "Visit DerrickSpruill.com — hover for quick info";

    el.classList.add("ds-logo-root");
    el.setAttribute("itemscope", "");
    el.setAttribute("itemtype", "https://schema.org/ImageObject");
    el.style.setProperty("--ds-logo-size", size + "px");

    var labelHtml = showLabel
      ? '<span class="ds-logo-label-wrap">' +
        '  <span class="ds-logo-label-name">' + BRAND.shortName + ' <span class="ds-logo-verified" aria-hidden="true">✓</span></span>' +
        '  <span class="ds-logo-label-sub">Author • Speaker • Founder</span>' +
        "</span>"
      : "";

    el.innerHTML =
      '<meta itemprop="name" content="' + BRAND.name + ' — Official Personal Emblem Logo" />' +
      '<meta itemprop="creditText" content="' + BRAND.name + '" />' +
      '<meta itemprop="copyrightNotice" content="' + BRAND.copyright + '" />' +
      '<meta itemprop="license" content="' + BRAND.brandPage + '" />' +
      '<a class="ds-logo-trigger" href="' + href + '"' + targetAttr + ' itemprop="url" aria-label="' + BRAND.name + " — " + actionHint + '" aria-describedby="' + popId + '">' +
      '  <img class="ds-logo-img" itemprop="contentUrl" src="' + (useNobg ? assets.nobgPng : assets.officialPng) + '" alt="' + BRAND.altText + '" title="' + BRAND.name + " — " + BRAND.tagline + '" decoding="async" />' +
      labelHtml +
      "</a>" +
      '<button type="button" class="ds-logo-info-btn" aria-label="Show quick info for ' + BRAND.name + '" aria-expanded="false" aria-controls="' + popId + '">i</button>' +
      '<div class="ds-logo-popover" id="' + popId + '" role="region" aria-label="Quick info: ' + BRAND.name + '">' +
      '  <div class="ds-logo-pop-head">' +
      '    <img class="ds-logo-pop-avatar" src="' + assets.avatarPng + '" alt="' + BRAND.name + ' emblem" />' +
      "    <div>" +
      '      <h3 class="ds-logo-pop-name">' + BRAND.name + ' <span class="ds-logo-verified" title="Official Personal Brand">✓</span></h3>' +
      '      <p class="ds-logo-pop-loc">' + BRAND.location + "</p>" +
      "    </div>" +
      "  </div>" +
      '  <p class="ds-logo-pop-tag">' + BRAND.tagline + "</p>" +
      '  <div class="ds-logo-pop-actions">' +
      '    <a class="ds-logo-btn ds-logo-btn-primary ds-logo-pop-visit" href="' + href + '"' + targetAttr + ">Visit DerrickSpruill.com ↗</a>" +
      '    <button type="button" class="ds-logo-btn" data-pop="qv">Quick View</button>' +
      '    <a class="ds-logo-btn" href="mailto:' + BRAND.email + '">Email Direct</a>' +
      '    <button type="button" class="ds-logo-btn" data-pop="vcf">Save Contact</button>' +
      '    <button type="button" class="ds-logo-btn" data-pop="share">Share</button>' +
      "  </div>" +
      '  <div class="ds-logo-pop-foot"><span>Right-click logo for brand kit</span><span>DerrickSpruill.com</span></div>' +
      "</div>";

    var trigger = el.querySelector(".ds-logo-trigger");
    var infoBtn = el.querySelector(".ds-logo-info-btn");
    var popover = el.querySelector(".ds-logo-popover");
    var openTimer = null;
    var closeTimer = null;

    function openPop() {
      clearTimeout(closeTimer);
      clearTimeout(openTimer);
      openTimer = setTimeout(function () {
        popover.classList.add("is-open");
        infoBtn.setAttribute("aria-expanded", "true");
      }, 90);
    }

    function closePop(immediate) {
      clearTimeout(openTimer);
      clearTimeout(closeTimer);
      if (immediate) {
        popover.classList.remove("is-open");
        infoBtn.setAttribute("aria-expanded", "false");
        return;
      }
      closeTimer = setTimeout(function () {
        popover.classList.remove("is-open");
        infoBtn.setAttribute("aria-expanded", "false");
      }, 220);
    }

    el.addEventListener("mouseenter", openPop);
    el.addEventListener("mouseleave", function () { closePop(false); });
    el.addEventListener("focusin", openPop);
    el.addEventListener("focusout", function (e) { if (!el.contains(e.relatedTarget)) closePop(false); });

    infoBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (popover.classList.contains("is-open")) closePop(true);
      else openPop();
    });

    trigger.addEventListener("click", function (e) {
      if (clickAction === "quickview") {
        e.preventDefault();
        closePop(true);
        openQuickView(assets, 0, href);
      }
    });

    trigger.addEventListener("contextmenu", function (e) {
      if (e.shiftKey) return;
      e.preventDefault();
      activeAssets = assets;
      activeHref = href;
      var menu = ensureContextMenu();
      var x = Math.min(e.clientX, window.innerWidth - 252);
      var y = Math.min(e.clientY, window.innerHeight - 250);
      menu.style.left = Math.max(8, x) + "px";
      menu.style.top = Math.max(8, y) + "px";
      menu.classList.add("is-open");
    });

    popover.querySelector('[data-pop="qv"]').addEventListener("click", function () {
      closePop(true);
      openQuickView(assets, 0, href);
    });
    popover.querySelector('[data-pop="vcf"]').addEventListener("click", function () {
      triggerDownload(assets.vcard, "Derrick-Spruill-Personal.vcf");
    });
    popover.querySelector('[data-pop="share"]').addEventListener("click", function () {
      shareBrand(href);
    });
  }

  function initAll() {
    document.querySelectorAll("[data-ds-logo-widget]").forEach(mountWidget);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll);
  } else {
    initAll();
  }

  window.DerrickSpruillLogo = {
    mount: mountWidget,
    init: initAll,
    openQuickView: function (basePath, idx, href) {
      openQuickView(getAssets(basePath || DEFAULT_BASE), idx || 0, href || BRAND.website);
    },
    closeQuickView: closeQuickView,
    brand: BRAND,
  };
})();
