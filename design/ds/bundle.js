/* @ds-bundle: {"format":4,"namespace":"Mampir","components":[{"name":"Button"},{"name":"SaveToggle"},{"name":"LineChip"},{"name":"RouteSteps"},{"name":"PlaceCard"},{"name":"NavBar"},{"name":"CodeInput"},{"name":"ErrorNote"},{"name":"Sticker"},{"name":"StickerTray"},{"name":"Toast"},{"name":"Switch"},{"name":"EtaCompare"},{"name":"StepStrip"},{"name":"InfoCard"},{"name":"SettingMock"},{"name":"Window"},{"name":"Burst"},{"name":"Tag"},{"name":"Sparkle"}]} */
(function () {
  var React = window.React;
  var h = React.createElement;

  function cx() {
    var out = [];
    for (var i = 0; i < arguments.length; i++) if (arguments[i]) out.push(arguments[i]);
    return out.join(" ");
  }

  /* Interface words the components write themselves, in English and Bahasa Indonesia. */
  var WORDS = {
    en: { save: "Save", saved: "Saved", route: "Route", walk: function (n) { return n + " min walk"; }, from: " from ", back: "Back", code: "6-digit code", newTag: "NEW", stick: "Stick", stickers: "New stickers", planned: "Planned", now: "Now about", steps: "How it works" },
    id: { save: "Simpan", saved: "Tersimpan", route: "Rute", walk: function (n) { return "Jalan " + n + " mnt"; }, from: " dari ", back: "Kembali", code: "Kode 6 digit", newTag: "BARU", stick: "Tempel", stickers: "Stiker baru", planned: "Rencana", now: "Sekarang sekitar", steps: "Cara kerjanya" }
  };
  function words(lang) { return WORDS[lang] || WORDS.en; }

  function omit(obj, keys) {
    var out = {};
    for (var k in obj) if (Object.prototype.hasOwnProperty.call(obj, k) && keys.indexOf(k) < 0) out[k] = obj[k];
    return out;
  }

  /* Button: Y2 soft pill. primary = lime, secondary = ink, quiet = underlined text, danger = outline with the pink mark. Filled ones carry a shine (bundle.css). */
  function Button(props) {
    var variant = props.variant || "primary";
    var size = props.size || "md";
    var rest = omit(props, ["variant", "size", "className", "children", "type"]);
    rest.type = props.type || "button";
    rest.className = cx("mp-btn", "mp-btn-" + variant, size === "sm" && "mp-btn-sm", props.className);
    return h("button", rest, props.children);
  }

  /* SaveToggle: the pink stop as the saved state. */
  function SaveToggle(props) {
    var saved = !!props.saved;
    var w = words(props.lang);
    var label = saved ? (props.savedLabel || w.saved) : (props.label || w.save);
    var rest = omit(props, ["saved", "onChange", "label", "savedLabel", "className", "size", "lang"]);
    rest.type = "button";
    rest["aria-pressed"] = saved;
    rest.className = cx("mp-save", saved && "is-saved", props.size === "sm" && "mp-save-sm", props.className);
    rest.onClick = function (e) {
      if (props.onClick) props.onClick(e);
      if (props.onChange) props.onChange(!saved);
    };
    return h("button", rest, h("span", { className: "mp-save-dot", "aria-hidden": "true" }), h("span", null, label));
  }

  /* LineChip: a transit mode and line, with a small dot in the line's colour. */
  function LineChip(props) {
    var dotStyle = props.lineColor ? { background: props.lineColor } : null;
    return h(
      "span",
      { className: cx("mp-chip", props.className), title: props.title },
      props.logo
        ? h("img", { className: "mp-chip-logo", src: props.logo, alt: props.logoHasName === false ? "" : props.logoAlt || props.mode })
        : h("span", { className: "mp-chip-dot", style: dotStyle, "aria-hidden": "true" }),
      props.logo && props.logoHasName !== false ? null : h("span", { className: "mp-chip-mode" }, props.mode),
      props.line ? h("span", { className: "mp-chip-line" }, props.line) : null
    );
  }

  /* LineChip takes an optional official operator logo (logo, logoAlt): it then shows the logo, unchanged, in place of the dot and mode name.
     A symbol-only logo (logoHasName: false) keeps the mode name beside it. */

  /* RouteSteps: a vertical line with stops. Walking legs are dotted, rides are solid,
     the current stop is pink, the destination is solid. */
  function RouteSteps(props) {
    var steps = props.steps || [];
    var current = props.current == null ? -1 : props.current;
    return h(
      "ol",
      { className: cx("mp-route", props.className), "aria-label": props["aria-label"] || words(props.lang).route },
      steps.map(function (s, i) {
        var last = i === steps.length - 1;
        var state = i === current ? "is-current" : i < current ? "is-done" : null;
        return h(
          "li",
          {
            key: i,
            className: cx("mp-route-step", state, last && "is-last", !last && (s.leg === "walk" ? "leg-walk" : "leg-ride")),
            "aria-current": i === current ? "step" : undefined
          },
          h("span", { className: "mp-route-node", "aria-hidden": "true" }),
          h(
            "div",
            { className: "mp-route-body" },
            h("div", { className: "mp-route-title" }, s.title),
            s.detail || s.mode
              ? h(
                  "div",
                  { className: "mp-route-meta" },
                  s.mode ? h(LineChip, { mode: s.mode, line: s.line, lineColor: s.lineColor, logo: s.logo, logoAlt: s.logoAlt, logoHasName: s.logoHasName }) : null,
                  s.detail ? h("span", { className: "mp-route-detail" }, s.detail) : null
                )
              : null
          )
        );
      })
    );
  }

  /* PlaceCard: a saved or suggested place, with how to get there. */
  function PlaceCard(props) {
    var a = props.access || null;
    var w = words(props.lang);
    var meta = [props.category, props.area].filter(Boolean).join(" · ");
    return h(
      "article",
      { className: cx("mp-card", props.className) },
      h(
        "div",
        { className: "mp-card-media" },
        props.image
          ? h("img", { src: props.image, alt: props.imageAlt || "", className: "mp-card-img" })
          : h("div", { className: "mp-card-ph", "aria-hidden": "true" }),
        h(SaveToggle, { saved: props.saved, onChange: props.onSaveChange, size: "sm", className: "mp-card-save", lang: props.lang })
      ),
      h(
        "div",
        { className: "mp-card-body" },
        meta ? h("div", { className: "mp-card-meta" }, meta) : null,
        h("h3", { className: "mp-card-name" }, props.name),
        a
          ? h(
              "div",
              { className: "mp-card-access" },
              h(LineChip, { mode: a.mode, line: a.line, lineColor: a.lineColor, logo: a.logo, logoAlt: a.logoAlt, logoHasName: a.logoHasName }),
              h(
                "span",
                { className: "mp-card-walk" },
                a.walkMinutes != null ? w.walk(a.walkMinutes) : null,
                a.station ? (a.walkMinutes != null ? w.from : "") + a.station : null
              )
            )
          : null
      )
    );
  }

  /* NavBar: the one top bar of a pushed screen. A thin back arrow with no circle, the screen's name next to it
     on the left (20 px, up to two lines), one optional 44 px action on the right. */
  function NavBar(props) {
    var w = words(props.lang);
    var glyph = h("span", { className: "material-symbols-rounded", "aria-hidden": "true" }, props.icon || "arrow_back_ios_new");
    var backAttrs = { className: "mp-navbar-back", "aria-label": props.backLabel || w.back };
    var back = props.backHref
      ? h("a", Object.assign({ href: props.backHref }, backAttrs), glyph)
      : h("button", Object.assign({ type: "button", onClick: props.onBack }, backAttrs), glyph);
    return h(
      "header",
      { className: cx("mp-navbar", props.className) },
      back,
      props.title ? h("h1", { className: "mp-navbar-title" }, props.title) : h("span", { "aria-hidden": "true" }),
      h("div", { className: "mp-navbar-right" }, props.right || null)
    );
  }

  /* CodeInput: the 6-digit sign-in code. One real input (one-time-code) over the boxes.
     state: default (caret on the next box), error (pink edge on every box), expired (empty and off). */
  function CodeInput(props) {
    var length = props.length || 6;
    var value = String(props.value || "").replace(/\D/g, "").slice(0, length);
    var state = props.state || "default";
    var w = words(props.lang);
    var boxes = [];
    for (var i = 0; i < length; i++) {
      var ch = state === "expired" ? "" : value.charAt(i);
      var active = state === "default" && i === value.length;
      boxes.push(
        h("span", { key: i, className: cx("mp-code-box", ch && "is-filled", active && "is-active"), "aria-hidden": "true" },
          ch || (active ? h("span", { className: "mp-code-caret" }) : null))
      );
    }
    return h(
      "div",
      { className: cx("mp-code", "is-" + state, props.className) },
      boxes,
      h("input", {
        className: "mp-code-input",
        value: state === "expired" ? "" : value,
        inputMode: "numeric",
        autoComplete: "one-time-code",
        pattern: "[0-9]*",
        maxLength: length,
        disabled: state === "expired",
        "aria-label": props.label || w.code,
        "aria-invalid": state === "error" ? true : undefined,
        "aria-describedby": props.describedBy,
        onChange: function (e) {
          var v = e.target.value.replace(/\D/g, "").slice(0, length);
          if (props.onChange) props.onChange(v);
          if (v.length === length && props.onComplete) props.onComplete(v);
        }
      })
    );
  }

  /* ErrorNote: what went wrong and what to do, beside the thing that failed. The pink dot with an ink ring
     marks it; the words carry the meaning. */
  function ErrorNote(props) {
    return h(
      "p",
      { id: props.id, role: "alert", className: cx("mp-error", props.size === "sm" && "mp-error-sm", props.className) },
      h("span", { className: "mp-error-dot", "aria-hidden": "true" }),
      h("span", null, props.children)
    );
  }

  function icon(name, size) {
    return h("span", { className: "material-symbols-rounded mp-icon", "aria-hidden": "true", style: size ? { fontSize: size + "px", width: size + "px", height: size + "px", lineHeight: size + "px" } : null }, name);
  }

  /* Sticker: one die-cut sticker from the Paspor. The art carries its own white border; the component adds
     the tilt, a soft shadow, the lifted state while dragging, the dashed ring when picked, and the holo sheen. */
  function Sticker(props) {
    var size = props.size || 88;
    var style = { width: size + "px", height: size + "px", transform: "rotate(" + (props.rotate || 0) + "deg)" + (props.lifted ? " scale(1.12)" : "") };
    var rest = omit(props, ["src", "alt", "size", "rotate", "holo", "selected", "lifted", "className", "style"]);
    rest.className = cx("mp-sticker", props.selected && "is-selected", props.lifted && "is-lifted", props.className);
    rest.style = props.style ? Object.assign(style, props.style) : style;
    return h("span", rest,
      h("img", { src: props.src, alt: props.alt || "", draggable: false }),
      props.holo ? h("span", { className: "mp-sticker-holo", style: { "--m": "url(" + props.src + ")" }, "aria-hidden": "true" }) : null);
  }

  /* StickerTray: the stickers earned but not stuck yet, under the page. Each is a button: tap to put it on the page. */
  function StickerTray(props) {
    var w = words(props.lang);
    var items = props.items || [];
    return h("section", { className: cx("mp-tray", props.className), "aria-label": props.title || w.stickers },
      h("div", { className: "mp-tray-head" },
        h("span", { className: "mp-tray-title" }, (props.title || w.stickers) + " · " + items.length),
        props.hint ? h("span", { className: "mp-tray-hint" }, props.hint) : null),
      items.length
        ? h("div", { className: "mp-tray-row" }, items.map(function (it) {
            return h("button", { key: it.id, type: "button", className: "mp-tray-slot", "aria-label": w.stick + ": " + it.name,
              onClick: function () { if (props.onPick) props.onPick(it.id); } },
              h("img", { src: it.src, alt: "", draggable: false }),
              it.isNew === false ? null : h("span", { className: "mp-tray-new" }, w.newTag));
          }))
        : h("p", { className: "mp-tray-empty" }, props.emptyText || ""));
  }

  /* Toast: a change that already happened, with a way back. Ink bar, lime shadow; one lime action at most. */
  function Toast(props) {
    var actions = props.actions || [];
    return h("div", { role: "status", className: cx("mp-toast", props.className) },
      props.image ? h("img", { className: "mp-toast-img", src: props.image, alt: "" }) : null,
      h("span", { className: "mp-toast-text" }, props.children),
      actions.map(function (a, i) {
        var cls = cx("mp-toast-action", a.tone === "lime" && "is-lime");
        return a.href
          ? h("a", { key: i, href: a.href, className: cls }, a.label)
          : h("button", { key: i, type: "button", className: cls, onClick: a.onClick }, a.label);
      }));
  }

  /* Switch: on or off, iOS style. A real button with role switch; the label sits beside it and names it. */
  function Switch(props) {
    var on = !!props.checked;
    var rest = omit(props, ["checked", "onChange", "label", "labelledBy", "describedBy", "className", "disabled"]);
    rest.type = "button";
    rest.role = "switch";
    rest["aria-checked"] = on;
    rest["aria-label"] = props.labelledBy ? undefined : props.label;
    rest["aria-labelledby"] = props.labelledBy;
    rest["aria-describedby"] = props.describedBy;
    rest.disabled = props.disabled;
    rest.className = cx("mp-switch", on && "is-on", props.className);
    rest.onClick = function (e) { if (props.onClick) props.onClick(e); if (props.onChange) props.onChange(!on); };
    return h("button", rest, h("span", { className: "mp-switch-knob", "aria-hidden": "true" }));
  }

  /* EtaCompare: the planned arrival struck through beside the new one, with the difference in a pink pill. */
  function EtaCompare(props) {
    var w = words(props.lang);
    return h("section", { className: cx("mp-eta", props.className), "aria-label": props.label },
      h("div", null, h("div", { className: "mp-eta-k" }, props.plannedLabel || w.planned), h("div", { className: "mp-eta-v is-old" }, props.planned)),
      h("div", null, h("div", { className: "mp-eta-k" }, props.nowLabel || w.now),
        h("div", { className: "mp-eta-now" }, h("span", { className: "mp-eta-v" }, props.now), props.delta ? h("span", { className: "mp-eta-delta" }, props.delta) : null)));
  }

  /* StepStrip: how something works in three pictures, left to right, inside a dashed frame. */
  function StepStrip(props) {
    var w = words(props.lang);
    var steps = props.steps || [];
    var kids = [];
    steps.forEach(function (s, i) {
      if (i) kids.push(h("span", { key: "a" + i, className: "mp-strip-arrow", "aria-hidden": "true" }, icon("arrow_forward", 18)));
      kids.push(h("div", { key: "s" + i, role: "listitem", className: "mp-strip-step" },
        h("img", { src: s.src, alt: "", draggable: false }), h("span", null, s.label)));
    });
    return h("div", { role: "list", "aria-label": props.label || w.steps, className: cx("mp-strip", props.className),
      style: { gridTemplateColumns: steps.map(function () { return "minmax(0, 1fr)"; }).join(" auto ") } }, kids);
  }

  /* InfoCard: a short answer to the question the screen raises ("Why only 1 minute?"). White, ink outline, no shadow. */
  function InfoCard(props) {
    return h("section", { className: cx("mp-info", props.className) },
      props.icon ? h("span", { className: "mp-info-icon" }, icon(props.icon, 24)) : null,
      h("div", { className: "mp-info-body" }, h("div", { className: "mp-info-title" }, props.title), props.children ? h("div", { className: "mp-info-text" }, props.children) : null));
  }

  /* SettingMock: a picture of the one setting someone has to change in another app (Google Sheets' General access).
     Hidden from screen readers: the numbered steps beside it say the same in words. */
  function SettingMock(props) {
    return h("div", { className: cx("mp-setmock", props.className), "aria-hidden": "true" },
      h("div", { className: "mp-setmock-title" }, props.title),
      h("div", { className: "mp-setmock-row" },
        h("span", { className: "mp-setmock-icon" }, icon(props.icon || "public", 20)),
        h("span", { className: "mp-setmock-value" }, props.value),
        props.role ? h("span", { className: "mp-setmock-role" }, props.role, icon("arrow_drop_down", 18)) : null));
  }


  /* Sparkle: the four-point star of the Y2 look, in the text colour. Decorative. */
  var SPARKLE = "M50 0 C54 38 62 46 100 50 C62 54 54 62 50 100 C46 62 38 54 0 50 C38 46 46 38 50 0 Z";
  function Sparkle(props) {
    var size = props.size || 16;
    return h("svg", { className: cx("mp-sparkle", props.className), viewBox: "-4 -4 108 108", "aria-hidden": "true", style: { width: size, height: size } },
      h("path", { d: SPARKLE, fill: props.color || "currentColor" }));
  }

  /* Window: the Y2 frame around a photo, an illustration or a preview. The title is a lowercase file name
     (kopi_sore.jpg); the three keys are decoration. `credit` sits on the picture, bottom left. */
  function Window(props) {
    var bar = h("div", { className: "mp-window-bar", "aria-hidden": "true" },
      h("span", { className: "mp-window-title" }, props.title),
      h("span", { className: "mp-window-keys" }, h("span", null, "_"), h("span", null, "□"), h("span", null, "x")));
    var body = h("div", { className: "mp-window-body", style: { height: props.height || 188 } },
      props.src ? h("img", { src: props.src, alt: props.alt || "" }) : null,
      props.children,
      props.credit ? h("span", { className: "mp-window-credit" }, props.credit) : null);
    return h("figure", { className: cx("mp-window", props.className), style: Object.assign({ margin: 0 }, props.style || {}) }, bar, body);
  }

  /* Burst: a starburst sticker for a moment (free!, new!). Lowercase label, white or lime fill, tilted. */
  function Burst(props) {
    var n = 14, size = props.size || 78, pts = [];
    for (var i = 0; i < 2 * n; i++) {
      var r = i % 2 === 0 ? 48 : 38, a = Math.PI * i / n - Math.PI / 2;
      pts.push((50 + r * Math.cos(a)).toFixed(1) + "," + (50 + r * Math.sin(a)).toFixed(1));
    }
    return h("span", { className: cx("mp-burst", props.className), style: Object.assign({ width: size, height: size, transform: "rotate(" + (props.tilt == null ? -12 : props.tilt) + "deg)" }, props.style || {}) },
      h("svg", { viewBox: "0 0 100 100", "aria-hidden": "true" },
        h("polygon", { points: pts.join(" "), fill: props.fill || "#ffffff", stroke: "#141216", strokeWidth: 3, strokeLinejoin: "round" })),
      h("span", { className: "mp-burst-label" }, props.children));
  }

  /* Tag: a tilted mono label for a slogan or a status on a moment screen. `tone` light = white with ink. */
  function Tag(props) {
    return h("span", { className: cx("mp-tag", props.tone === "light" && "mp-tag-light", props.className) },
      props.sparkle === false ? null : h(Sparkle, { size: 14 }), props.children);
  }

  var api = { Button: Button, SaveToggle: SaveToggle, LineChip: LineChip, RouteSteps: RouteSteps, PlaceCard: PlaceCard, NavBar: NavBar, CodeInput: CodeInput, ErrorNote: ErrorNote, Sticker: Sticker, StickerTray: StickerTray, Toast: Toast, Switch: Switch, EtaCompare: EtaCompare, StepStrip: StepStrip, InfoCard: InfoCard, SettingMock: SettingMock, Window: Window, Burst: Burst, Tag: Tag, Sparkle: Sparkle };
  window.Mampir = window.Mampir || {};
  for (var k in api) window.Mampir[k] = api[k];
})();
