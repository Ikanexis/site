/* @ds-bundle: {"format":4,"namespace":"Ikanexis","components":[{"name":"Logo"},{"name":"Maxim"},{"name":"Button"},{"name":"Link"},{"name":"Field"},{"name":"Badge"},{"name":"Card"},{"name":"Rule"},{"name":"SectionTitle"},{"name":"DocumentHeader"},{"name":"LineItems"}]} */
/* Ikanexis — Cinabre: native custom elements (light DOM, no framework).
   Layout is delegated to @rgoussu.dev/planks (<stack-pk>, <cluster-pk>, <switcher-pk>…), loaded before this file. */
(function () {
  if (typeof window === "undefined" || !window.customElements) return;

  var SVGNS = "http://www.w3.org/2000/svg";
  var PIVOT = "M39.5 11a10.5 10.5 0 1 0 21 0a10.5 10.5 0 1 0-21 0Z M46.4 11a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0-7.2 0Z";

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) for (var k in attrs) if (attrs[k] != null && attrs[k] !== false) n.setAttribute(k, attrs[k] === true ? "" : attrs[k]);
    if (kids) [].concat(kids).forEach(function (c) { if (c != null) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return n;
  }
  function svgEl(tag, attrs) {
    var n = document.createElementNS(SVGNS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }
  /* Take the author's children out of the host, once, before we build around them. */
  function takeChildren(host) {
    var frag = document.createDocumentFragment();
    while (host.firstChild) frag.appendChild(host.firstChild);
    return frag;
  }
  function define(name, cls) {
    if (!customElements.get(name)) customElements.define(name, cls);
  }
  /* Parsed HTML: when the bundle loads before the markup, connectedCallback fires at the open tag,
     before the children exist. Wait for the parser before reading them. */
  function whenParsed(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn, { once: true });
    else fn();
  }

  /* The compass-razor: ink = currentColor, edge and arc = --accent. */
  function compass(opts) {
    var bold = !!opts.bold, arc = opts.arc !== false;
    var s = svgEl("svg", { viewBox: "0 0 100 126", "aria-hidden": "true", focusable: "false", class: opts.className || "" });
    if (arc) s.appendChild(svgEl("path", { class: "ikx-compass-arc", d: "M10 118Q52 134 93 111", "stroke-width": bold ? 4.8 : 2.4 }));
    if (bold) {
      s.appendChild(svgEl("polygon", { points: "39,14 53,19 19,110 9,120 7.5,104", fill: "currentColor" }));
      s.appendChild(svgEl("polygon", { points: "50,12 64,7 99,103 76,118", fill: "currentColor" }));
      if (arc) s.appendChild(svgEl("line", { class: "ikx-compass-edge", x1: 52, y1: 17, x2: 77, y2: 116, "stroke-width": 3 }));
    } else {
      s.appendChild(svgEl("polygon", { points: "43,15 51,18 15,108 10,119 9.5,107", fill: "currentColor" }));
      s.appendChild(svgEl("polygon", { points: "51,13 61,10 97,105 79,115", fill: "currentColor" }));
      if (arc) s.appendChild(svgEl("line", { class: "ikx-compass-edge", x1: 52.5, y1: 16, x2: 79.5, y2: 114, "stroke-width": 1.6 }));
    }
    s.appendChild(svgEl("path", { d: PIVOT, fill: "currentColor", "fill-rule": "evenodd" }));
    return s;
  }

  /* <ikx-logo variant="logotype|horizontal|symbol" size="40" mono> */
  class IkxLogo extends HTMLElement {
    static get observedAttributes() { return ["variant", "size", "mono"]; }
    connectedCallback() { this.render(); }
    attributeChangedCallback() { if (this.isConnected) this.render(); }
    render() {
      var variant = this.getAttribute("variant") || "logotype";
      var size = parseFloat(this.getAttribute("size")) || 40;
      var arc = !this.hasAttribute("mono");
      this.setAttribute("role", "img");
      if (!this.hasAttribute("aria-label")) this.setAttribute("aria-label", "Ikanexis");
      this.textContent = "";
      if (variant === "symbol") {
        this.style.setProperty("--ikx-logo-size", size + "px");
        this.appendChild(compass({ arc: arc, className: "ikx-logo-symbol-mark" }));
      } else if (variant === "horizontal") {
        this.style.setProperty("--ikx-logo-size", size + "px");
        this.appendChild(compass({ arc: arc, className: "ikx-logo-horizontal-mark" }));
        this.appendChild(el("span", { class: "ikx-logo-word", "aria-hidden": "true" }, "IKANEXIS"));
      } else {
        this.style.setProperty("--ikx-logo-size", size + "px");
        this.appendChild(el("span", { "aria-hidden": "true" }, "IK"));
        this.appendChild(compass({ bold: true, arc: arc, className: "ikx-logo-glyph" }));
        this.appendChild(el("span", { "aria-hidden": "true" }, "NEXIS"));
      }
    }
  }

  /* <ikx-maxim lang="fr|en"> */
  class IkxMaxim extends HTMLElement {
    static get observedAttributes() { return ["lang"]; }
    connectedCallback() { this.render(); }
    attributeChangedCallback() { if (this.isConnected) this.render(); }
    render() {
      var lang = this.getAttribute("lang") === "en" ? "en" : "fr";
      this.textContent = "";
      this.appendChild(el("span", { class: "ikx-maxim-greek", lang: "grc" }, "ΜΗΔΕΝ ΑΓΑΝ"));
      this.appendChild(el("span", { class: "ikx-maxim-dot", "aria-hidden": "true" }));
      this.appendChild(el("span", { class: "ikx-maxim-trans" }, lang === "en" ? "Nothing in excess" : "Rien de trop"));
    }
  }

  /* <ikx-button variant="primary|secondary|quiet" size="md|sm" type disabled href name value> */
  var BTN_FWD = ["type", "disabled", "name", "value", "href", "target", "rel", "aria-label", "form"];
  class IkxButton extends HTMLElement {
    static get observedAttributes() { return ["variant", "size"].concat(BTN_FWD); }
    connectedCallback() { var self = this; whenParsed(function () { if (self.isConnected) self._connect(); }); }
    _connect() {
      if (!this._control) {
        var kids = takeChildren(this);
        this._control = el(this.hasAttribute("href") ? "a" : "button");
        this._control.appendChild(kids);
        this.appendChild(this._control);
      }
      this.sync();
    }
    attributeChangedCallback() { if (this._control) this.sync(); }
    sync() {
      var c = this._control, isLink = c.tagName === "A";
      c.className = "ikx-btn ikx-btn-" + (this.getAttribute("variant") || "primary") + " ikx-btn-" + (this.getAttribute("size") || "md");
      var self = this;
      BTN_FWD.forEach(function (a) {
        if (isLink && (a === "type" || a === "disabled" || a === "name" || a === "value" || a === "form")) return;
        if (!isLink && (a === "href" || a === "target" || a === "rel")) return;
        if (self.hasAttribute(a)) c.setAttribute(a, self.getAttribute(a)); else c.removeAttribute(a);
      });
      if (!isLink && !this.hasAttribute("type")) c.setAttribute("type", "button");
    }
    focus(o) { if (this._control) this._control.focus(o); }
  }

  /* <ikx-link href target rel> */
  class IkxLink extends HTMLElement {
    static get observedAttributes() { return ["href", "target", "rel"]; }
    connectedCallback() { var self = this; whenParsed(function () { if (self.isConnected) self._connect(); }); }
    _connect() {
      if (!this._a) {
        var kids = takeChildren(this);
        this._a = el("a", { class: "ikx-link" });
        this._a.appendChild(kids);
        this.appendChild(this._a);
      }
      this.sync();
    }
    attributeChangedCallback() { if (this._a) this.sync(); }
    sync() {
      var self = this;
      ["href", "target", "rel"].forEach(function (a) {
        if (self.hasAttribute(a)) self._a.setAttribute(a, self.getAttribute(a)); else self._a.removeAttribute(a);
      });
    }
  }

  /* <ikx-field label hint error multiline type name value placeholder required autocomplete inputmode> */
  var fieldSeq = 0;
  var FIELD_FWD = ["type", "name", "placeholder", "required", "autocomplete", "inputmode", "pattern", "min", "max", "maxlength", "disabled", "readonly"];
  class IkxField extends HTMLElement {
    static get observedAttributes() { return ["label", "hint", "error", "required"].concat(FIELD_FWD); }
    connectedCallback() {
      if (!this._control) this.build();
      this.sync();
    }
    attributeChangedCallback() { if (this._control) this.sync(); }
    build() {
      var id = "ikx-field-" + (++fieldSeq);
      this._id = id;
      this.textContent = "";
      this._label = el("label", { class: "ikx-label", for: id });
      this._control = el(this.hasAttribute("multiline") ? "textarea" : "input", { id: id, class: "ikx-input" });
      if (this.hasAttribute("multiline")) this._control.classList.add("ikx-textarea");
      if (this.hasAttribute("value")) this._control.value = this.getAttribute("value");
      this._msg = el("p", { id: id + "-msg", class: "ikx-hint" });
      var stack = el("stack-pk", { space: "var(--space-2)" }, [this._label, this._control, this._msg]);
      this.appendChild(stack);
    }
    sync() {
      var self = this, c = this._control;
      this._label.textContent = this.getAttribute("label") || "";
      if (this.hasAttribute("required")) this._label.appendChild(el("span", { class: "ikx-required", "aria-hidden": "true" }, " *"));
      FIELD_FWD.forEach(function (a) {
        if (a === "type" && c.tagName === "TEXTAREA") return;
        if (self.hasAttribute(a)) c.setAttribute(a, self.getAttribute(a)); else c.removeAttribute(a);
      });
      var err = this.getAttribute("error"), hint = this.getAttribute("hint");
      this._msg.textContent = err || hint || "";
      this._msg.hidden = !(err || hint);
      this._msg.className = err ? "ikx-hint ikx-hint-error" : "ikx-hint";
      c.classList.toggle("ikx-input-error", !!err);
      if (err) c.setAttribute("aria-invalid", "true"); else c.removeAttribute("aria-invalid");
      if (err || hint) c.setAttribute("aria-describedby", this._id + "-msg"); else c.removeAttribute("aria-describedby");
    }
    get value() { return this._control ? this._control.value : this.getAttribute("value") || ""; }
    set value(v) { if (this._control) this._control.value = v; else this.setAttribute("value", v); }
    focus(o) { if (this._control) this._control.focus(o); }
  }

  /* <ikx-badge tone="neutral|solid|accent"> — styled host, no behaviour */
  class IkxBadge extends HTMLElement {}

  /* <ikx-card accent> — children are stacked with <stack-pk> */
  class IkxCard extends HTMLElement {
    connectedCallback() { var self = this; whenParsed(function () { if (self.isConnected) self._connect(); }); }
    _connect() {
      if (this._stack) return;
      var kids = takeChildren(this);
      this._stack = el("stack-pk", { space: "var(--space-3)" });
      this._stack.appendChild(kids);
      this.appendChild(this._stack);
    }
  }

  /* <ikx-rule variant="hairline|accent"> */
  class IkxRule extends HTMLElement {
    connectedCallback() { this.setAttribute("role", "separator"); }
  }

  /* <ikx-section-title eyebrow level="2" no-rule>Heading</ikx-section-title> */
  class IkxSectionTitle extends HTMLElement {
    static get observedAttributes() { return ["eyebrow", "level", "no-rule"]; }
    connectedCallback() { var self = this; whenParsed(function () { if (self.isConnected) self._connect(); }); }
    _connect() {
      if (!this._heading) {
        var kids = takeChildren(this);
        this._content = kids;
        this.build();
      } else this.sync();
    }
    attributeChangedCallback(name) {
      if (!this._heading) return;
      if (name === "level") this.build(); else this.sync();
    }
    build() {
      var lvl = Math.min(Math.max(parseInt(this.getAttribute("level"), 10) || 2, 1), 6);
      var old = this._heading;
      this._heading = el("h" + lvl, { class: "ikx-heading" });
      if (old) while (old.firstChild) this._heading.appendChild(old.firstChild);
      else this._heading.appendChild(this._content);
      this._eyebrow = el("p", { class: "ikx-eyebrow" });
      this._rule = el("span", { class: "ikx-heading-rule", "aria-hidden": "true" });
      this.textContent = "";
      this.appendChild(el("stack-pk", { space: "var(--space-2)" }, [this._eyebrow, this._heading, this._rule]));
      this.sync();
    }
    sync() {
      var e = this.getAttribute("eyebrow");
      this._eyebrow.textContent = e || "";
      this._eyebrow.hidden = !e;
      this._rule.hidden = this.hasAttribute("no-rule");
    }
  }

  /* <ikx-party label name>lines…</ikx-party> */
  class IkxParty extends HTMLElement {
    static get observedAttributes() { return ["label", "name"]; }
    connectedCallback() { var self = this; whenParsed(function () { if (self.isConnected) self._connect(); }); }
    _connect() {
      if (!this._name) {
        var kids = takeChildren(this);
        this._label = el("p", { class: "ikx-eyebrow ikx-party-label" });
        this._name = el("p", { class: "ikx-party-name" });
        var lines = el("div", { class: "ikx-party-lines" });
        lines.appendChild(kids);
        this.appendChild(el("stack-pk", { space: "var(--space-1)" }, [this._label, this._name, lines]));
      }
      this.sync();
    }
    attributeChangedCallback() { if (this._name) this.sync(); }
    sync() {
      var l = this.getAttribute("label");
      this._label.textContent = l || "";
      this._label.hidden = !l;
      this._name.textContent = this.getAttribute("name") || "";
    }
  }

  /* <ikx-document-header type number date><ikx-party …></ikx-party>…</ikx-document-header> */
  class IkxDocumentHeader extends HTMLElement {
    static get observedAttributes() { return ["type", "number", "date"]; }
    connectedCallback() { var self = this; whenParsed(function () { if (self.isConnected) self._connect(); }); }
    _connect() {
      if (!this._meta) {
        var parties = takeChildren(this);
        this._type = el("p", { class: "ikx-doc-type" });
        this._number = el("p", { class: "ikx-doc-number" });
        this._date = el("p", { class: "ikx-doc-date" });
        this._meta = el("div", { class: "ikx-doc-meta" }, [this._type, this._number, this._date]);
        var top = el("cluster-pk", { justify: "space-between", align: "flex-start", space: "var(--space-6)" },
          [el("ikx-logo", { variant: "horizontal", size: "26" }), this._meta]);
        var sw = el("switcher-pk", { space: "var(--space-6)", threshold: "28rem" });
        sw.appendChild(parties);
        this.appendChild(el("stack-pk", { space: "var(--space-6)" }, [top, sw]));
      }
      this.sync();
    }
    attributeChangedCallback() { if (this._meta) this.sync(); }
    sync() {
      this._type.textContent = this.getAttribute("type") || "Facture";
      var n = this.getAttribute("number"), d = this.getAttribute("date");
      this._number.textContent = n ? "N° " + n : "";
      this._number.hidden = !n;
      this._date.textContent = d || "";
      this._date.hidden = !d;
    }
  }

  /* <ikx-line label detail qty unit unit-price> — data only, read by <ikx-line-items> */
  class IkxLine extends HTMLElement {}

  function money(n, cur) {
    try { return new Intl.NumberFormat("fr-FR", { style: "currency", currency: cur || "EUR" }).format(n); }
    catch (e) { return n.toFixed(2) + " " + (cur || "EUR"); }
  }
  function num(v) { return parseFloat(String(v || "0").replace(",", ".")) || 0; }

  /* <ikx-line-items currency="EUR" vat-rate="0" caption note><ikx-line …></ikx-line>…</ikx-line-items> */
  class IkxLineItems extends HTMLElement {
    static get observedAttributes() { return ["currency", "vat-rate", "caption", "note"]; }
    connectedCallback() { var self = this; whenParsed(function () { if (self.isConnected) self._connect(); }); }
    _connect() {
      var self = this;
      if (!this._out) {
        this._out = el("div", { class: "ikx-li-render" });
        this.appendChild(this._out);
        this._mo = new MutationObserver(function (records) {
          for (var i = 0; i < records.length; i++) if (!self._out.contains(records[i].target) && records[i].target !== self._out) { self.render(); return; }
        });
      }
      this._mo.observe(this, { childList: true, subtree: true, attributes: true, characterData: true });
      this.render();
    }
    disconnectedCallback() { if (this._mo) this._mo.disconnect(); }
    attributeChangedCallback() { if (this._out) this.render(); }
    render() {
      var cur = this.getAttribute("currency") || "EUR";
      var vat = num(this.getAttribute("vat-rate"));
      var lines = Array.prototype.filter.call(this.children, function (c) { return c.tagName === "IKX-LINE"; });
      var total = 0;
      var body = el("tbody");
      lines.forEach(function (l) {
        var qty = num(l.getAttribute("qty")), pu = num(l.getAttribute("unit-price")), amount = qty * pu;
        total += amount;
        var label = el("td", { class: "ikx-li-label" }, l.getAttribute("label") || "");
        if (l.getAttribute("detail")) label.appendChild(el("span", { class: "ikx-li-detail" }, l.getAttribute("detail")));
        var unit = l.getAttribute("unit");
        body.appendChild(el("tr", null, [label,
          el("td", { class: "ikx-num" }, String(qty).replace(".", ",") + (unit ? " " + unit : "")),
          el("td", { class: "ikx-num" }, money(pu, cur)),
          el("td", { class: "ikx-num" }, money(amount, cur))]));
      });
      function row(label, value, cls) {
        return el("tr", cls ? { class: cls } : null, [el("th", { colspan: "3", scope: "row" }, label), el("td", { class: "ikx-num" }, value)]);
      }
      var foot = el("tfoot", null, [row("Total HT", money(total, cur))]);
      if (vat > 0) foot.appendChild(row("TVA " + String(Math.round(vat * 1000) / 10).replace(".", ",") + " %", money(total * vat, cur)));
      foot.appendChild(row(vat > 0 ? "Total TTC" : "Net à payer", money(total * (1 + vat), cur), "ikx-li-total"));
      var head = el("thead", null, el("tr", null, [
        el("th", { scope: "col" }, "Désignation"), el("th", { scope: "col", class: "ikx-num" }, "Qté"),
        el("th", { scope: "col", class: "ikx-num" }, "Prix unit. HT"), el("th", { scope: "col", class: "ikx-num" }, "Montant HT")]));
      var table = el("table", { class: "ikx-li-table" }, [this.getAttribute("caption") ? el("caption", null, this.getAttribute("caption")) : null, head, body, foot]);
      var note = this.getAttribute("note");
      this._out.textContent = "";
      this._out.appendChild(el("stack-pk", { space: "var(--space-4)" }, [table, note ? el("p", { class: "ikx-li-note" }, note) : null]));
    }
  }

  var registry = {
    Logo: ["ikx-logo", IkxLogo], Maxim: ["ikx-maxim", IkxMaxim], Button: ["ikx-button", IkxButton], Link: ["ikx-link", IkxLink],
    Field: ["ikx-field", IkxField], Badge: ["ikx-badge", IkxBadge], Card: ["ikx-card", IkxCard], Rule: ["ikx-rule", IkxRule],
    SectionTitle: ["ikx-section-title", IkxSectionTitle], Party: ["ikx-party", IkxParty], DocumentHeader: ["ikx-document-header", IkxDocumentHeader],
    Line: ["ikx-line", IkxLine], LineItems: ["ikx-line-items", IkxLineItems]
  };
  var ns = window.Ikanexis = window.Ikanexis || {};
  Object.keys(registry).forEach(function (k) { define(registry[k][0], registry[k][1]); ns[k] = registry[k][1]; });
  ns.tags = Object.keys(registry).map(function (k) { return registry[k][0]; });
})();
