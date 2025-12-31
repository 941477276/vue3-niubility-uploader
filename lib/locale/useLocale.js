import Re from "./lang/zh-CN";
var L, re;
function Ie() {
  if (re) return L;
  re = 1;
  var e = function(a) {
    return t(a) && !n(a);
  };
  function t(u) {
    return !!u && typeof u == "object";
  }
  function n(u) {
    var a = Object.prototype.toString.call(u);
    return a === "[object RegExp]" || a === "[object Date]" || o(u);
  }
  var r = typeof Symbol == "function" && Symbol.for, s = r ? /* @__PURE__ */ Symbol.for("react.element") : 60103;
  function o(u) {
    return u.$$typeof === s;
  }
  function l(u) {
    return Array.isArray(u) ? [] : {};
  }
  function i(u, a) {
    return a.clone !== !1 && a.isMergeableObject(u) ? y(l(u), u, a) : u;
  }
  function p(u, a, d) {
    return u.concat(a).map(function(O) {
      return i(O, d);
    });
  }
  function _(u, a) {
    if (!a.customMerge)
      return y;
    var d = a.customMerge(u);
    return typeof d == "function" ? d : y;
  }
  function E(u) {
    return Object.getOwnPropertySymbols ? Object.getOwnPropertySymbols(u).filter(function(a) {
      return Object.propertyIsEnumerable.call(u, a);
    }) : [];
  }
  function c(u) {
    return Object.keys(u).concat(E(u));
  }
  function f(u, a) {
    try {
      return a in u;
    } catch {
      return !1;
    }
  }
  function h(u, a) {
    return f(u, a) && !(Object.hasOwnProperty.call(u, a) && Object.propertyIsEnumerable.call(u, a));
  }
  function g(u, a, d) {
    var O = {};
    return d.isMergeableObject(u) && c(u).forEach(function(m) {
      O[m] = i(u[m], d);
    }), c(a).forEach(function(m) {
      h(u, m) || (f(u, m) && d.isMergeableObject(a[m]) ? O[m] = _(m, d)(u[m], a[m], d) : O[m] = i(a[m], d));
    }), O;
  }
  function y(u, a, d) {
    d = d || {}, d.arrayMerge = d.arrayMerge || p, d.isMergeableObject = d.isMergeableObject || e, d.cloneUnlessOtherwiseSpecified = i;
    var O = Array.isArray(a), m = Array.isArray(u), Ce = O === m;
    return Ce ? O ? d.arrayMerge(u, a, d) : g(u, a, d) : i(a, d);
  }
  y.all = function(a, d) {
    if (!Array.isArray(a))
      throw new Error("first argument should be an array");
    return a.reduce(function(O, m) {
      return y(O, m, d);
    }, {});
  };
  var Ve = y;
  return L = Ve, L;
}
Ie();
const Te = Object.prototype.hasOwnProperty;
function xe(e, t) {
  return Te.call(e, t);
}
const De = /(%|)\{([0-9a-zA-Z_]+)\}/g;
function Ae() {
  function e(t, ...n) {
    return n.length === 1 && typeof n[0] == "object" && (n = n[0]), (!n || !n.hasOwnProperty) && (n = {}), t.replace(De, (r, s, o, l) => {
      let i;
      return t[l - 1] === "{" && t[l + r.length] === "}" ? o : (i = xe(n, o) ? n[o] : null, i ?? "");
    });
  }
  return e;
}
const Fe = Ae();
let je = Re, Me = function() {
  return null;
};
const ke = function(e, t) {
  let n = Me.apply(this, arguments);
  if (n != null) return n;
  const r = e.split(".");
  let s = je;
  for (let o = 0, l = r.length; o < l; o++) {
    const i = r[o];
    if (n = s[i], o === l - 1) return Fe(n || "", t);
    if (!n) return "";
    s = n;
  }
  return "";
};
const Y = process.env.NODE_ENV !== "production" ? Object.freeze({}) : {};
process.env.NODE_ENV !== "production" && Object.freeze([]);
const ce = () => {
}, Pe = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), H = Object.assign, N = Array.isArray, T = (e) => typeof e == "function", V = (e) => typeof e == "string", $e = (e) => typeof e == "symbol", C = (e) => e !== null && typeof e == "object";
let oe;
const z = () => oe || (oe = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Q(e) {
  if (N(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const r = e[n], s = V(r) ? ze(r) : Q(r);
      if (s)
        for (const o in s)
          t[o] = s[o];
    }
    return t;
  } else if (V(e) || C(e))
    return e;
}
const ve = /;(?![^(]*\))/g, Ue = /:([^]+)/, He = /\/\*[^]*?\*\//g;
function ze(e) {
  const t = {};
  return e.replace(He, "").split(ve).forEach((n) => {
    if (n) {
      const r = n.split(Ue);
      r.length > 1 && (t[r[0].trim()] = r[1].trim());
    }
  }), t;
}
function X(e) {
  let t = "";
  if (V(e))
    t = e;
  else if (N(e))
    for (let n = 0; n < e.length; n++) {
      const r = X(e[n]);
      r && (t += r + " ");
    }
  else if (C(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
process.env.NODE_ENV;
process.env.NODE_ENV;
process.env.NODE_ENV;
new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter($e)
);
function ie(e) {
  return B(e) ? ie(e.__v_raw) : !!(e && e.__v_isReactive);
}
function B(e) {
  return !!(e && e.__v_isReadonly);
}
function q(e) {
  return !!(e && e.__v_isShallow);
}
function G(e) {
  return e ? !!e.__v_raw : !1;
}
function R(e) {
  const t = e && e.__v_raw;
  return t ? R(t) : e;
}
function ee(e) {
  return e ? e.__v_isRef === !0 : !1;
}
const I = [];
function Le(e) {
  I.push(e);
}
function qe() {
  I.pop();
}
let J = !1;
function F(e, ...t) {
  if (J) return;
  J = !0;
  const n = I.length ? I[I.length - 1].component : null, r = n && n.appContext.config.warnHandler, s = Je();
  if (r)
    te(
      r,
      n,
      11,
      [
        // eslint-disable-next-line no-restricted-syntax
        e + t.map((o) => {
          var l, i;
          return (i = (l = o.toString) == null ? void 0 : l.call(o)) != null ? i : JSON.stringify(o);
        }).join(""),
        n && n.proxy,
        s.map(
          ({ vnode: o }) => `at <${we(n, o.type)}>`
        ).join(`
`),
        s
      ]
    );
  else {
    const o = [`[Vue warn]: ${e}`, ...t];
    s.length && o.push(`
`, ...Ke(s)), console.warn(...o);
  }
  J = !1;
}
function Je() {
  let e = I[I.length - 1];
  if (!e)
    return [];
  const t = [];
  for (; e; ) {
    const n = t[0];
    n && n.vnode === e ? n.recurseCount++ : t.push({
      vnode: e,
      recurseCount: 0
    });
    const r = e.component && e.component.parent;
    e = r && r.vnode;
  }
  return t;
}
function Ke(e) {
  const t = [];
  return e.forEach((n, r) => {
    t.push(...r === 0 ? [] : [`
`], ...We(n));
  }), t;
}
function We({ vnode: e, recurseCount: t }) {
  const n = t > 0 ? `... (${t} recursive calls)` : "", r = e.component ? e.component.parent == null : !1, s = ` at <${we(
    e.component,
    e.type,
    r
  )}`, o = ">" + n;
  return e.props ? [s, ...Ye(e.props), o] : [s + o];
}
function Ye(e) {
  const t = [], n = Object.keys(e);
  return n.slice(0, 3).forEach((r) => {
    t.push(...le(r, e[r]));
  }), n.length > 3 && t.push(" ..."), t;
}
function le(e, t, n) {
  return V(t) ? (t = JSON.stringify(t), n ? t : [`${e}=${t}`]) : typeof t == "number" || typeof t == "boolean" || t == null ? n ? t : [`${e}=${t}`] : ee(t) ? (t = le(e, R(t.value), !0), n ? t : [`${e}=Ref<`, t, ">"]) : T(t) ? [`${e}=fn${t.name ? `<${t.name}>` : ""}`] : (t = R(t), n ? t : [`${e}=`, t]);
}
const ue = {
  sp: "serverPrefetch hook",
  bc: "beforeCreate hook",
  c: "created hook",
  bm: "beforeMount hook",
  m: "mounted hook",
  bu: "beforeUpdate hook",
  u: "updated",
  bum: "beforeUnmount hook",
  um: "unmounted hook",
  a: "activated hook",
  da: "deactivated hook",
  ec: "errorCaptured hook",
  rtc: "renderTracked hook",
  rtg: "renderTriggered hook",
  0: "setup function",
  1: "render function",
  2: "watcher getter",
  3: "watcher callback",
  4: "watcher cleanup function",
  5: "native event handler",
  6: "component event handler",
  7: "vnode hook",
  8: "directive hook",
  9: "transition hook",
  10: "app errorHandler",
  11: "app warnHandler",
  12: "ref function",
  13: "async component loader",
  14: "scheduler flush",
  15: "component update",
  16: "app unmount cleanup function"
};
function te(e, t, n, r) {
  try {
    return r ? e(...r) : e();
  } catch (s) {
    ae(s, t, n);
  }
}
function ae(e, t, n, r = !0) {
  const s = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: l } = t && t.appContext.config || Y;
  if (t) {
    let i = t.parent;
    const p = t.proxy, _ = process.env.NODE_ENV !== "production" ? ue[n] : `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; i; ) {
      const E = i.ec;
      if (E) {
        for (let c = 0; c < E.length; c++)
          if (E[c](e, p, _) === !1)
            return;
      }
      i = i.parent;
    }
    if (o) {
      te(o, null, 10, [
        e,
        p,
        _
      ]);
      return;
    }
  }
  Be(e, n, s, r, l);
}
function Be(e, t, n, r = !0, s = !1) {
  if (process.env.NODE_ENV !== "production") {
    const o = ue[t];
    if (n && Le(n), F(`Unhandled error${o ? ` during execution of ${o}` : ""}`), n && qe(), r)
      throw e;
    console.error(e);
  } else {
    if (s)
      throw e;
    console.error(e);
  }
}
const b = [];
let w = -1;
const A = [];
let S = null, x = 0;
const Ge = /* @__PURE__ */ Promise.resolve();
let Z = null;
const Ze = 100;
function Qe(e) {
  let t = w + 1, n = b.length;
  for (; t < n; ) {
    const r = t + n >>> 1, s = b[r], o = j(s);
    o < e || o === e && s.flags & 2 ? t = r + 1 : n = r;
  }
  return t;
}
function Xe(e) {
  if (!(e.flags & 1)) {
    const t = j(e), n = b[b.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= j(n) ? b.push(e) : b.splice(Qe(t), 0, e), e.flags |= 1, fe();
  }
}
function fe() {
  Z || (Z = Ge.then(pe));
}
function et(e) {
  N(e) ? A.push(...e) : S && e.id === -1 ? S.splice(x + 1, 0, e) : e.flags & 1 || (A.push(e), e.flags |= 1), fe();
}
function tt(e) {
  if (A.length) {
    const t = [...new Set(A)].sort(
      (n, r) => j(n) - j(r)
    );
    if (A.length = 0, S) {
      S.push(...t);
      return;
    }
    for (S = t, process.env.NODE_ENV !== "production" && (e = e || /* @__PURE__ */ new Map()), x = 0; x < S.length; x++) {
      const n = S[x];
      process.env.NODE_ENV !== "production" && de(e, n) || (n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2);
    }
    S = null, x = 0;
  }
}
const j = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function pe(e) {
  process.env.NODE_ENV !== "production" && (e = e || /* @__PURE__ */ new Map());
  const t = process.env.NODE_ENV !== "production" ? (n) => de(e, n) : ce;
  try {
    for (w = 0; w < b.length; w++) {
      const n = b[w];
      if (n && !(n.flags & 8)) {
        if (process.env.NODE_ENV !== "production" && t(n))
          continue;
        n.flags & 4 && (n.flags &= -2), te(
          n,
          n.i,
          n.i ? 15 : 14
        ), n.flags & 4 || (n.flags &= -2);
      }
    }
  } finally {
    for (; w < b.length; w++) {
      const n = b[w];
      n && (n.flags &= -2);
    }
    w = -1, b.length = 0, tt(e), Z = null, (b.length || A.length) && pe(e);
  }
}
function de(e, t) {
  const n = e.get(t) || 0;
  if (n > Ze) {
    const r = t.i, s = r && Ne(r.type);
    return ae(
      `Maximum recursive updates exceeded${s ? ` in component <${s}>` : ""}. This means you have a reactive effect that is mutating its own dependencies and thus recursively triggering itself. Possible sources include component template, render function, updated hook or watcher source function.`,
      null,
      10
    ), !0;
  }
  return e.set(t, n + 1), !1;
}
const K = /* @__PURE__ */ new Map();
process.env.NODE_ENV !== "production" && (z().__VUE_HMR_RUNTIME__ = {
  createRecord: W(nt),
  rerender: W(rt),
  reload: W(ot)
});
const $ = /* @__PURE__ */ new Map();
function nt(e, t) {
  return $.has(e) ? !1 : ($.set(e, {
    initialDef: v(t),
    instances: /* @__PURE__ */ new Set()
  }), !0);
}
function v(e) {
  return Se(e) ? e.__vccOpts : e;
}
function rt(e, t) {
  const n = $.get(e);
  n && (n.initialDef.render = t, [...n.instances].forEach((r) => {
    t && (r.render = t, v(r.type).render = t), r.renderCache = [], r.job.flags & 8 || r.update();
  }));
}
function ot(e, t) {
  const n = $.get(e);
  if (!n) return;
  t = v(t), se(n.initialDef, t);
  const r = [...n.instances];
  for (let s = 0; s < r.length; s++) {
    const o = r[s], l = v(o.type);
    let i = K.get(l);
    i || (l !== n.initialDef && se(l, t), K.set(l, i = /* @__PURE__ */ new Set())), i.add(o), o.appContext.propsCache.delete(o.type), o.appContext.emitsCache.delete(o.type), o.appContext.optionsCache.delete(o.type), o.ceReload ? (i.add(o), o.ceReload(t.styles), i.delete(o)) : o.parent ? Xe(() => {
      o.job.flags & 8 || (o.parent.update(), i.delete(o));
    }) : o.appContext.reload ? o.appContext.reload() : typeof window < "u" ? window.location.reload() : console.warn(
      "[HMR] Root or manually mounted instance modified. Full reload required."
    ), o.root.ce && o !== o.root && o.root.ce._removeChildStyle(l);
  }
  et(() => {
    K.clear();
  });
}
function se(e, t) {
  H(e, t);
  for (const n in e)
    n !== "__file" && !(n in t) && delete e[n];
}
function W(e) {
  return (t, n) => {
    try {
      return e(t, n);
    } catch (r) {
      console.error(r), console.warn(
        "[HMR] Something went wrong during Vue component hot-reload. Full reload required."
      );
    }
  };
}
let D, k = [];
function me(e, t) {
  var n, r;
  D = e, D ? (D.enabled = !0, k.forEach(({ event: s, args: o }) => D.emit(s, ...o)), k = []) : /* handle late devtools injection - only do this if we are in an actual */ /* browser environment to avoid the timer handle stalling test runner exit */ /* (#4815) */ typeof window < "u" && // some envs mock window but not fully
  window.HTMLElement && // also exclude jsdom
  // eslint-disable-next-line no-restricted-syntax
  !((r = (n = window.navigator) == null ? void 0 : n.userAgent) != null && r.includes("jsdom")) ? ((t.__VUE_DEVTOOLS_HOOK_REPLAY__ = t.__VUE_DEVTOOLS_HOOK_REPLAY__ || []).push((o) => {
    me(o, t);
  }), setTimeout(() => {
    D || (t.__VUE_DEVTOOLS_HOOK_REPLAY__ = null, k = []);
  }, 3e3)) : k = [];
}
let M = null, st = null;
const ct = (e) => e.__isTeleport;
function he(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, he(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
z().requestIdleCallback;
z().cancelIdleCallback;
const it = /* @__PURE__ */ Symbol.for("v-ndc"), lt = {};
process.env.NODE_ENV !== "production" && (lt.ownKeys = (e) => (F(
  "Avoid app logic that relies on enumerating keys on a component instance. The keys will be empty in production mode to avoid performance overhead."
), Reflect.ownKeys(e)));
const ut = {}, _e = (e) => Object.getPrototypeOf(e) === ut, at = (e) => e.__isSuspense, ge = /* @__PURE__ */ Symbol.for("v-fgt"), ft = /* @__PURE__ */ Symbol.for("v-txt"), pt = /* @__PURE__ */ Symbol.for("v-cmt");
function dt(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
const mt = (...e) => be(
  ...e
), ye = ({ key: e }) => e ?? null, P = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? V(e) || ee(e) || T(e) ? { i: M, r: e, k: t, f: !!n } : e : null);
function ht(e, t = null, n = null, r = 0, s = null, o = e === ge ? 0 : 1, l = !1, i = !1) {
  const p = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && ye(t),
    ref: t && P(t),
    scopeId: st,
    slotScopeIds: null,
    children: n,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: o,
    patchFlag: r,
    dynamicProps: s,
    dynamicChildren: null,
    appContext: null,
    ctx: M
  };
  return i ? (ne(p, n), o & 128 && e.normalize(p)) : n && (p.shapeFlag |= V(n) ? 8 : 16), process.env.NODE_ENV !== "production" && p.key !== p.key && F("VNode created with invalid key (NaN). VNode type:", p.type), p;
}
const _t = process.env.NODE_ENV !== "production" ? mt : be;
function be(e, t = null, n = null, r = 0, s = null, o = !1) {
  if ((!e || e === it) && (process.env.NODE_ENV !== "production" && !e && F(`Invalid vnode type when creating vnode: ${e}.`), e = pt), dt(e)) {
    const i = U(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && ne(i, n), i.patchFlag = -2, i;
  }
  if (Se(e) && (e = e.__vccOpts), t) {
    t = gt(t);
    let { class: i, style: p } = t;
    i && !V(i) && (t.class = X(i)), C(p) && (G(p) && !N(p) && (p = H({}, p)), t.style = Q(p));
  }
  const l = V(e) ? 1 : at(e) ? 128 : ct(e) ? 64 : C(e) ? 4 : T(e) ? 2 : 0;
  return process.env.NODE_ENV !== "production" && l & 4 && G(e) && (e = R(e), F(
    "Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`.",
    `
Component that was made reactive: `,
    e
  )), ht(
    e,
    t,
    n,
    r,
    s,
    l,
    o,
    !0
  );
}
function gt(e) {
  return e ? G(e) || _e(e) ? H({}, e) : e : null;
}
function U(e, t, n = !1, r = !1) {
  const { props: s, ref: o, patchFlag: l, children: i, transition: p } = e, _ = t ? bt(s || {}, t) : s, E = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: _,
    key: _ && ye(_),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && o ? N(o) ? o.concat(P(t)) : [o, P(t)] : P(t)
    ) : o,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: process.env.NODE_ENV !== "production" && l === -1 && N(i) ? i.map(Ee) : i,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== ge ? l === -1 ? 16 : l | 16 : l,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: p,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && U(e.ssContent),
    ssFallback: e.ssFallback && U(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return p && r && he(
    E,
    p.clone(E)
  ), E;
}
function Ee(e) {
  const t = U(e);
  return N(e.children) && (t.children = e.children.map(Ee)), t;
}
function yt(e = " ", t = 0) {
  return _t(ft, null, e, t);
}
function ne(e, t) {
  let n = 0;
  const { shapeFlag: r } = e;
  if (t == null)
    t = null;
  else if (N(t))
    n = 16;
  else if (typeof t == "object")
    if (r & 65) {
      const s = t.default;
      s && (s._c && (s._d = !1), ne(e, s()), s._c && (s._d = !0));
      return;
    } else
      n = 32, !t._ && !_e(t) && (t._ctx = M);
  else T(t) ? (t = { default: t, _ctx: M }, n = 32) : (t = String(t), r & 64 ? (n = 16, t = [yt(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function bt(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const r = e[n];
    for (const s in r)
      if (s === "class")
        t.class !== r.class && (t.class = X([t.class, r.class]));
      else if (s === "style")
        t.style = Q([t.style, r.style]);
      else if (Pe(s)) {
        const o = t[s], l = r[s];
        l && o !== l && !(N(o) && o.includes(l)) && (t[s] = o ? [].concat(o, l) : l);
      } else s !== "" && (t[s] = r[s]);
  }
  return t;
}
let Oe = null;
const Et = () => Oe || M;
{
  const e = z(), t = (n, r) => {
    let s;
    return (s = e[n]) || (s = e[n] = []), s.push(r), (o) => {
      s.length > 1 ? s.forEach((l) => l(o)) : s[0](o);
    };
  };
  t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Oe = n
  ), t(
    "__VUE_SSR_SETTERS__",
    (n) => n
  );
}
process.env.NODE_ENV;
const Ot = /(?:^|[-_])\w/g, Nt = (e) => e.replace(Ot, (t) => t.toUpperCase()).replace(/[-_]/g, "");
function Ne(e, t = !0) {
  return T(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function we(e, t, n = !1) {
  let r = Ne(t);
  if (!r && t.__file) {
    const s = t.__file.match(/([^/\\]+)\.\w+$/);
    s && (r = s[1]);
  }
  if (!r && e) {
    const s = (o) => {
      for (const l in o)
        if (o[l] === t)
          return l;
    };
    r = s(e.components) || e.parent && s(
      e.parent.type.components
    ) || s(e.appContext.components);
  }
  return r ? Nt(r) : n ? "App" : "Anonymous";
}
function Se(e) {
  return T(e) && "__vccOpts" in e;
}
function wt() {
  if (process.env.NODE_ENV === "production" || typeof window > "u")
    return;
  const e = { style: "color:#3ba776" }, t = { style: "color:#1677ff" }, n = { style: "color:#f5222d" }, r = { style: "color:#eb2f96" }, s = {
    __vue_custom_formatter: !0,
    header(c) {
      if (!C(c))
        return null;
      if (c.__isVue)
        return ["div", e, "VueInstance"];
      if (ee(c)) {
        const f = c.value;
        return [
          "div",
          {},
          ["span", e, E(c)],
          "<",
          i(f),
          ">"
        ];
      } else {
        if (ie(c))
          return [
            "div",
            {},
            ["span", e, q(c) ? "ShallowReactive" : "Reactive"],
            "<",
            i(c),
            `>${B(c) ? " (readonly)" : ""}`
          ];
        if (B(c))
          return [
            "div",
            {},
            ["span", e, q(c) ? "ShallowReadonly" : "Readonly"],
            "<",
            i(c),
            ">"
          ];
      }
      return null;
    },
    hasBody(c) {
      return c && c.__isVue;
    },
    body(c) {
      if (c && c.__isVue)
        return [
          "div",
          {},
          ...o(c.$)
        ];
    }
  };
  function o(c) {
    const f = [];
    c.type.props && c.props && f.push(l("props", R(c.props))), c.setupState !== Y && f.push(l("setup", c.setupState)), c.data !== Y && f.push(l("data", R(c.data)));
    const h = p(c, "computed");
    h && f.push(l("computed", h));
    const g = p(c, "inject");
    return g && f.push(l("injected", g)), f.push([
      "div",
      {},
      [
        "span",
        {
          style: r.style + ";opacity:0.66"
        },
        "$ (internal): "
      ],
      ["object", { object: c }]
    ]), f;
  }
  function l(c, f) {
    return f = H({}, f), Object.keys(f).length ? [
      "div",
      { style: "line-height:1.25em;margin-bottom:0.6em" },
      [
        "div",
        {
          style: "color:#476582"
        },
        c
      ],
      [
        "div",
        {
          style: "padding-left:1.25em"
        },
        ...Object.keys(f).map((h) => [
          "div",
          {},
          ["span", r, h + ": "],
          i(f[h], !1)
        ])
      ]
    ] : ["span", {}];
  }
  function i(c, f = !0) {
    return typeof c == "number" ? ["span", t, c] : typeof c == "string" ? ["span", n, JSON.stringify(c)] : typeof c == "boolean" ? ["span", r, c] : C(c) ? ["object", { object: f ? R(c) : c }] : ["span", n, String(c)];
  }
  function p(c, f) {
    const h = c.type;
    if (T(h))
      return;
    const g = {};
    for (const y in c.ctx)
      _(h, y, f) && (g[y] = c.ctx[y]);
    return g;
  }
  function _(c, f, h) {
    const g = c[h];
    if (N(g) && g.includes(f) || C(g) && f in g || c.extends && _(c.extends, f, h) || c.mixins && c.mixins.some((y) => _(y, f, h)))
      return !0;
  }
  function E(c) {
    return q(c) ? "ShallowRef" : c.effect ? "ComputedRef" : "Ref";
  }
  window.devtoolsFormatters ? window.devtoolsFormatters.push(s) : window.devtoolsFormatters = [s];
}
process.env.NODE_ENV;
process.env.NODE_ENV;
process.env.NODE_ENV;
function St() {
  wt();
}
process.env.NODE_ENV !== "production" && St();
function Ct() {
  let e = Et();
  console.log("currentIns", e);
  const t = (n, r) => {
    if (e.proxy.$t)
      try {
        const s = e.proxy.$t(n, r);
        if (s !== n)
          return s;
      } catch {
      }
    return ke(n, r);
  };
  return {
    t,
    nbt: t
  };
}
export {
  Ct as useLocale
};
