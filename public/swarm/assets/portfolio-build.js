// Construction sequence adapted from Califa’s Swarm Site.
import { Je as React, x, Tc as createRoot } from "./react-runtime.js";
import { layerText, layerHref, chapterStarts } from "../portfolio-scene.js";
import { mobileScene, mobileChapters } from "../mobile-scene.js";
import { advanceWorkers, runCanvas, toolPosition } from "../workers.js";
const op = {
    arrow: [5, 3.5],
    dup: [5, 3.5],
    pen: [3, 3],
    "pen-add": [3, 3],
    "pen-close": [3, 3],
    cross: [12, 12],
    ibeam: [12, 12],
    ew: [12, 12],
    ns: [12, 12]
  },
  pi = "M4.6 3.9 C4.2 3.1 4.9 2.4 5.7 2.8 L20.6 9.4 C21.5 9.8 21.4 11.1 20.4 11.3 L13.9 12.9 C13.4 13 13 13.4 12.9 13.9 L11.3 20.4 C11.1 21.4 9.8 21.5 9.4 20.6 Z";
function sp({
  shape: e,
  color: t
}) {
  const n = {
    stroke: "#fff",
    strokeWidth: 1.5,
    strokeLinejoin: "round"
  };
  switch (e) {
    case "arrow":
      return x.jsx("path", {
        d: pi,
        fill: t,
        ...n
      });
    case "dup":
      return x.jsxs(x.Fragment, {
        children: [x.jsx("path", {
          d: pi,
          transform: "translate(4 3.5)",
          fill: "#fff",
          stroke: t,
          strokeWidth: 1.3,
          strokeLinejoin: "round"
        }), x.jsx("path", {
          d: pi,
          fill: t,
          ...n
        })]
      });
    case "pen":
    case "pen-add":
    case "pen-close":
      return x.jsxs(x.Fragment, {
        children: [x.jsx("path", {
          d: "M17.4 10.6 L20.6 13.8 L13.8 20.6 L10.6 17.4 Z",
          fill: t,
          ...n
        }), x.jsx("path", {
          d: "M3 3 L13.1 6.3 L17.4 10.6 L10.6 17.4 L6.3 13.1 Z",
          fill: t,
          ...n
        }), x.jsx("path", {
          d: "M3.6 3.6 L8.9 8.9",
          stroke: "#fff",
          strokeWidth: 1.2,
          strokeLinecap: "round"
        }), x.jsx("circle", {
          cx: 10.2,
          cy: 10.2,
          r: 1.75,
          fill: "none",
          stroke: "#fff",
          strokeWidth: 1.2
        }), e === "pen-add" && x.jsxs("g", {
          strokeLinecap: "round",
          children: [x.jsx("path", {
            d: "M23 19.5 V26.5 M19.5 23 H26.5",
            stroke: "#fff",
            strokeWidth: 3.4
          }), x.jsx("path", {
            d: "M23 19.5 V26.5 M19.5 23 H26.5",
            stroke: "#1E1E1E",
            strokeWidth: 1.3
          })]
        }), e === "pen-close" && x.jsxs(x.Fragment, {
          children: [x.jsx("circle", {
            cx: 23,
            cy: 23,
            r: 2.8,
            fill: "none",
            stroke: "#fff",
            strokeWidth: 3.2
          }), x.jsx("circle", {
            cx: 23,
            cy: 23,
            r: 2.8,
            fill: "none",
            stroke: "#1E1E1E",
            strokeWidth: 1.2
          })]
        })]
      });
    case "cross":
      return x.jsxs("g", {
        strokeLinecap: "round",
        children: [x.jsx("path", {
          d: "M12 3.5 V20.5 M3.5 12 H20.5",
          stroke: "#fff",
          strokeWidth: 3.6
        }), x.jsx("path", {
          d: "M12 3.5 V20.5 M3.5 12 H20.5",
          stroke: t,
          strokeWidth: 1.5
        })]
      });
    case "ibeam":
      {
        const r = "M8.5 4.5 H10.5 Q12 4.5 12 6 Q12 4.5 13.5 4.5 H15.5 M12 6 V18 M8.5 19.5 H10.5 Q12 19.5 12 18 Q12 19.5 13.5 19.5 H15.5";
        return x.jsxs("g", {
          fill: "none",
          strokeLinecap: "round",
          children: [x.jsx("path", {
            d: r,
            stroke: "#fff",
            strokeWidth: 3.6
          }), x.jsx("path", {
            d: r,
            stroke: t,
            strokeWidth: 1.5
          })]
        });
      }
    case "ew":
    case "ns":
      return x.jsx("path", {
        d: "M2.5 12 L7 7.5 V10.4 H17 V7.5 L21.5 12 L17 16.5 V13.6 H7 V16.5 Z",
        transform: e === "ns" ? "rotate(90 12 12)" : void 0,
        fill: t,
        ...n
      });
  }
}
function Cursor({
  c: e,
  X: t,
  Y: n
}) {
  const [r, l] = op[e.shape],
    i = 1 - e.press * .12;
  return x.jsx("div", {
    className: "cursor",
    "data-task": e.task.id,
    style: {
      transform: `translate(${t}px, ${n}px)`
    },
    children: x.jsx("svg", {
      width: 28,
      height: 28,
      viewBox: "0 0 28 28",
      style: {
        transform: `translate(${-r}px, ${-l}px) rotate(${e.angle}deg) scale(${i * .78})`,
        transformOrigin: `${r}px ${l}px`
      },
      children: x.jsx(sp, {
        shape: e.shape,
        color: e.color
      })
    })
  });
}
const Jt = document.createElement("canvas").getContext("2d"),
  fu = new Map(),
  Lc = e => e.font === "mono" ? '"JetBrains Mono", ui-monospace, monospace' : "Inter, system-ui, sans-serif",
  dn = (e, t = e.size) => Math.round(t * e.lh);
function br(e, t, n, r) {
  const l = `${e}|${t.font}|${t.weight}|${n}|${t.ls ?? 0}|${r ?? -1}`,
    i = fu.get(l);
  if (i) return i;
  Jt.font = `${t.weight} ${n}px ${Lc(t)}`, Jt.letterSpacing = `${(t.ls ?? 0) * n}px`;
  const o = [];
  for (const a of e.split(`
`)) {
    if (r == null || t.pre) {
      o.push(Jt.measureText(a).width);
      continue;
    }
    const p = a.split(" ");
    let m = "";
    for (const c of p) {
      const h = m ? m + " " + c : c;
      m && Jt.measureText(h).width > r ? (o.push(Jt.measureText(m).width), m = c) : m = h;
    }
    o.push(Jt.measureText(m).width);
  }
  const s = r ?? Math.max(0, ...o),
    u = {
      w: Math.ceil(s),
      h: o.length * dn(t, n),
      lines: o
    };
  return fu.set(l, u), u;
}
let artboardWidth = window.innerWidth < 760 ? 390 : 1280;
const ue = 80,
  In = 1200,
  Bn = -1e4,
  Wn = 1e4,
  Z = ue + 36,
  O = {
    ink: "#121417",
    muted: "#62666D",
    line: "#D7DADE",
    accent: "#4C5BD4",
    card: "#FFFFFF",
    code: "#131518"
  },
  he = (e, t, n, r = O.ink, l = 0) => ({
    font: "sans",
    size: e,
    weight: t,
    lh: n,
    color: r,
    ls: l
  }),
  lt = (e, t = O.muted, n = 400, r = {}) => ({
    font: "mono",
    size: e,
    weight: n,
    lh: 1.45,
    color: t,
    ...r
  }),
  R = {
    h1: he(64, 600, 1.02, O.ink, -.035),
    h2: he(40, 600, 1.08, O.ink, -.03),
    h3: he(21, 600, 1.25, O.ink, -.012),
    lead: he(19, 400, 1.5, O.muted, -.005),
    body: he(15.5, 400, 1.55, O.muted),
    item: he(14.5, 450, 1.4, O.ink),
    nav: he(14, 500, 1.4, O.ink),
    btn: he(14.5, 600, 1.4, "#FFFFFF"),
    btnDark: he(14.5, 600, 1.4, O.ink),
    logo: he(19, 650, 1.3, "#43474E", -.025),
    brand: he(18, 650, 1.3, O.ink, -.02),
    stat: he(52, 600, 1, O.ink, -.04),
    price: he(44, 600, 1.05, O.ink, -.035),
    code: lt(13.5, "#E0E2E5", 400, {
      lh: 1.7,
      code: !0,
      pre: !0
    }),
    codeDim: lt(12, "#81868D"),
    nodeName: lt(13, O.ink, 500),
    nodeWhite: lt(14, "#FFFFFF", 500),
    small: lt(12, O.muted)
  },
  zc = [{
    d: "M8 124 L48 16 L70 16 L112 124 L89 124 L59 43 L30 124 Z",
    anchors: [[8, 124], [48, 16], [70, 16], [112, 124], [89, 124], [59, 43], [30, 124]]
  }, {
    d: "M42 88 L78 88 L85 105 L35 105 Z",
    anchors: [[42, 88], [78, 88], [85, 105], [35, 105]]
  }];
// Measure the finished labels in the same CSS and font used by the animated text.
function navigationPositions(width) {
  const compact = width === 390;
  const row = document.createElement("div");
  row.style.cssText = "position:fixed;left:0;top:0;visibility:hidden;pointer-events:none;display:inline-flex;width:max-content";
  row.style.gap = compact ? "16px" : "32px";
  const ids = compact ? ["nav0", "nav0~1", "nav0~2"] : ["nav0", "nav0~1", "nav0~2", "nav0~3"];
  for (const id of ids) {
    const label = document.createElement("span");
    label.className = "el-text";
    label.style.position = "static";
    label.style.font = `${R.nav.weight} ${R.nav.size}px ${Lc(R.nav)}`;
    label.textContent = layerText(id, "");
    row.append(label);
  }
  document.body.append(row);
  const bounds = row.getBoundingClientRect();
  const left = compact ? width - 18 - bounds.width : 540;
  const positions = [...row.children].map(label => left + label.getBoundingClientRect().left - bounds.left);
  row.remove();
  return positions;
}

function createScene(e) {
  const elements = [],
    tasks = [],
    groups = [],
    byId = new Map();
  let i = [];
  const o = S => (elements.push(S), byId.set(S.id, S), S),
    s = (S, C, z, $ = i) => (tasks.push({
      id: S,
      y: C,
      spec: z,
      deps: $
    }), S);
  function path(S, C, z = {}) {
    return o({
      kind: "path",
      id: S,
      v: 0,
      vis: !1,
      dx: 0,
      dy: 0,
      pts: C,
      closed: !!z.closed,
      stroke: z.stroke ?? O.line,
      sw: z.sw ?? 1,
      fill: z.fill,
      d: z.d,
      tf: z.tf,
      add: z.add ?? !0,
      placed: 0,
      shut: !1,
      edit: !1,
      owner: null,
      fillOn: !1
    }), s("p:" + S, Math.min(...C.map($ => $.y)), {
      type: "path",
      el: S
    }, z.deps ?? []);
  }
  function rect(S, C, z, $, W, X = {}) {
    return o({
      kind: "rect",
      id: S,
      v: 0,
      vis: !1,
      dx: 0,
      dy: 0,
      x: C,
      y: z,
      w: $,
      h: W,
      r: X.r ?? 0,
      fill: X.fill ?? O.card,
      stroke: X.stroke,
      draw: null,
      styled: !1
    }), s("r:" + S, z, {
      type: "rect",
      el: S
    }, X.deps ?? []);
  }
  function textLayer(S, C, z, $, W, X = {}) {
    $ = layerText(S, $);
    const te = W.upper ? $.toUpperCase() : $;
    return o({
      kind: "text",
      id: S,
      v: 0,
      vis: !1,
      dx: 0,
      dy: 0,
      x: C,
      y: z,
      w: X.w,
      align: X.align ?? "left",
      text: te,
      shown: "",
      st: W,
      size: W.size,
      editing: !1,
      selAll: !1,
      dyn: X.dyn
    }), s("t:" + S, z, {
      type: "text",
      el: S,
      snap: X.snap,
      grow: X.grow
    }, X.deps ?? []);
  }
  function guide(S, C, z, $) {
    return o({
      kind: "guide",
      id: S,
      v: 0,
      vis: !1,
      dx: 0,
      dy: 0,
      axis: C,
      pos: z,
      cur: z,
      op: 1,
      flash: 0,
      dragging: !1
    }), s("g:" + S, $, {
      type: "guide",
      el: S
    }, []);
  }
  function duplicate(S, C, z) {
    const $ = {
        id: S,
        ids: C,
        copies: []
      },
      W = tasks.filter(te => "el" in te.spec && C.includes(te.spec.el)).map(te => te.id),
      X = [];
    z.forEach((te, Me) => {
      var D;
      const Ae = [];
      let _ = 0;
      for (const H of C) {
        const U = byId.get(H),
          pt = `${H}~${Me + 1}`;
        if (Ae.push(pt), U.kind === "text") {
          const edited = layerText(pt, te.edits[_]);
          const et = U.st.upper ? edited?.toUpperCase() : edited;
          o({
            ...U,
            id: pt,
            x: U.x + te.dx,
            y: U.y + te.dy,
            text: et ?? U.text
          }), _++;
        } else U.kind === "rect" && o({
          ...U,
          id: pt,
          x: U.x + te.dx,
          y: U.y + te.dy
        });
      }
      $.copies.push({
        dx: te.dx,
        dy: te.dy,
        ids: Ae
      });
      const j = Math.min(...Ae.map(H => byId.get(H).y));
      X.push(s(`d:${S}:${Me}`, j, {
        type: "dup",
        group: S,
        k: Me
      }, W));
    }), $.copies.forEach((te, copyIndex) => te.ids.forEach((Me, Ae) => {
      const _ = byId.get(Me),
        j = byId.get(C[Ae]);
      _.kind === "text" && j.kind === "text" && _.text !== j.text && s("e:" + Me, _.y, {
        type: "edit",
        el: Me
      }, [X[copyIndex]]);
    })), groups.push($);
  }
  const navX = navigationPositions(artboardWidth);
  if (artboardWidth === 390) return mobileScene({
    navX,
    text: textLayer,
    rect: rect,
    path: path,
    guide: guide,
    duplicate: duplicate,
    styles: R,
    elements: elements,
    tasks: tasks,
    groups: groups,
    count: e
  });
  function section(S, C, z, $ = !1) {
    i = [];
    const W = $ ? [Wn, Bn] : [Bn, Wn];
    path("rule-" + S, [{
      x: W[0],
      y: z
    }, {
      x: W[1],
      y: z
    }]), path("left-" + S, [{
      x: ue,
      y: C
    }, {
      x: ue,
      y: z
    }]), path("right-" + S, [{
      x: In,
      y: z
    }, {
      x: In,
      y: C
    }]);
  }
  const verticalRule = (S, C, z, $, W) => path(S, [{
      x: C,
      y: z
    }, {
      x: C,
      y: $
    }], {
      deps: W
    }),
    horizontalRule = (S, C, z = Bn, $ = Wn, W) => path(S, [{
      x: z,
      y: C
    }, {
      x: $,
      y: C
    }], {
      deps: W
    }),
    textWidth = (S, C) => br(S, C, C.size).w,
    mark = (S, C, z, $) => {
      const W = {
        x: C,
        y: z,
        s: $ / 140
      };
      zc.forEach((X, te) => path(`${S}${te}`, X.anchors.map(([Me, Ae]) => ({
        x: C + Me * W.s,
        y: z + Ae * W.s
      })), {
        closed: !0,
        stroke: O.ink,
        fill: O.ink,
        add: !1,
        d: X.d,
        tf: W
      }));
    };
  i = [];
  const f = elements.length;
  path("rule-top", [{
    x: Bn,
    y: 24
  }, {
    x: Wn,
    y: 24
  }], {
    add: !1
  }), section("nav", 24, 88, !0), mark("mark", ue + 24, 45, 22), textLayer("brand", ue + 52, 44, "", R.brand), textLayer("nav0", navX[0], 46, "", R.nav),
  duplicate("nav", ["nav0"], navX.slice(1).map(x => ({ dx: x - navX[0], dy: 0, edits: [] }))),
  verticalRule("nav-div", In - 176, 24, 88), rect("nav-btn", In - 156, 36, 136, 40, {
    r: 8,
    fill: O.ink
  }), textLayer("nav-btn-t", In - 156, 46, "", R.btn, {
    w: 136,
    align: "center",
    deps: ["r:nav-btn"]
  }), elements.slice(f).forEach(S => S.sticky = !0), section("hero", 88, 660), verticalRule("hero-div", 740, 88, 660), guide("g-hero", "x", Z, 120), guide("g-hero-r", "x", 776, 120), textLayer("h-title", Z, 192, "", R.h1, {
    w: 580,
    snap: "g-hero",
    grow: !0
  }), textLayer("h-lead", Z, 356, "", R.lead, {
    w: 500,
    snap: "g-hero"
  }), rect("h-btn1", Z, 488, 184, 48, {
    r: 8,
    fill: O.ink
  }), textLayer("h-btn1-t", Z, 501, "", R.btn, {
    w: 184,
    align: "center",
    deps: ["r:h-btn1"]
  }), rect("h-btn2", Z + 196, 488, 156, 48, {
    r: 8,
    fill: O.card,
    stroke: O.line
  }), textLayer("h-btn2-t", Z + 196, 501, "", R.btnDark, {
    w: 156,
    align: "center",
    deps: ["r:h-btn2"]
  }), rect("g-disp", 776, 162, 388, 64, {
    r: 10,
    fill: O.ink
  }), textLayer("g-disp-t", 800, 172, "", R.nodeWhite, {
    deps: ["r:g-disp"]
  }), textLayer("g-disp-s", 800, 194, "", lt(12, "#8F949B"), {
    deps: ["r:g-disp"]
  });
  const y = path("g-stem", [{
    x: 970,
    y: 226
  }, {
    x: 970,
    y: 258
  }], {
    stroke: "#9DA2A9",
    deps: ["r:g-disp"]
  });
  path("g-bus", [{
    x: 866,
    y: 290
  }, {
    x: 866,
    y: 258
  }, {
    x: 1074,
    y: 258
  }, {
    x: 1074,
    y: 290
  }], {
    stroke: "#9DA2A9",
    deps: [y]
  }), rect("w0", 776, 290, 180, 64, {
    r: 10,
    fill: O.card,
    stroke: O.line
  }), textLayer("w0-n", 796, 301, "", R.nodeName, {
    deps: ["r:w0"]
  }), textLayer("w0-s", 796, 323, "", lt(12, O.accent), {
    deps: ["r:w0"]
  }), duplicate("workers", ["w0", "w0-n", "w0-s"], [{
    dx: 208,
    dy: 0,
    edits: []
  }, {
    dx: 0,
    dy: 104,
    edits: []
  }, {
    dx: 208,
    dy: 104,
    edits: []
  }]), path("g-l1", [{
    x: 866,
    y: 354
  }, {
    x: 866,
    y: 394
  }], {
    stroke: "#9DA2A9",
    deps: ["d:workers:2"]
  }), path("g-l2", [{
    x: 1074,
    y: 354
  }, {
    x: 1074,
    y: 394
  }], {
    stroke: "#9DA2A9",
    deps: ["d:workers:2"]
  }), rect("g-track", 776, 540, 388, 6, {
    r: 3,
    fill: "#E1E3E6"
  }), rect("g-fill", 776, 540, 252, 6, {
    r: 3,
    fill: O.accent,
    deps: ["r:g-track"]
  }), textLayer("g-stat", 776, 562, "", R.small, {
    snap: "g-hero-r"
  }), section("logos", 660, 772, !0), textLayer("l-label", Z, 699, "", R.small, {
    w: 230
  });
  for (let S = 0; S < 5; S++) verticalRule("l-div" + S, 360 + S * 168, 660, 772);
  textLayer("logo0", 388, 703, "", R.logo), duplicate("logos", ["logo0"], Array.from({
    length: 4
  }, (S, C) => ({
    dx: 168 * (C + 1),
    dy: 0,
    edits: []
  }))), section("experience", 772, 1412, !0), guide("g-price", "x", Z, 792), guide("g-price-r", "x", 760, 792), guide("g-plan", "x", 144, 992), textLayer("$-title", Z, 846, "", R.h2, {
    w: 520,
    snap: "g-price",
    grow: !0
  }), textLayer("$-lead", 760, 862, "", R.body, {
    w: 380,
    snap: "g-price-r"
  });
  const M = [rect("pc", 116, 982, 330, 398, {
    r: 14,
    fill: O.card,
    stroke: O.line
  })];
  textLayer("pc-name", 144, 1010, "", he(16, 600, 1.3), {
    deps: M,
    snap: "g-plan"
  }), textLayer("pc-price", 144, 1044, "", R.price, {
    deps: M,
    snap: "g-plan"
  }), textLayer("pc-per", 144, 1098, "", R.small, {
    deps: M
  }), textLayer("pc-desc", 144, 1132, "", R.body, {
    w: 274,
    deps: M,
    snap: "g-plan"
  }), rect("pc-rule", 144, 1202, 274, 1, {
    fill: O.line,
    deps: M
  }), textLayer("pc-f1", 144, 1220, "", R.item, {
    deps: M
  }), textLayer("pc-f2", 144, 1248, "", R.item, {
    deps: M
  }), textLayer("pc-f3", 144, 1276, "", R.item, {
    deps: M
  }), rect("pc-btn", 144, 1308, 274, 44, {
    r: 8,
    fill: O.ink,
    deps: M
  }), textLayer("pc-btn-t", 144, 1319, "", R.btn, {
    w: 274,
    align: "center",
    deps: ["r:pc-btn"]
  }), duplicate("plans", ["pc", "pc-name", "pc-price", "pc-per", "pc-desc", "pc-rule", "pc-f1", "pc-f2", "pc-f3", "pc-btn", "pc-btn-t"], [{
    dx: 355,
    dy: 0,
    edits: []
  }, {
    dx: 710,
    dy: 0,
    edits: []
  }]);
  section("fhead", 1412, 1600), guide("g-feat", "x", Z, 1430), guide("g-feat-r", "x", 760, 1430), textLayer("f-title", Z, 1474, "", R.h2, {
    w: 580,
    snap: "g-feat",
    grow: !0
  }), textLayer("f-lead", 760, 1480, "", R.body, {
    w: 380,
    snap: "g-feat-r"
  }), section("fgrid", 1600, 2080, !0), horizontalRule("f-mid", 1840), verticalRule("f-v1", 453, 1600, 2080), verticalRule("f-v2", 826, 1600, 2080), guide("g-cell", "x", ue + 36, 1615), guide("g-cell-y", "y", 1640, 1615), textLayer("fc-title", ue + 36, 1640, "", R.h3, {
    snap: "g-cell-y"
  }), textLayer("fc-type", ue + 36, 1676, "", he(16, 600, 1.3, O.ink), { w: 296, snap: "g-cell" }), textLayer("fc-body", ue + 36, 1730, "", R.body, {
    w: 296,
    snap: "g-cell"
  }), duplicate("features", ["fc-title", "fc-type", "fc-body"], [{
    dx: 373,
    dy: 0,
    edits: []
  }, {
    dx: 746,
    dy: 0,
    edits: []
  }, {
    dx: 0,
    dy: 240,
    edits: []
  }, {
    dx: 373,
    dy: 240,
    edits: []
  }, {
    dx: 746,
    dy: 240,
    edits: []
  }]), section("code", 2080, 2560), verticalRule("c-div", 600, 2080, 2560), guide("g-code", "x", Z, 2100), guide("g-code-y", "y", 2412, 2240), textLayer("c-title", Z, 2162, "", R.h2, {
    w: 440,
    snap: "g-code",
    grow: !0
  }), textLayer("c-body", Z, 2270, "", R.body, {
    w: 400,
    snap: "g-code"
  }), textLayer("c-link", Z, 2412, "", lt(13, O.ink, 500), {
    snap: "g-code-y"
  });
  const g = rect("c-win", 640, 2128, 520, 384, {
    r: 12,
    fill: O.code
  });
  for (let S = 0; S < 3; S++) rect("c-dot" + S, 664 + S * 18, 2147, 10, 10, {
    r: 5,
    fill: "#30343A",
    deps: [g]
  });
  textLayer("c-file", 1136 - textWidth("rolecall", R.codeDim), 2143, "", R.codeDim, {
    deps: [g]
  }), path("c-sep", [{
    x: 640,
    y: 2176
  }, {
    x: 1160,
    y: 2176
  }], {
    stroke: "#25282D",
    deps: [g]
  }), rect("rolecall-screen", 647, 2182, 506, 316, { r: 6, fill: O.card, deps: [g] }), section("stats", 2560, 2760, !0);
  for (const S of [360, 640, 920]) verticalRule("s-div" + S, S, 2560, 2760);
  guide("g-stats", "y", 2600, 2570), guide("g-stats-x", "x", ue + 36, 2570), textLayer("st-n", ue + 36, 2600, "", R.stat, {
    snap: "g-stats"
  }), textLayer("st-l", ue + 36, 2668, "", R.body, {
    w: 220,
    snap: "g-stats-x"
  }), duplicate("stats", ["st-n", "st-l"], [{
    dx: 280,
    dy: 0,
    edits: []
  }, {
    dx: 560,
    dy: 0,
    edits: []
  }, {
    dx: 840,
    dy: 0,
    edits: []
  }]), section("steps", 2760, 3280), guide("g-steps", "x", Z, 2780), guide("g-steps-c", "x", ue + 36, 2970), textLayer("p-title", Z, 2834, "", R.h2, {
    w: 640,
    snap: "g-steps",
    grow: !0
  });
  const N = horizontalRule("p-mid", 2960);
  verticalRule("p-v1", 453, 2960, 3280, [N]), verticalRule("p-v2", 826, 2960, 3280, [N]), textLayer("ps-t", ue + 36, 3004, "", he(26, 600, 1.2, O.ink, -.02), {
    snap: "g-steps-c"
  }), textLayer("ps-b", ue + 36, 3044, "", R.body, {
    w: 296,
    snap: "g-steps-c"
  }), duplicate("steps", ["ps-t", "ps-b"], [{
    dx: 373,
    dy: 0,
    edits: []
  }, {
    dx: 746,
    dy: 0,
    edits: []
  }]);
  return section("cta", 3280, 3690), verticalRule("cta-div", 800, 3280, 3690), guide("g-cta", "x", Z, 3300), guide("g-cta-r", "x", 840, 3300), textLayer("x-title", Z, 3352, "", R.h1, {
    w: 560,
    snap: "g-cta",
    grow: !0
  }), textLayer("x-lead", Z, 3506, "", R.lead, {
    w: 460,
    snap: "g-cta"
  }), rect("x-btn", Z, 3596, 184, 48, {
    r: 8,
    fill: O.ink
  }), textLayer("x-btn-t", Z, 3609, "", R.btn, {
    w: 184,
    align: "center",
    deps: ["r:x-btn"]
  }), rect("linkedin-btn", Z + 196, 3596, 156, 48, {
    r: 8,
    fill: O.card,
    stroke: O.line
  }), textLayer("linkedin-btn-t", Z + 196, 3609, "", R.btnDark, {
    w: 156,
    align: "center",
    deps: ["r:linkedin-btn"]
  }), textLayer("x-count", 840, 3352, "", lt(13, O.accent, 500), {
    w: 320,
    snap: "g-cta-r",
    dyn: () => `${e()} cursors have worked on this page.`
  }), textLayer("x-note", 840, 3414, "", R.body, {
    w: 320,
    snap: "g-cta-r"
  }), section("footer", 3690, 3970, !0), guide("g-foot", "x", 560, 3700), mark("fmark", ue + 36, 3735, 22), textLayer("f-brand", ue + 62, 3734, "", R.brand), textLayer("f-copy", ue + 36, 3916, "", R.small), textLayer("fc-h", 560, 3738, "", he(14.5, 600, 1.4, O.ink), {
    snap: "g-foot"
  }), textLayer("fc-1", 560, 3772, "", R.item, {
    snap: "g-foot"
  }), textLayer("fc-2", 560, 3802, "", R.item), textLayer("fc-3", 560, 3832, "", R.item), duplicate("fcols", ["fc-h", "fc-1", "fc-2", "fc-3"], [{
    dx: 200,
    dy: 0,
    edits: []
  }, {
    dx: 400,
    dy: 0,
    edits: []
  }]), {
    els: elements,
    tasks: tasks,
    groups: groups,
    height: 4060
  };
}
const pu = ["#F24E1E", "#A259FF", "#1ABCFE", "#0ACF83", "#FF7262", "#FFC700", "#9747FF", "#E8467C", "#14AE5C", "#0D99FF", "#FF8A00", "#00B5CE"],
  cp = 24,
  fp = 20,
  F = (e, t) => e + Math.random() * (t - e),
  Ur = (e, t, n) => Math.max(t, Math.min(n, e)),
  yu = e => e < .5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2,
  hp = e => 1 - Math.pow(1 - e, 3),
  B = e => {
    e.v++;
  };
class BuildEngine {
  constructor() {
    this.els = new Map(), this.list = [], this.tasks = [], this.byTask = new Map(), this.groups = new Map(), this.cursors = [], this.vp = {
      scrollY: 0,
      vh: 800,
      vw: 1280,
      s: 1,
      left: 0
    }, this.started = !1, this.frontier = 0, this.vel = 0, this.tempo = 1, this.time = 0, this.rulers = {
      want: 0,
      t: 0,
      lastNeed: -10
    }, this.lastScroll = 0, this.nextId = 0, this.spawnCooldown = 0, this.mouse = null, this.guideDeps = new Map(), this.retiredWorkers = 0;
    const t = createScene(() => this.cursors.filter(n => n.worked).length + this.retiredWorkers);
    this.height = t.height;
    for (const n of t.els) this.els.set(n.id, n), this.list.push(n);
    for (const n of t.tasks) {
      const r = {
        ...n,
        state: "wait",
        doneAt: 0
      };
      if (this.tasks.push(r), this.byTask.set(n.id, r), n.spec.type === "text" && n.spec.snap) {
        const l = this.guideDeps.get(n.spec.snap) ?? [];
        l.push(r), this.guideDeps.set(n.spec.snap, l);
      }
    }
    for (const n of t.groups) this.groups.set(n.id, n);
  }
  refreshNavigation(width) {
    const positions = navigationPositions(width);
    const copies = this.groups.get("nav")?.copies;
    positions.forEach((x, index) => {
      const layer = this.els.get(index ? "nav0~" + index : "nav0");
      layer.x = x;
      layer.v++;
      if (copies && index) copies[index - 1].dx = x - positions[0];
    });
  }
  makeCursor(x, y) {
    const id = this.nextId++;
    return {
      id,
      x,
      y,
      color: pu[id % pu.length],
      shape: "arrow",
      press: 0,
      task: null,
      gen: null,
      ov: null,
      worked: false,
      sticky: false,
      angle: 0
    };
  }
  get viewTop() {
    return this.vp.scrollY / this.vp.s;
  }
  get viewBot() {
    return (this.vp.scrollY + this.vp.vh) / this.vp.s;
  }
  get stick() {
    return Math.max(0, this.viewTop + fp * this.rulers.t / this.vp.s - cp);
  }
  isSticky(t) {
    var l;
    const n = t.spec,
      r = n.type === "dup" ? this.groups.get(n.group).ids[0] : n.el;
    return !!((l = this.els.get(r)) != null && l.sticky);
  }
  fromViewport(t, n) {
    return {
      x: (t - this.vp.left) / this.vp.s,
      y: (this.vp.scrollY + n) / this.vp.s
    };
  }
  start() {
    this.started = true;
  }
  bounds(t) {
    var n, r;
    if (t.kind === "text") {
      const l = br(t.shown || " ", t.st, t.size, t.w);
      return {
        x: t.x + t.dx,
        y: t.y + t.dy,
        w: t.w ?? Math.max(l.w, 2),
        h: Math.max(l.h, dn(t.st, t.size))
      };
    }
    if (t.kind === "rect") return {
      x: t.x + t.dx,
      y: t.y + t.dy,
      w: ((n = t.draw) == null ? void 0 : n.w) ?? t.w,
      h: ((r = t.draw) == null ? void 0 : r.h) ?? t.h
    };
    if (t.kind === "path") {
      const l = t.pts.map(o => o.x),
        i = t.pts.map(o => o.y);
      return {
        x: Math.min(...l),
        y: Math.min(...i),
        w: Math.max(...l) - Math.min(...l),
        h: Math.max(...i) - Math.min(...i)
      };
    }
    return {
      x: t.pos,
      y: 0,
      w: 0,
      h: 0
    };
  }
  unionBounds(t) {
    const n = t.map(i => this.bounds(this.els.get(i))),
      r = Math.min(...n.map(i => i.x)),
      l = Math.min(...n.map(i => i.y));
    return {
      x: r,
      y: l,
      w: Math.max(...n.map(i => i.x + i.w)) - r,
      h: Math.max(...n.map(i => i.y + i.h)) - l
    };
  }
  textUnderline(t) {
    const n = br(t.shown || " ", t.st, t.size, t.w),
      r = this.bounds(t),
      l = n.lines[0] ?? 0;
    return {
      x: t.align === "center" && t.w ? r.x + (t.w - l) / 2 : r.x,
      y: r.y + dn(t.st, t.size) * .5 + t.size * .42,
      w: l,
      h: 0
    };
  }
  selection(t, n = {}) {
    const r = this.bounds(t);
    return {
      t: "box",
      b: r,
      handles: !0,
      badge: `${Math.round(r.w)} × ${Math.round(r.h)}`,
      rulerLines: !0,
      underline: t.kind === "text" ? this.textUnderline(t) : void 0,
      ...n
    };
  }
  setScroll(t) {
    this.vp.scrollY = t, t > 4 && this.start();
  }
  step(t) {
    t = Math.min(t, .05), this.time += t;
    const n = this.vp.s,
      r = Math.abs(this.vp.scrollY - this.lastScroll) / n / Math.max(t, .001);
    this.lastScroll = this.vp.scrollY, this.vel = Math.max(this.vel * Math.exp(-t * 1.2), this.vel * .7 + r * .3), this.started && (this.frontier = Math.max(this.frontier, this.viewBot));
    const l = this.started ? this.available() : [];
    this.tempo = Ur(1.75 + this.vel / 1100 + l.length / Math.max(1, this.cursors.length) * .35, 1.75, 3.6), this.rulers.want > 0 && (this.rulers.lastNeed = this.time);
    const o = this.time - this.rulers.lastNeed < .7 ? 1 : 0;
    this.rulers.t += (o - this.rulers.t) * Math.min(1, t * 10), Math.abs(o - this.rulers.t) < .002 && (this.rulers.t = o);
    for (const a of this.list) {
      if (a.kind !== "guide" || !a.vis) continue;
      a.flash > 0 && (a.flash = Math.max(0, a.flash - t * 1.5), B(a));
      const p = this.guideDeps.get(a.id) ?? [];
      if (!a.dragging && p.every(m => m.state === "done")) {
        const m = Math.max(...p.map(c => c.doneAt));
        this.time - m > 1.2 && a.op > 0 && (a.op = Math.max(0, a.op - t * 1.2), B(a));
      }
    }
    advanceWorkers(this, l, t);
  }
  available() {
    const t = [];
    for (const n of this.tasks) n.state !== "wait" || n.y > this.frontier || n.deps.every(r => {
      var l;
      return ((l = this.byTask.get(r)) == null ? void 0 : l.state) === "done";
    }) && t.push(n);
    return t;
  }
  pick(t, n) {
    let r = null,
      l = 1 / 0;
    const i = this.viewTop - 40,
      o = this.viewBot;
    for (const s of n) {
      const u = s.y >= i && s.y <= o ? 0 : s.y < i ? 1 : 2,
        a = u * 1e6 + (u === 1 ? i - s.y : s.y) * .6 + Math.abs(s.y - t.y) * .4;
      a < l && (l = a, r = s);
    }
    return r;
  }
  *wait(t) {
    let n = 0;
    for (; n < t;) n += (yield) * this.tempo;
  }
  *moveTo(t, n, r = {}) {
    var h, v, w;
    const l = typeof n == "function" ? n : () => n,
      i = t.x,
      o = t.y,
      s = l(),
      u = Math.hypot(s.x - i, s.y - o);
    if (u < .5) {
      t.x = s.x, t.y = s.y, (h = r.onStep) == null || h.call(r);
      return;
    }
    const a = Ur(.12 + Math.sqrt(u) * .021, .14, .9) / (r.speed ?? 1),
      p = (r.bend ?? (Math.random() < .5 ? -1 : 1) * F(.04, .14)) * Math.min(u, 600);
    let m = 0;
    for (; m < a;) {
      m += (yield) * this.tempo;
      const T = Math.min(1, m / a),
        d = r.drag || T < .15 ? yu(T) : hp(T),
        f = l(),
        y = f.x - i,
        g = f.y - o,
        E = Math.hypot(y, g) || 1,
        N = Math.sin(Math.PI * d) * p;
      t.x = i + y * d + -g / E * N, t.y = o + g * d + y / E * N, (v = r.onStep) == null || v.call(r);
    }
    const c = l();
    t.x = c.x, t.y = c.y, (w = r.onStep) == null || w.call(r);
  }
  *click(t) {
    t.press = 1, yield* this.wait(.07);
  }
  *type(t, n, r = !1) {
    for (let l = 0; l < n.length; l++) {
      l === 0 && r && (t.shown = ""), t.shown += n[l], t.selAll = !1, B(t);
      let i = F(.012, .04);
      n[l] === " " && (i += F(0, .03)), n[l] === `
` && (i += .1), Math.random() < .025 && (i += F(.08, .2)), yield* this.wait(i);
    }
  }
  run(t, n) {
    const r = n.spec;
    switch (r.type) {
      case "path":
        return this.drawPath(t, this.els.get(r.el));
      case "rect":
        return this.drawRect(t, this.els.get(r.el));
      case "text":
        return this.drawText(t, this.els.get(r.el), r.snap ? this.els.get(r.snap) : null, !!r.grow);
      case "guide":
        return this.dragGuide(t, this.els.get(r.el));
      case "dup":
        return this.duplicate(t, this.groups.get(r.group), r.k);
      case "edit":
        return this.editText(t, this.els.get(r.el));
    }
  }
  anchor(t) {
    return t.x <= Bn ? () => ({
      x: this.fromViewport(6, 0).x,
      y: t.y
    }) : t.x >= Wn ? () => ({
      x: this.fromViewport(this.vp.vw - 6, 0).x,
      y: t.y
    }) : t;
  }
  *drawPath(t, n) {
    if (n.d) return yield* this.drawLogo(t, n);
    t.shape = n.add ? "pen-add" : "pen", yield* this.moveTo(t, this.anchor(n.pts[0])), yield* this.click(t), n.vis = !0, n.edit = !0, n.placed = 1, n.owner = t.id, B(n), t.shape = "pen";
    for (let r = 1; r < n.pts.length; r++) yield* this.moveTo(t, this.anchor(n.pts[r]), {
      bend: F(-.03, .03)
    }), yield* this.click(t), n.placed = r + 1, B(n), yield* this.wait(F(.04, .12));
    n.closed && (t.shape = "pen-close", yield* this.moveTo(t, n.pts[0], {
      bend: F(-.03, .03)
    }), yield* this.click(t), n.shut = !0, B(n)), n.owner = null, B(n), t.shape = "pen", yield* this.moveTo(t, {
      x: t.x + F(14, 30),
      y: t.y + F(10, 24)
    }, {
      speed: 1.4
    }), yield* this.wait(.3), n.edit = !1, n.fill && (n.fillOn = !0), B(n);
  }
  *drawLogo(t, n) {
    t.shape = "pen", yield* this.moveTo(t, this.anchor(n.pts[0])), n.vis = !0, n.placed = 1, B(n);
    for (let r = 1; r <= n.pts.length; r++) yield* this.moveTo(t, n.pts[r % n.pts.length], {
      speed: 1.6
    }), n.placed = r + 1, B(n);
    n.shut = !0, n.fillOn = !0, B(n), yield* this.moveTo(t, {
      x: t.x + F(14, 30),
      y: t.y + F(10, 24)
    }, {
      speed: 1.4
    });
  }
  *drawRect(t, n) {
    t.shape = "cross", yield* this.moveTo(t, {
      x: n.x,
      y: n.y
    }), t.press = 1, n.vis = !0, n.draw = {
      w: 0,
      h: 0
    }, B(n), t.ov = () => [this.selection(n)], yield* this.moveTo(t, {
      x: n.x + n.w,
      y: n.y + n.h
    }, {
      speed: .75,
      drag: !0,
      bend: 0,
      onStep: () => {
        n.draw = {
          w: Math.max(0, t.x - n.x),
          h: Math.max(0, t.y - n.y)
        }, B(n);
      }
    }), n.draw = null, B(n), t.shape = "arrow", yield* this.wait(F(.18, .3)), n.styled = !0, B(n), yield* this.wait(.35), t.ov = null;
  }
  *drawText(t, n, r, l) {
    n.dyn && (n.text = n.dyn()), r && (r.axis === "x" ? (n.dx = F(28, 64), n.dy = F(-8, 8)) : (n.dx = F(-8, 8), n.dy = F(18, 34) * (Math.random() < .5 ? -1 : 1))), l && (n.size = 18);
    const i = n.x + n.dx,
      o = n.y + n.dy;
    if (t.shape = "cross", yield* this.moveTo(t, {
      x: i,
      y: o
    }), n.w == null) yield* this.click(t), n.vis = !0, n.editing = !0, B(n);else {
      t.press = 1;
      const s = {
          kind: "rect",
          id: "",
          v: 0,
          vis: !0,
          dx: 0,
          dy: 0,
          x: i,
          y: o,
          w: 0,
          h: 0,
          r: 0,
          fill: "",
          draw: null,
          styled: !0
        },
        u = dn(n.st, n.size);
      t.ov = () => [this.selection(s)], yield* this.moveTo(t, {
        x: i + n.w,
        y: o + u
      }, {
        speed: .9,
        drag: !0,
        bend: 0,
        onStep: () => {
          s.w = Math.max(0, t.x - i), s.h = Math.max(0, t.y - o);
        }
      }), n.vis = !0, n.editing = !0, B(n);
    }
    if (t.shape = "ibeam", t.ov = () => [{
      t: "box",
      b: this.bounds(n)
    }], yield* this.moveTo(t, {
      x: t.x + F(-30, 10),
      y: t.y + F(10, 30)
    }, {
      speed: 1.5
    }), yield* this.type(n, n.text), yield* this.wait(.12), n.editing = !1, B(n), t.shape = "arrow", t.ov = () => [this.selection(n)], l) {
      const s = [24, 32, 40, 48, 56, 64, 72].filter(u => u < n.st.size);
      for (const u of [...s, n.st.size]) yield* this.wait(.06), n.size = u, B(n);
      yield* this.wait(.15);
    }
    if (r) {
      const s = this.byTask.get("g:" + r.id);
      for (; s.state !== "done";) yield;
      const u = this.bounds(n),
        a = {
          x: u.x + Math.min(u.w * .4, 60) + F(-6, 6),
          y: u.y + Math.min(u.h * .5, 22)
        };
      yield* this.moveTo(t, a), t.press = 1;
      const p = {
          x: a.x - n.dx,
          y: a.y - n.dy
        },
        m = {
          x: p.x + (r.axis === "x" ? -F(2, 5) : F(-6, 6)),
          y: p.y + (r.axis === "y" ? -F(2, 5) : F(-3, 3))
        },
        c = () => {
          let h = t.x - p.x,
            v = t.y - p.y;
          r.axis === "x" && Math.abs(h) < 9 && (h !== 0 && n.dx !== 0 && (r.flash = 1), h = 0), r.axis === "y" && Math.abs(v) < 9 && (v !== 0 && n.dy !== 0 && (r.flash = 1), v = 0), n.dx = h, n.dy = v, B(n), B(r);
        };
      yield* this.moveTo(t, m, {
        speed: .6,
        drag: !0,
        onStep: c
      }), yield* this.wait(.1), yield* this.moveTo(t, p, {
        speed: 2,
        onStep: c
      }), n.dx = 0, n.dy = 0, B(n), yield* this.wait(.25);
    } else yield* this.wait(.2);
    t.ov = null;
  }
  *dragGuide(t, n) {
    this.rulers.want++;
    try {
      const r = F(-.15, .15),
        l = () => n.axis === "x" ? this.fromViewport(10, this.vp.vh * (.45 + r)) : this.fromViewport(this.vp.left + (n.pos > 0 ? 400 : 300) * this.vp.s + r * 200, 10);
      for (t.shape = "arrow", yield* this.moveTo(t, l); this.rulers.t < .95;) yield;
      yield* this.moveTo(t, l, {
        speed: 3
      }), t.press = 1, t.shape = n.axis === "x" ? "ew" : "ns", n.vis = !0, n.dragging = !0, n.op = 1;
      const i = () => {
        n.cur = n.axis === "x" ? t.x : t.y, B(n);
      };
      i();
      const o = () => {
        const s = l();
        return n.axis === "x" ? {
          x: n.pos,
          y: s.y + 40
        } : {
          x: s.x + 30,
          y: n.pos
        };
      };
      yield* this.moveTo(t, o, {
        speed: .55,
        drag: !0,
        onStep: i
      }), n.cur = n.pos, n.dragging = !1, B(n), t.shape = "arrow", yield* this.wait(.25);
    } finally {
      this.rulers.want--;
    }
  }
  *duplicate(t, n, r) {
    const l = n.copies[r],
      i = [{
        dx: 0,
        dy: 0,
        ids: n.ids
      }, ...n.copies.filter((c, h) => {
        var v;
        return ((v = this.byTask.get(`d:${n.id}:${h}`)) == null ? void 0 : v.state) === "done";
      })];
    let o = i[0];
    for (const c of i) Math.hypot(c.dx - l.dx, c.dy - l.dy) < Math.hypot(o.dx - l.dx, o.dy - l.dy) && (o = c);
    const s = this.unionBounds(o.ids);
    t.shape = "arrow";
    const u = {
      x: s.x + Math.min(s.w * .45, 70) + F(-8, 8),
      y: s.y + Math.min(s.h * .45, 30) + F(-4, 4)
    };
    yield* this.moveTo(t, u), yield* this.click(t), t.ov = () => [{
      t: "box",
      b: s,
      handles: !0,
      badge: `${Math.round(s.w)} × ${Math.round(s.h)}`
    }], yield* this.wait(F(.15, .3)), t.shape = "dup", yield* this.wait(.12), t.press = 1;
    const a = o.dx - l.dx,
      p = o.dy - l.dy;
    l.ids.forEach((c, h) => {
      const v = this.els.get(c),
        w = this.els.get(n.ids[h]);
      v.vis = !0, v.dx = a, v.dy = p, v.kind === "text" && w.kind === "text" && (v.shown = w.text), v.kind === "rect" && (v.styled = !0), B(v);
    });
    const m = {
      x: u.x - a,
      y: u.y - p
    };
    t.ov = () => {
      const c = this.unionBounds(l.ids),
        h = [{
          t: "box",
          b: s,
          color: "red"
        }, {
          t: "box",
          b: c,
          color: "red"
        }],
        v = this.spacing(s, c);
      return v && h.push(v), h;
    }, yield* this.moveTo(t, m, {
      speed: .6,
      drag: !0,
      onStep: () => {
        l.ids.forEach(c => {
          const h = this.els.get(c);
          h.dx = t.x - m.x, h.dy = t.y - m.y, B(h);
        });
      }
    }), yield* this.wait(.1), t.shape = "arrow", t.ov = () => {
      const c = this.unionBounds(l.ids);
      return [{
        t: "box",
        b: c,
        handles: !0,
        badge: `${Math.round(c.w)} × ${Math.round(c.h)}`
      }];
    }, yield* this.wait(.35);
  }
  spacing(t, n) {
    const r = Math.min(t.y + t.h, n.y + n.h) - Math.max(t.y, n.y),
      l = Math.min(t.x + t.w, n.x + n.w) - Math.max(t.x, n.x);
    if (r > 0) {
      const i = Math.max(t.y, n.y) + r / 2,
        [o, s] = t.x < n.x ? [t, n] : [n, t],
        u = s.x - (o.x + o.w);
      if (u > 0) return {
        t: "measure",
        a: {
          x: o.x + o.w,
          y: i
        },
        b: {
          x: s.x,
          y: i
        },
        label: String(Math.round(u))
      };
    } else if (l > 0) {
      const i = Math.max(t.x, n.x) + l / 2,
        [o, s] = t.y < n.y ? [t, n] : [n, t],
        u = s.y - (o.y + o.h);
      if (u > 0) return {
        t: "measure",
        a: {
          x: i,
          y: o.y + o.h
        },
        b: {
          x: i,
          y: s.y
        },
        label: String(Math.round(u))
      };
    }
    return null;
  }
  *editText(t, n) {
    t.shape = "arrow";
    const r = this.bounds(n),
      i = br(n.shown, n.st, n.size, n.w).lines[0] ?? r.w,
      o = n.align === "center" && n.w ? r.x + (n.w - i) / 2 : r.x;
    yield* this.moveTo(t, {
      x: o + Math.min(i * .5, 50) + F(-5, 5),
      y: r.y + dn(n.st, n.size) * .55
    }), yield* this.click(t), yield* this.wait(.08), yield* this.click(t), n.editing = !0, n.selAll = !0, B(n), t.shape = "ibeam", t.ov = () => [{
      t: "box",
      b: this.bounds(n)
    }], yield* this.wait(F(.2, .35)), yield* this.type(n, n.text, !0), yield* this.wait(.12), n.editing = !1, B(n), t.shape = "arrow", t.ov = () => [this.selection(n)], yield* this.wait(.3);
  }
}
const qt = "#0D99FF",
  rt = "#F24822",
  Be = 20,
  hi = 24,
  mu = 64;
function mp(e) {
  if (e.trimStart().startsWith("#")) return x.jsx("span", {
    style: {
      color: "#6B7078"
    },
    children: e
  });
  const t = [],
    n = /([A-Za-z_]+)(?=:)|([{}:,])|([^{}:,A-Za-z_]+|[A-Za-z_]+)/g;
  let r,
    l = 0,
    i = !0;
  for (; r = n.exec(e);) r[1] ? (t.push(x.jsx("span", {
    style: {
      color: i ? "#8FC9D6" : "#AEB6EE"
    },
    children: r[1]
  }, l++)), i = !1) : r[2] ? t.push(x.jsx("span", {
    style: {
      color: "#81868D"
    },
    children: r[2]
  }, l++)) : t.push(r[3]);
  return t;
}
const vp = React.memo(({
    el: e
  }) => {
    if (!e.vis) return null;
    const t = e.st,
      n = e.selAll ? x.jsx("span", {
        className: "text-sel",
        children: e.shown
      }) : t.code ? mp(e.shown) : e.shown;
    const href = layerHref(e.id),
      heading = e.id === "h-title" ? "h1" : e.id.endsWith("-title") && !e.id.startsWith("fc-") ? "h2" : null;
    return x.jsxs(href ? "a" : heading ?? "div", {
      href,
      "aria-label": href ? e.text : void 0,
      "data-layer": e.id,
      className: "el-text",
      style: {
        left: e.x + e.dx,
        top: e.y + e.dy,
        width: e.w,
        whiteSpace: e.w != null && !t.pre ? "pre-wrap" : "pre",
        fontFamily: Lc(t),
        fontSize: e.size,
        fontWeight: t.weight,
        lineHeight: `${dn(t, e.size)}px`,
        letterSpacing: `${t.ls ?? 0}em`,
        color: t.color,
        textAlign: e.align
      },
      children: [n, e.editing && !e.selAll && x.jsx("span", {
        className: "caret",
        style: {
          height: e.size * 1.15
        }
      })]
    });
  }, (e, t) => e.v === t.v),
  gp = React.memo(({
    el: e
  }) => {
    var r, l;
    if (!e.vis) return null;
    const t = ((r = e.draw) == null ? void 0 : r.w) ?? e.w,
      n = ((l = e.draw) == null ? void 0 : l.h) ?? e.h;
    return x.jsx("div", {
      "data-shape": e.styled ? e.id : undefined,
      className: "el-rect",
      style: {
        left: e.x + e.dx,
        top: e.y + e.dy,
        width: t,
        height: n,
        background: e.styled ? e.fill : "#D9D9D9",
        borderRadius: e.styled ? e.r : 0,
        boxShadow: e.styled && e.stroke ? `inset 0 0 0 1px ${e.stroke}` : "none"
      }
    });
  }, (e, t) => e.v === t.v),
  wp = React.memo(({
    el: e
  }) => {
    if (!e.vis || e.placed === 0) return null;
    if (e.d && e.tf) {
      const r = Math.min(1, (e.placed - 1) / e.pts.length);
      return x.jsx("path", {
        d: e.d,
        transform: `translate(${e.tf.x} ${e.tf.y}) scale(${e.tf.s})`,
        pathLength: 1,
        strokeDasharray: "1 1",
        strokeDashoffset: 1 - r,
        stroke: e.stroke,
        strokeWidth: 1.2 / e.tf.s,
        fill: e.fill,
        fillOpacity: e.fillOn ? 1 : 0,
        style: {
          transition: "fill-opacity 220ms ease, stroke-dashoffset 120ms linear"
        }
      });
    }
    const n = e.pts.slice(0, e.placed).map((r, l) => `${l ? "L" : "M"}${r.x} ${r.y}`).join(" ") + (e.shut ? " Z" : "");
    return x.jsx("path", {
      d: n,
      stroke: e.stroke,
      strokeWidth: e.sw,
      fill: e.fill ?? "none",
      fillOpacity: e.fillOn ? 1 : 0,
      style: {
        transition: "fill-opacity 220ms ease"
      },
      vectorEffect: "non-scaling-stroke",
      strokeLinejoin: "miter",
      strokeLinecap: "square"
    });
  }, (e, t) => e.v === t.v);
function jc({
  els: e,
  height: t
}) {
  return x.jsxs(x.Fragment, {
    children: [e.map(n => n.kind === "rect" ? x.jsx(gp, {
      el: n,
      v: n.v
    }, n.id) : null), x.jsx("svg", {
      className: "paths",
      width: artboardWidth,
      height: t,
      children: e.map(n => n.kind === "path" ? x.jsx(wp, {
        el: n,
        v: n.v
      }, n.id) : null)
    }), e.map(n => n.kind === "text" ? x.jsx(vp, {
      el: n,
      v: n.v
    }, n.id) : null)]
  });
}
function Canvas({
  engine: e
}) {
  const {
      s: t,
      left: n
    } = e.vp,
    r = e.list.filter(l => !l.sticky);
  return x.jsx("div", {
    className: "canvas",
    style: {
      width: artboardWidth,
      height: e.height,
      transform: `translateX(${n}px) scale(${t})`
    },
    children: x.jsx(jc, {
      els: r,
      height: e.height
    })
  });
}
function Header({
  engine: e
}) {
  const {
      s: t,
      left: n
    } = e.vp,
    r = e.list.filter(i => i.sticky),
    l = r.some(i => i.vis);
  if (!r.length) return null;
  return x.jsxs("div", {
    className: "nav-sticky",
    style: {
      marginTop: hi * t,
      height: mu * t,
      top: Be * e.rulers.t
    },
    children: [l && x.jsx("div", {
      className: "nav-backdrop"
    }), x.jsx("div", {
      className: "nav-canvas",
      style: {
        width: artboardWidth,
        transform: `translateX(${n}px) scale(${t}) translateY(${-hi}px)`
      },
      children: x.jsx(jc, {
        els: r,
        height: hi + mu + 30
      })
    })]
  });
}
function EditorOverlay({
  engine: e
}) {
  const {
      s: t,
      left: n,
      vw: r,
      scrollY: l
    } = e.vp,
    i = c => n + c * t,
    o = c => c * t,
    s = e.height * t,
    u = [],
    a = [];
  let p = 0;
  for (const c of e.list) {
    if (c.kind === "guide" && c.vis && c.op > 0) {
      const h = c.flash > 0 ? `drop-shadow(0 0 ${2 + c.flash * 3}px ${rt})` : void 0,
        v = 1 + c.flash;
      u.push(c.axis === "x" ? x.jsx("line", {
        x1: i(c.cur),
        x2: i(c.cur),
        y1: 0,
        y2: s,
        stroke: rt,
        strokeWidth: v,
        opacity: c.op,
        style: {
          filter: h
        }
      }, p++) : x.jsx("line", {
        x1: 0,
        x2: r,
        y1: o(c.cur),
        y2: o(c.cur),
        stroke: rt,
        strokeWidth: v,
        opacity: c.op,
        style: {
          filter: h
        }
      }, p++));
    }
    if (c.kind === "path" && c.edit) {
      const h = c.sticky ? e.stick : 0,
        v = c.pts.slice(0, c.placed).map(d => ({
          x: i(d.x),
          y: o(d.y + h)
        })),
        w = c.owner != null ? e.cursors.find(d => d.id === c.owner) : null,
        T = [...v, ...(w ? [{
          x: i(w.x),
          y: o(w.y + h)
        }] : [])];
      u.push(x.jsx("polyline", {
        points: T.map(d => `${d.x},${d.y}`).join(" ") + (c.shut ? ` ${v[0].x},${v[0].y}` : ""),
        fill: "none",
        stroke: qt,
        strokeWidth: 1.5
      }, p++)), v.forEach(d => u.push(x.jsx("circle", {
        cx: d.x,
        cy: d.y,
        r: 3.6,
        fill: "#fff",
        stroke: qt,
        strokeWidth: 1.5
      }, p++)));
    }
  }
  const m = e.rulers.t;
  for (const c of e.cursors) {
    if (!c.ov) continue;
    const h = v => (v + (c.sticky ? e.stick : 0)) * t;
    for (const v of c.ov()) if (v.t === "box") {
      const w = i(v.b.x),
        T = h(v.b.y),
        d = v.b.w * t,
        f = v.b.h * t,
        y = v.color === "red" ? rt : qt;
      if (u.push(x.jsx("rect", {
        x: w,
        y: T,
        width: d,
        height: f,
        fill: "none",
        stroke: y,
        strokeWidth: 1
      }, p++)), v.underline && v.underline.w > 0) {
        const g = v.underline;
        u.push(x.jsx("line", {
          x1: i(g.x),
          x2: i(g.x + g.w),
          y1: h(g.y),
          y2: h(g.y),
          stroke: qt,
          strokeWidth: 1.5
        }, p++));
      }
      if (v.rulerLines && m > .05 && u.push(x.jsxs("g", {
        stroke: qt,
        strokeWidth: 1,
        strokeDasharray: "2 2",
        opacity: m,
        children: [x.jsx("line", {
          x1: Be,
          x2: w,
          y1: T + f / 2,
          y2: T + f / 2
        }), x.jsx("line", {
          x1: w + d / 2,
          x2: w + d / 2,
          y1: l + Be,
          y2: T
        })]
      }, p++)), v.handles) for (const [g, E] of [[w, T], [w + d, T], [w, T + f], [w + d, T + f]]) u.push(x.jsx("rect", {
        x: g - 3.5,
        y: E - 3.5,
        width: 7,
        height: 7,
        fill: "#fff",
        stroke: qt,
        strokeWidth: 1
      }, p++));
      v.badge && d > 0 && a.push(x.jsx("div", {
        className: "badge",
        style: {
          left: w + d / 2,
          top: T + f + 8,
          background: y
        },
        children: v.badge
      }, p++));
    } else {
      const w = {
          x: i(v.a.x),
          y: h(v.a.y)
        },
        T = {
          x: i(v.b.x),
          y: h(v.b.y)
        };
      u.push(x.jsx("line", {
        x1: w.x,
        y1: w.y,
        x2: T.x,
        y2: T.y,
        stroke: rt,
        strokeWidth: 1
      }, p++));
      const d = w.y === T.y;
      a.push(x.jsx("div", {
        className: "badge",
        style: {
          left: d ? (w.x + T.x) / 2 : w.x + 18,
          top: d ? w.y + 8 : (w.y + T.y) / 2 - 9,
          background: rt
        },
        children: v.label
      }, p++));
    }
  }
  return x.jsxs("div", {
    className: "overlay",
    style: {
      height: s
    },
    children: [x.jsx("svg", {
      width: r,
      height: s,
      children: u
    }), a]
  });
}
function WorkerLayer({
  engine: e
}) {
  const {
    s: t,
    left: n
  } = e.vp;
  return x.jsx("div", {
    className: "cursors",
    style: {
      height: e.height * t
    },
    children: e.cursors.map(r => x.jsx(Cursor, {
      c: r,
      ...toolPosition(e, r)
    }, r.id))
  });
}
function Rulers({
  engine: e
}) {
  const t = e.rulers.t;
  if (t <= .001) return null;
  const {
      s: n,
      left: r,
      vw: l,
      vh: i,
      scrollY: o
    } = e.vp,
    s = n > .6 ? 100 : n > .3 ? 200 : 500,
    u = [],
    a = [],
    p = Math.floor(-r / n / s) * s;
  for (let c = p; r + c * n < l; c += s / 2) {
    const h = r + c * n,
      v = c % s === 0;
    u.push(x.jsx("line", {
      x1: h,
      x2: h,
      y1: v ? 13 : 16,
      y2: Be,
      stroke: "#5E5E5E"
    }, "t" + c)), v && u.push(x.jsx("text", {
      x: h + 3,
      y: 11,
      className: "rtext",
      children: c
    }, "l" + c));
  }
  const m = Math.floor(o / n / s) * s;
  for (let c = m; c * n - o < i; c += s / 2) {
    const h = c * n - o,
      v = c % s === 0;
    a.push(x.jsx("line", {
      y1: h,
      y2: h,
      x1: v ? 13 : 16,
      x2: Be,
      stroke: "#5E5E5E"
    }, "t" + c)), v && a.push(x.jsx("text", {
      x: 11,
      y: h - 3,
      className: "rtext",
      transform: `rotate(-90 11 ${h - 3})`,
      children: c
    }, "l" + c));
  }
  for (const c of e.cursors) if (c.ov) for (const h of c.ov()) {
    if (h.t !== "box" || !h.handles) continue;
    const v = r + h.b.x * n,
      w = r + (h.b.x + h.b.w) * n,
      T = h.b.y * n - o,
      d = (h.b.y + h.b.h) * n - o;
    u.unshift(x.jsx("rect", {
      x: v,
      y: 0,
      width: w - v,
      height: Be,
      fill: "rgba(13,153,255,0.22)"
    }, "s" + c.id)), u.push(x.jsx("text", {
      x: v + 3,
      y: 11,
      className: "rtext rsel",
      children: Math.round(h.b.x)
    }, "sa" + c.id)), a.unshift(x.jsx("rect", {
      y: T,
      x: 0,
      height: d - T,
      width: Be,
      fill: "rgba(13,153,255,0.22)"
    }, "s" + c.id));
  }
  for (const c of e.list) if (!(c.kind !== "guide" || !c.dragging)) if (c.axis === "x") {
    const h = r + c.cur * n;
    u.push(x.jsx("line", {
      x1: h,
      x2: h,
      y1: 0,
      y2: Be,
      stroke: rt
    }, "g" + c.id)), u.push(x.jsx("text", {
      x: h + 4,
      y: 11,
      className: "rtext",
      fill: rt,
      children: Math.round(c.cur)
    }, "gl" + c.id));
  } else {
    const h = c.cur * n - o;
    a.push(x.jsx("line", {
      y1: h,
      y2: h,
      x1: 0,
      x2: Be,
      stroke: rt
    }, "g" + c.id));
  }
  return x.jsxs(x.Fragment, {
    children: [x.jsx("div", {
      className: "ruler ruler-top",
      style: {
        transform: `translateY(${(t - 1) * 100}%)`
      },
      children: x.jsx("svg", {
        width: l,
        height: Be,
        children: u
      })
    }), x.jsx("div", {
      className: "ruler ruler-left",
      style: {
        transform: `translateX(${(t - 1) * 100}%)`
      },
      children: x.jsx("svg", {
        width: Be,
        height: i,
        children: a
      })
    }), x.jsx("div", {
      className: "ruler-corner",
      style: {
        opacity: t
      }
    })]
  });
}
function App() {
  const [e, t] = React.useState(null),
    [, n] = React.useState(0);
  return React.useEffect(() => {
    "scrollRestoration" in history && (history.scrollRestoration = "manual"), window.scrollTo(0, 0);
    const query = window.matchMedia("(max-width: 759px)");
    let mounted = true;
    const install = () => {
      if (mounted) {
        artboardWidth = query.matches ? 390 : 1280;
        t(new BuildEngine());
      }
    };
    query.addEventListener("change", install);
    const fonts = ["400 16px Inter", "500 14px Inter", "600 16px Inter", '400 16px "JetBrains Mono"'];
    Promise.race([Promise.allSettled(fonts.map(f => document.fonts.load(f))), new Promise(resolve => setTimeout(resolve, 500))]).then(install);
    return () => {
      mounted = false;
      query.removeEventListener("change", install);
    };
  }, []), React.useEffect(() => {
    if (!e) return;
    window.swarm = e;
    return runCanvas(e, artboardWidth, () => n(c => c + 1));
  }, [e]), e ? x.jsxs(x.Fragment, {
    children: [x.jsxs("div", {
      className: "page",
      style: {
        height: e.height * e.vp.s
      },
      children: [...Object.entries({ ...(artboardWidth === 390 ? mobileChapters : chapterStarts), ...Object.fromEntries(e.list.filter(el => /^fc-title(~\d+)?$/.test(el.id)).map(el => ["#project-" + layerHref(el.id).split("/").pop(), el.y - 12])) }).map(([hash, y]) => x.jsx("span", {
        id: hash.slice(1),
        style: {
          position: "absolute",
          top: y * e.vp.s,
          scrollMarginTop: 90 * e.vp.s
        }
      }, hash)), x.jsx(Header, {
        engine: e
      }), x.jsx(Canvas, {
        engine: e
      }), x.jsx("div", {
        className: "intro-logo" + (e.started ? " gone" : ""),
        "aria-hidden": !0,
        children: x.jsx("svg", {
          viewBox: "0 0 120 140",
          width: 60,
          height: 70,
          children: zc.map((r, l) => x.jsx("path", {
            d: r.d,
            fill: O.line
          }, l))
        })
      }), x.jsx(EditorOverlay, {
        engine: e
      }), x.jsx(WorkerLayer, {
        engine: e
      })]
    }), x.jsx(Rulers, {
      engine: e
    })]
  }) : null;
}
createRoot(document.getElementById("root")).render(x.jsx(React.StrictMode, {
  children: x.jsx(App, {})
}));
