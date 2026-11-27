/* @ds-bundle: {"format":4,"namespace":"TRI","components":[{"name":"Button"},{"name":"Input"},{"name":"Radio"},{"name":"Checkbox"},{"name":"StatusPill"},{"name":"FilterChip"},{"name":"Toast"},{"name":"EventCard"},{"name":"AccordionCard"},{"name":"SearchBar"},{"name":"NavItem"},{"name":"BottomNav"}]} */
(function () {
  var React = window.React;
  var h = React.createElement;

  // Line icons (2px stroke) drawn to match the Figma set; replace with exported SVGs when available.
  var PATHS = {
    "arrow-left": "M19 12H5M11 18l-6-6 6-6",
    "arrow-right": "M5 12h14M13 6l6 6-6 6",
    check: "M5 12l5 5 9-10",
    close: "M6 6l12 12M18 6L6 18",
    alert: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8v5M12 16h.01",
    "chevron-down": "M6 9l6 6 6-6",
    clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2",
    search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4",
    filter: "M4 6h16M7 12h10M10 18h4",
    calendar: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
    pin: "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
    home: "M4 11l8-7 8 7v9h-5v-6H9v6H4z",
    users: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5.5a3 3 0 0 1 0 5.5M21 20c0-2.8-1.7-5.1-4-5.8",
    list: "M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01",
    activity: "M3 12h4l3-8 4 16 3-8h4",
    user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4.4 3.6-8 8-8s8 3.6 8 8",
    bike: "M6 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 15l4-7h5l3 7M10 8l2 7h0",
    run: "M14 4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM9 21l3-6 3 2v4M7 12l3-4 4 1 2 3h3M12 15l-2-4"
  };
  function Icon(props) {
    return h("svg", { className: "tri-ico" + (props.small ? " tri-ico-sm" : ""), viewBox: "0 0 24 24", "aria-hidden": "true" },
      h("path", { d: PATHS[props.name] || "" }));
  }

  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(" "); }

  function Button(p) {
    var variant = p.variant || "filled", size = p.size || "lg";
    var arrows = p.arrows !== false;
    return h("button", { type: p.type || "button", className: cx("tri-btn", "tri-btn--" + variant, "tri-btn--" + size, p.className), disabled: p.disabled, onClick: p.onClick },
      arrows && h(Icon, { name: "arrow-left", small: size !== "lg" }),
      h("span", null, p.children),
      arrows && h(Icon, { name: "arrow-right", small: size !== "lg" }));
  }

  // Four views from Figma: initial (label as placeholder), focus (label floats, red caret),
  // filled (label + value in light grey), error (red border, arrows, label and value).
  function Input(p) {
    var err = !!p.error;
    var f = React.useState(false), focused = f[0] || !!p.focused;
    var v = React.useState(p.defaultValue || ""), val = p.value !== undefined ? p.value : v[0];
    var filled = val !== "" && val != null;
    var floating = focused || filled;
    var state = err ? "error" : focused ? "focus" : filled ? "filled" : "initial";
    var hint = typeof p.error === "string" ? p.error : p.hint;
    return h("label", { className: cx("tri-field", "tri-field--" + state) },
      h("span", { className: cx("tri-input", "tri-input--" + state) },
        h(Icon, { name: "arrow-left" }),
        h("span", { className: "tri-input__body" },
          floating ? h("span", { className: "tri-input__label" }, p.label) : null,
          h("input", {
            value: val, placeholder: floating ? "" : p.label, autoFocus: p.autoFocus,
            "aria-invalid": err || undefined, "aria-label": p.label,
            onFocus: function () { f[1](true); }, onBlur: function () { f[1](false); },
            onChange: function (e) { if (p.value === undefined) v[1](e.target.value); if (p.onChange) p.onChange(e); }
          })),
        h(Icon, { name: "arrow-right" })),
      hint ? h("span", { className: "tri-field__hint" }, hint) : null);
  }

  function Radio(p) {
    return h("label", { className: "tri-choice" },
      h("input", { type: "radio", name: p.name, value: p.value, checked: p.checked, defaultChecked: p.defaultChecked, onChange: p.onChange }),
      p.children);
  }
  function Checkbox(p) {
    return h("label", { className: "tri-choice" },
      h("input", { type: "checkbox", checked: p.checked, defaultChecked: p.defaultChecked, onChange: p.onChange }),
      p.children);
  }

  function StatusPill(p) {
    var s = p.status || "active";
    return h("span", { className: cx("tri-pill", s === "inactive" && "tri-pill--inactive", p.selected && "tri-pill--selected") },
      h("span", { className: "tri-pill__dot" }), p.children, h(Icon, { name: "check", small: true }));
  }

  function FilterChip(p) {
    return h("button", { type: "button", className: "tri-filter", "aria-pressed": p.pressed ? "true" : "false", onClick: p.onClick },
      p.children || "Filtro", h(Icon, { name: "filter", small: true }));
  }

  // Optional action (a link with actionHref, else a button with onAction) and a close button.
  // Closing hides the toast unless `open` is controlled by the parent.
  function Toast(p) {
    var t = p.tone || "info";
    var o = React.useState(true), open = p.open !== undefined ? p.open : o[0];
    if (!open) return null;
    var dismissible = p.dismissible || !!p.onClose;
    function close() { if (p.open === undefined) o[1](false); if (p.onClose) p.onClose(); }
    var action = null;
    if (p.actionLabel) {
      action = p.actionHref
        ? h("a", { className: "tri-toast__action", href: p.actionHref, onClick: p.onAction }, p.actionLabel)
        : h("button", { type: "button", className: "tri-toast__action", onClick: p.onAction }, p.actionLabel);
    }
    return h("div", { role: t === "error" ? "alert" : "status", className: cx("tri-toast", "tri-toast--" + t) },
      h("span", { className: "tri-toast__status" }, h(Icon, { name: t === "error" ? "alert" : "check" })),
      h("div", { className: "tri-toast__body" },
        h("div", { className: "tri-toast__title" }, p.title),
        p.children ? h("div", { className: "tri-toast__text" }, p.children) : null,
        action),
      dismissible ? h("button", { type: "button", className: "tri-toast__close", "aria-label": p.closeLabel || "Cerrar", onClick: close },
        h(Icon, { name: "close", small: true })) : null);
  }

  function EventCard(p) {
    return h("article", { className: "tri-card" },
      h("div", { className: "tri-card__media" },
        p.image ? h("img", { src: p.image, alt: p.imageAlt || "" }) : null,
        p.distance ? h("span", { className: "tri-card__badge" }, p.distance) : null),
      h("h3", { className: "tri-card__title" }, p.title),
      p.date ? h("div", { className: "tri-card__meta" }, h(Icon, { name: "calendar", small: true }), p.date) : null,
      p.place ? h("div", { className: "tri-card__meta" }, h(Icon, { name: "pin", small: true }), p.place) : null,
      p.tags && p.tags.length ? h("div", { className: "tri-card__tags" }, p.tags.map(function (t) {
        return h("span", { className: "tri-tag", key: t }, h(Icon, { name: /bike|bici/i.test(t) ? "bike" : "run", small: true }), t);
      })) : null);
  }

  // Collapsible card: the header is one button (aria-expanded) with optional leading icon,
  // title, subtitle and a chevron that turns when open. Uncontrolled via defaultOpen,
  // controlled via open + onToggle.
  function AccordionCard(p) {
    var st = React.useState(!!p.defaultOpen);
    var open = p.open !== undefined ? p.open : st[0];
    var id = React.useId ? React.useId() : "tri-acc";
    function toggle() {
      if (p.disabled) return;
      if (p.open === undefined) st[1](!open);
      if (p.onToggle) p.onToggle(!open);
    }
    return h("section", { className: cx("tri-acc", open && "tri-acc--open", p.disabled && "tri-acc--disabled") },
      h("h3", { className: "tri-acc__heading" },
        h("button", { type: "button", className: "tri-acc__header", "aria-expanded": open ? "true" : "false", "aria-controls": id + "-panel", id: id + "-header", disabled: p.disabled, onClick: toggle },
          p.icon ? h("span", { className: "tri-acc__icon" }, h(Icon, { name: p.icon })) : null,
          h("span", { className: "tri-acc__titles" },
            h("span", { className: "tri-acc__title" }, p.title),
            p.subtitle ? h("span", { className: "tri-acc__subtitle" }, p.subtitle) : null),
          h("span", { className: "tri-acc__chevron" }, h(Icon, { name: "chevron-down" })))),
      h("div", { className: "tri-acc__panel", id: id + "-panel", role: "region", "aria-labelledby": id + "-header", hidden: open ? undefined : true },
        h("div", { className: "tri-acc__content" }, p.children)));
  }

  function SearchBar(p) {
    return h("label", { className: "tri-search" }, h(Icon, { name: "search" }),
      h("input", { type: "search", placeholder: p.placeholder || "Search", value: p.value, defaultValue: p.defaultValue, onChange: p.onChange, "aria-label": p.placeholder || "Search" }));
  }

  function NavItem(p) {
    return h("button", { type: "button", className: "tri-navitem", "aria-current": p.active ? "page" : undefined, onClick: p.onClick },
      h(Icon, { name: p.icon || "list" }), p.children);
  }

  // Controlled when `active` is passed (parent updates it from onChange);
  // otherwise keeps its own selection, starting at `defaultActive` or the first item.
  function useSelection(p, items) {
    var first = items.length ? items[0].label : undefined;
    var st = React.useState(p.defaultActive !== undefined ? p.defaultActive : first);
    var current = p.active !== undefined ? p.active : st[0];
    function select(it) {
      if (p.active === undefined) st[1](it.label);
      if (it.onClick) it.onClick();
      if (p.onChange) p.onChange(it.label);
    }
    return [current, select];
  }

  function BottomNav(p) {
    var items = p.items || [];
    var sel = useSelection(p, items);
    return h("nav", { className: "tri-bottomnav", "aria-label": p.label || "Principal" }, items.map(function (it) {
      return h("button", { type: "button", key: it.label, className: "tri-bottomnav__item", "aria-current": it.label === sel[0] ? "page" : undefined, onClick: function () { sel[1](it); } },
        h(Icon, { name: it.icon || "home" }), it.label);
    }));
  }

  // The desktop left bar: a list of NavItems with one selected at a time.
  function NavList(p) {
    var items = p.items || [];
    var sel = useSelection(p, items);
    return h("nav", { className: "tri-nav", "aria-label": p.label || "Menú" }, items.map(function (it) {
      return h(NavItem, { key: it.label, icon: it.icon, active: it.label === sel[0], onClick: function () { sel[1](it); } }, it.label);
    }));
  }

  window.TRI = { Button: Button, Input: Input, Radio: Radio, Checkbox: Checkbox, StatusPill: StatusPill, FilterChip: FilterChip, Toast: Toast, EventCard: EventCard, AccordionCard: AccordionCard, SearchBar: SearchBar, NavItem: NavItem, NavList: NavList, BottomNav: BottomNav, Icon: Icon };
})();
