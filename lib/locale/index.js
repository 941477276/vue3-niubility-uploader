import v from "./lang/zh-CN";
var O, h;
function I() {
  if (h) return O;
  h = 1;
  var l = function(r) {
    return i(r) && !t(r);
  };
  function i(e) {
    return !!e && typeof e == "object";
  }
  function t(e) {
    var r = Object.prototype.toString.call(e);
    return r === "[object RegExp]" || r === "[object Date]" || a(e);
  }
  var b = typeof Symbol == "function" && Symbol.for, y = b ? /* @__PURE__ */ Symbol.for("react.element") : 60103;
  function a(e) {
    return e.$$typeof === y;
  }
  function o(e) {
    return Array.isArray(e) ? [] : {};
  }
  function u(e, r) {
    return r.clone !== !1 && r.isMergeableObject(e) ? s(o(e), e, r) : e;
  }
  function g(e, r, n) {
    return e.concat(r).map(function(f) {
      return u(f, n);
    });
  }
  function M(e, r) {
    if (!r.customMerge)
      return s;
    var n = r.customMerge(e);
    return typeof n == "function" ? n : s;
  }
  function A(e) {
    return Object.getOwnPropertySymbols ? Object.getOwnPropertySymbols(e).filter(function(r) {
      return Object.propertyIsEnumerable.call(e, r);
    }) : [];
  }
  function p(e) {
    return Object.keys(e).concat(A(e));
  }
  function d(e, r) {
    try {
      return r in e;
    } catch {
      return !1;
    }
  }
  function E(e, r) {
    return d(e, r) && !(Object.hasOwnProperty.call(e, r) && Object.propertyIsEnumerable.call(e, r));
  }
  function w(e, r, n) {
    var f = {};
    return n.isMergeableObject(e) && p(e).forEach(function(c) {
      f[c] = u(e[c], n);
    }), p(r).forEach(function(c) {
      E(e, c) || (d(e, c) && n.isMergeableObject(r[c]) ? f[c] = M(c, n)(e[c], r[c], n) : f[c] = u(r[c], n));
    }), f;
  }
  function s(e, r, n) {
    n = n || {}, n.arrayMerge = n.arrayMerge || g, n.isMergeableObject = n.isMergeableObject || l, n.cloneUnlessOtherwiseSpecified = u;
    var f = Array.isArray(r), c = Array.isArray(e), P = f === c;
    return P ? f ? n.arrayMerge(e, r, n) : w(e, r, n) : u(r, n);
  }
  s.all = function(r, n) {
    if (!Array.isArray(r))
      throw new Error("first argument should be an array");
    return r.reduce(function(f, c) {
      return s(f, c, n);
    }, {});
  };
  var S = s;
  return O = S, O;
}
I();
const R = Object.prototype.hasOwnProperty;
function T(l, i) {
  return R.call(l, i);
}
const _ = /(%|)\{([0-9a-zA-Z_]+)\}/g;
function x() {
  function l(i, ...t) {
    return t.length === 1 && typeof t[0] == "object" && (t = t[0]), (!t || !t.hasOwnProperty) && (t = {}), i.replace(_, (b, y, a, o) => {
      let u;
      return i[o - 1] === "{" && i[o + b.length] === "}" ? a : (u = T(t, a) ? t[a] : null, u ?? "");
    });
  }
  return l;
}
const N = x();
let m = v, j = function() {
  return null;
};
const U = function(l, i) {
  let t = j.apply(this, arguments);
  if (t != null) return t;
  const b = l.split(".");
  let y = m;
  for (let a = 0, o = b.length; a < o; a++) {
    const u = b[a];
    if (t = y[u], a === o - 1) return N(t || "", i);
    if (!t) return "";
    y = t;
  }
  return "";
}, C = function(l) {
  m = l || m;
}, q = function(l) {
  j = l || j;
}, L = { use: C, t: U, i18n: q };
export {
  L as default,
  q as i18n,
  U as t,
  C as use
};
