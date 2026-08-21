export const bookmarkletSource = String.raw`(() => {
  const KEY = "__designCaptureBookmarklet__";
  if (window[KEY] && typeof window[KEY].destroy === "function") {
    window[KEY].destroy();
  }

  const propertyNames = [
    "box-sizing", "display", "position", "inset", "top", "right", "bottom", "left",
    "float", "clear", "z-index", "overflow", "overflow-x", "overflow-y", "visibility",
    "flex", "flex-basis", "flex-direction", "flex-flow", "flex-grow", "flex-shrink", "flex-wrap",
    "align-content", "align-items", "align-self", "justify-content", "justify-items", "justify-self",
    "order", "gap", "row-gap", "column-gap", "grid", "grid-area", "grid-auto-columns",
    "grid-auto-flow", "grid-auto-rows", "grid-column", "grid-row", "grid-template-areas",
    "grid-template-columns", "grid-template-rows", "place-content", "place-items", "place-self",
    "width", "min-width", "max-width", "height", "min-height", "max-height", "aspect-ratio",
    "margin", "margin-block", "margin-inline", "padding", "padding-block", "padding-inline",
    "border", "border-width", "border-style", "border-color", "border-radius", "border-collapse",
    "outline", "outline-offset", "background", "background-color", "background-image",
    "background-position", "background-size", "background-repeat", "box-shadow", "opacity",
    "color", "font", "font-family", "font-size", "font-style", "font-weight", "font-stretch",
    "font-variant", "font-feature-settings", "font-kerning", "line-height", "letter-spacing",
    "text-align", "text-decoration", "text-indent", "text-overflow", "text-shadow", "text-transform",
    "text-wrap", "white-space", "word-break", "word-spacing", "overflow-wrap", "vertical-align",
    "list-style", "list-style-position", "list-style-type", "table-layout", "caption-side",
    "object-fit", "object-position", "filter", "backdrop-filter", "mix-blend-mode", "isolation",
    "transform", "transform-origin", "clip-path", "mask", "cursor", "pointer-events",
    "appearance", "accent-color", "caret-color", "column-count", "column-gap", "column-rule"
  ];

  const forbiddenTags = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "IFRAME", "OBJECT", "EMBED"]);
  let hovered = null;
  let capture = null;
  let activeTab = "combined";
  let host;
  let shadow;
  let outline;
  let label;
  let hint;
  let dialog;

  function setStyles(element, values) {
    Object.keys(values).forEach((name) => {
      element.style[name] = values[name];
    });
  }

  function createUI() {
    host = document.createElement("div");
    host.setAttribute("data-design-capture-ui", "");
    setStyles(host, {
      all: "initial",
      position: "fixed",
      left: "0",
      top: "0",
      width: "0",
      height: "0",
      zIndex: "2147483647"
    });
    shadow = host.attachShadow({ mode: "open" });

    const style = document.createElement("style");
    style.textContent = [
      ":host{all:initial;font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;color:#18201e}",
      "*{box-sizing:border-box}",
      ".dc-outline{position:fixed;pointer-events:none;border:2px solid #ff5c35;background:rgba(255,92,53,.08);box-shadow:0 0 0 1px rgba(255,255,255,.8) inset;z-index:1}",
      ".dc-label{position:fixed;pointer-events:none;max-width:320px;padding:6px 9px;border-radius:7px;background:#18201e;color:#fff;font:600 11px/1.35 ui-monospace,SFMono-Regular,Menlo,monospace;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;z-index:2;box-shadow:0 6px 20px rgba(0,0,0,.2)}",
      ".dc-hint{position:fixed;left:50%;top:18px;transform:translateX(-50%);display:flex;align-items:center;gap:12px;padding:10px 12px 10px 16px;border:1px solid rgba(255,255,255,.18);border-radius:999px;background:#18201e;color:#fff;font:600 12px/1.2 Inter,ui-sans-serif,system-ui;box-shadow:0 12px 36px rgba(0,0,0,.24);pointer-events:auto;z-index:3}",
      ".dc-hint b{color:#ffb6a3}.dc-hint button{border:0;border-radius:999px;background:rgba(255,255,255,.12);color:#fff;padding:6px 9px;font:700 11px/1 inherit;cursor:pointer}",
      ".dc-backdrop{position:fixed;inset:0;background:rgba(10,15,14,.62);backdrop-filter:blur(7px);display:grid;place-items:center;padding:24px;pointer-events:auto;z-index:10}",
      ".dc-dialog{width:min(980px,100%);height:min(760px,calc(100vh - 48px));display:flex;flex-direction:column;overflow:hidden;border:1px solid rgba(255,255,255,.12);border-radius:22px;background:#f4f1ea;box-shadow:0 30px 90px rgba(0,0,0,.35)}",
      ".dc-head{display:flex;align-items:center;justify-content:space-between;gap:18px;padding:18px 20px;border-bottom:1px solid #d8d4ca;background:#fffdf8}",
      ".dc-title{min-width:0}.dc-title strong{display:block;font:750 16px/1.25 Inter,ui-sans-serif,system-ui}.dc-title span{display:block;margin-top:4px;color:#68716e;font:500 11px/1.3 ui-monospace,SFMono-Regular,Menlo,monospace;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".dc-head-actions{display:flex;gap:8px}.dc-btn{border:1px solid #c9c7c0;border-radius:10px;background:#fff;color:#18201e;padding:9px 12px;font:700 12px/1 Inter,ui-sans-serif,system-ui;cursor:pointer}.dc-btn:hover{background:#f0ede6}.dc-btn-primary{border-color:#18201e;background:#18201e;color:#fff}.dc-btn-primary:hover{background:#2b3532}",
      ".dc-meta{display:flex;gap:18px;padding:10px 20px;border-bottom:1px solid #d8d4ca;color:#68716e;font:600 11px/1.4 Inter,ui-sans-serif,system-ui}.dc-meta b{color:#18201e}",
      ".dc-tabs{display:flex;gap:4px;padding:10px 12px 0;border-bottom:1px solid #d8d4ca;background:#ebe8e1}.dc-tab{border:0;border-radius:9px 9px 0 0;background:transparent;color:#68716e;padding:10px 13px;font:750 12px/1 Inter,ui-sans-serif,system-ui;cursor:pointer}.dc-tab[aria-selected=true]{background:#fffdf8;color:#18201e}",
      ".dc-code{flex:1;width:100%;min-height:0;resize:none;border:0;outline:0;background:#fffdf8;color:#21302c;padding:20px;font:12px/1.7 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;tab-size:2}",
      ".dc-foot{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:12px 20px;border-top:1px solid #d8d4ca;background:#fffdf8;color:#68716e;font:500 11px/1.4 Inter,ui-sans-serif,system-ui}",
      ".dc-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);padding:10px 14px;border-radius:999px;background:#18201e;color:#fff;font:700 12px/1 Inter,ui-sans-serif,system-ui;box-shadow:0 10px 28px rgba(0,0,0,.25);pointer-events:none;z-index:20}",
      "@media(max-width:640px){.dc-backdrop{padding:8px}.dc-dialog{height:calc(100vh - 16px);border-radius:16px}.dc-head{align-items:flex-start}.dc-head-actions{flex-direction:column}.dc-meta{flex-wrap:wrap;gap:7px 14px}.dc-foot{align-items:flex-start;flex-direction:column}}"
    ].join("");
    shadow.appendChild(style);

    outline = document.createElement("div");
    outline.className = "dc-outline";
    label = document.createElement("div");
    label.className = "dc-label";
    hint = document.createElement("div");
    hint.className = "dc-hint";
    hint.innerHTML = "<span><b>DESIGN CAPTURE</b> · 抽出する要素をクリック</span><button type=\"button\">終了 Esc</button>";
    hint.querySelector("button").addEventListener("click", destroy);
    shadow.append(outline, label, hint);
    document.documentElement.appendChild(host);
  }

  function isOurUI(event) {
    return event.composedPath && event.composedPath().includes(host);
  }

  function describe(element) {
    const id = element.id ? "#" + element.id : "";
    const classes = Array.from(element.classList || []).slice(0, 2).map((name) => "." + name).join("");
    return element.tagName.toLowerCase() + id + classes;
  }

  function moveOutline(element) {
    const rect = element.getBoundingClientRect();
    setStyles(outline, {
      display: "block",
      left: rect.left + "px",
      top: rect.top + "px",
      width: rect.width + "px",
      height: rect.height + "px"
    });
    label.textContent = describe(element) + "  " + Math.round(rect.width) + " × " + Math.round(rect.height);
    const labelTop = rect.top > 36 ? rect.top - 30 : Math.min(rect.bottom + 6, window.innerHeight - 30);
    setStyles(label, {
      display: "block",
      left: Math.max(6, Math.min(rect.left, window.innerWidth - 326)) + "px",
      top: Math.max(6, labelTop) + "px"
    });
  }

  function onMove(event) {
    if (isOurUI(event)) return;
    const target = event.target;
    if (!(target instanceof Element) || target === hovered) return;
    hovered = target;
    moveOutline(target);
  }

  function absoluteUrl(value) {
    if (!value || value.startsWith("#") || value.startsWith("data:") || value.startsWith("blob:") || value.startsWith("javascript:")) return value;
    try { return new URL(value, document.baseURI).href; } catch (_) { return value; }
  }

  function cleanClone(clone) {
    Array.from(clone.querySelectorAll("script,style,noscript,iframe,object,embed")).forEach((node) => node.remove());
    [clone].concat(Array.from(clone.querySelectorAll("*"))).forEach((node) => {
      Array.from(node.attributes).forEach((attribute) => {
        if (/^on/i.test(attribute.name) || attribute.name === "style" || attribute.name === "nonce" || attribute.name === "integrity") {
          node.removeAttribute(attribute.name);
        }
      });
      ["src", "href", "poster", "action"].forEach((name) => {
        if (node.hasAttribute(name)) node.setAttribute(name, absoluteUrl(node.getAttribute(name)));
      });
      if (node.hasAttribute("srcset")) {
        const srcset = node.getAttribute("srcset").split(",").map((part) => {
          const bits = part.trim().split(/\s+/);
          bits[0] = absoluteUrl(bits[0]);
          return bits.join(" ");
        }).join(", ");
        node.setAttribute("srcset", srcset);
      }
    });
  }

  function cssValue(style, property) {
    const value = style.getPropertyValue(property);
    return value && value !== "normal" ? value : "";
  }

  function selectorFor(index) {
    return index === 0
      ? '[data-design-capture="root"][data-dc-el="0"]'
      : '[data-design-capture="root"] [data-dc-el="' + index + '"]';
  }

  function makeRule(element, index) {
    if (forbiddenTags.has(element.tagName)) return "";
    const style = getComputedStyle(element);
    const declarations = propertyNames.map((property) => {
      const value = cssValue(style, property);
      return value ? "  " + property + ": " + value + ";" : "";
    }).filter(Boolean);
    return selectorFor(index) + " {\n" + declarations.join("\n") + "\n}";
  }

  function makePseudoRule(element, index, pseudo) {
    const style = getComputedStyle(element, pseudo);
    const content = style.getPropertyValue("content");
    if (!content || content === "none" || content === "normal" || content === "\"\"") return "";
    const names = ["content"].concat(propertyNames);
    const declarations = names.map((property) => {
      const value = style.getPropertyValue(property);
      return value ? "  " + property + ": " + value + ";" : "";
    }).filter(Boolean);
    return selectorFor(index) + pseudo + " {\n" + declarations.join("\n") + "\n}";
  }

  function prettyHTML(html) {
    const voidTags = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);
    const tokens = html.replace(/>\s+</g, "><").split(/(<[^>]+>)/g).filter(Boolean);
    let depth = 0;
    const lines = [];
    tokens.forEach((token) => {
      if (token[0] !== "<") {
        const text = token.trim();
        if (text) lines.push("  ".repeat(depth) + text);
        return;
      }
      const closing = /^<\//.test(token);
      const match = token.match(/^<\/?\s*([\w-]+)/);
      const tag = match ? match[1].toLowerCase() : "";
      if (closing) depth = Math.max(0, depth - 1);
      lines.push("  ".repeat(depth) + token);
      if (!closing && !/^<!/.test(token) && !/\/$/.test(token.slice(0, -1)) && !voidTags.has(tag)) depth += 1;
    });
    return lines.join("\n");
  }

  function collectMetadata(elements, selected) {
    const colors = new Set();
    const fonts = new Set();
    const assets = new Set();
    elements.forEach((element) => {
      if (forbiddenTags.has(element.tagName)) return;
      const style = getComputedStyle(element);
      ["color", "background-color", "border-top-color", "border-right-color", "border-bottom-color", "border-left-color"].forEach((property) => {
        const value = style.getPropertyValue(property);
        if (value && value !== "rgba(0, 0, 0, 0)" && value !== "transparent") colors.add(value);
      });
      const font = style.fontFamily;
      if (font) fonts.add(font);
      if (element.currentSrc) assets.add(element.currentSrc);
      else if (element.src) assets.add(element.src);
    });
    return {
      source: { title: document.title, url: location.href },
      capturedAt: new Date().toISOString(),
      selected: describe(selected),
      elementCount: elements.filter((element) => !forbiddenTags.has(element.tagName)).length,
      colors: Array.from(colors),
      fonts: Array.from(fonts),
      assets: Array.from(assets)
    };
  }

  function extract(selected) {
    const clone = selected.cloneNode(true);
    const originals = [selected].concat(Array.from(selected.querySelectorAll("*")));
    const clones = [clone].concat(Array.from(clone.querySelectorAll("*")));
    originals.forEach((element, index) => {
      if (clones[index]) clones[index].setAttribute("data-dc-el", String(index));
    });
    clone.setAttribute("data-design-capture", "root");

    const rules = [
      "/* Design Capture — " + location.href + " */",
      "[data-design-capture=\"root\"], [data-design-capture=\"root\"] * { box-sizing: border-box; }"
    ];
    originals.forEach((element, index) => {
      rules.push(makeRule(element, index));
      rules.push(makePseudoRule(element, index, "::before"));
      rules.push(makePseudoRule(element, index, "::after"));
    });

    cleanClone(clone);
    const html = prettyHTML(clone.outerHTML);
    const css = rules.filter(Boolean).join("\n\n");
    const metadata = collectMetadata(originals, selected);
    const fullDocument = [
      "<!doctype html>",
      '<html lang="ja">',
      "<head>",
      '  <meta charset="utf-8">',
      '  <meta name="viewport" content="width=device-width, initial-scale=1">',
      "  <title>Design Capture — " + document.title.replace(/[<>]/g, "") + "</title>",
      "  <style>",
      css.split("\n").map((line) => "    " + line).join("\n"),
      "  </style>",
      "</head>",
      "<body>",
      html.split("\n").map((line) => "  " + line).join("\n"),
      "</body>",
      "</html>"
    ].join("\n");
    return { html, css, combined: "<style>\n" + css + "\n</style>\n\n" + html, metadata, fullDocument };
  }

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "dc-toast";
    toast.textContent = message;
    shadow.appendChild(toast);
    setTimeout(() => toast.remove(), 1800);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (_) {
      const textarea = dialog.querySelector(".dc-code");
      textarea.focus();
      textarea.select();
      document.execCommand("copy");
    }
    showToast("クリップボードにコピーしました");
  }

  function tabText() {
    if (activeTab === "html") return capture.html;
    if (activeTab === "css") return capture.css;
    if (activeTab === "metadata") return JSON.stringify(capture.metadata, null, 2);
    return capture.combined;
  }

  function setTab(name) {
    activeTab = name;
    dialog.querySelectorAll(".dc-tab").forEach((button) => {
      button.setAttribute("aria-selected", button.dataset.tab === name ? "true" : "false");
    });
    dialog.querySelector(".dc-code").value = tabText();
  }

  function downloadCapture() {
    const blob = new Blob([capture.fullDocument], { type: "text/html;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    const hostName = location.hostname.replace(/[^a-z0-9.-]+/gi, "-") || "page";
    link.download = "design-capture-" + hostName + "-" + Date.now() + ".html";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }

  function showDialog(selected) {
    capture = extract(selected);
    outline.style.display = "none";
    label.style.display = "none";
    hint.style.display = "none";

    const backdrop = document.createElement("div");
    backdrop.className = "dc-backdrop";
    backdrop.innerHTML = [
      '<section class="dc-dialog" role="dialog" aria-modal="true" aria-label="抽出したデザインコード">',
      '  <header class="dc-head">',
      '    <div class="dc-title"><strong>デザインコードを抽出しました</strong><span></span></div>',
      '    <div class="dc-head-actions"><button class="dc-btn dc-download" type="button">HTML保存</button><button class="dc-btn dc-btn-primary dc-copy" type="button">コードをコピー</button><button class="dc-btn dc-close" type="button">閉じる</button></div>',
      "  </header>",
      '  <div class="dc-meta"><span><b>' + capture.metadata.elementCount + "</b> elements</span><span><b>" + capture.metadata.colors.length + "</b> colors</span><span><b>" + capture.metadata.fonts.length + "</b> fonts</span></div>",
      '  <div class="dc-tabs" role="tablist"><button class="dc-tab" data-tab="combined" type="button">まとめて</button><button class="dc-tab" data-tab="html" type="button">HTML</button><button class="dc-tab" data-tab="css" type="button">CSS</button><button class="dc-tab" data-tab="metadata" type="button">情報 JSON</button></div>',
      '  <textarea class="dc-code" spellcheck="false" aria-label="抽出コード"></textarea>',
      '  <footer class="dc-foot"><span>表示後のHTMLと計算済みCSSです。元のReact/Vueコードは含まれません。</span><span>Escで閉じる</span></footer>',
      "</section>"
    ].join("");
    shadow.appendChild(backdrop);
    dialog = backdrop.querySelector(".dc-dialog");
    dialog.querySelector(".dc-title span").textContent = capture.metadata.selected + " · " + location.hostname;
    dialog.querySelectorAll(".dc-tab").forEach((button) => button.addEventListener("click", () => setTab(button.dataset.tab)));
    dialog.querySelector(".dc-copy").addEventListener("click", () => copyText(tabText()));
    dialog.querySelector(".dc-download").addEventListener("click", downloadCapture);
    dialog.querySelector(".dc-close").addEventListener("click", destroy);
    setTab("combined");
    dialog.querySelector(".dc-code").focus();
  }

  function onClick(event) {
    if (isOurUI(event)) return;
    const target = event.target;
    if (!(target instanceof Element)) return;
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();
    document.removeEventListener("mousemove", onMove, true);
    document.removeEventListener("click", onClick, true);
    showDialog(target);
  }

  function onKey(event) {
    if (event.key === "Escape") {
      event.preventDefault();
      destroy();
    }
  }

  function destroy() {
    document.removeEventListener("mousemove", onMove, true);
    document.removeEventListener("click", onClick, true);
    document.removeEventListener("keydown", onKey, true);
    if (host) host.remove();
    delete window[KEY];
  }

  createUI();
  document.addEventListener("mousemove", onMove, true);
  document.addEventListener("click", onClick, true);
  document.addEventListener("keydown", onKey, true);
  window[KEY] = { destroy };
})();`;

export const bookmarkletHref = `javascript:${encodeURIComponent(bookmarkletSource)}`;
