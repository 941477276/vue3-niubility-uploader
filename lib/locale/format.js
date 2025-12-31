const f = Object.prototype.hasOwnProperty;
function p(l, t) {
  return f.call(l, t);
}
const c = /(%|)\{([0-9a-zA-Z_]+)\}/g;
function y() {
  function l(t, ...e) {
    return e.length === 1 && typeof e[0] == "object" && (e = e[0]), (!e || !e.hasOwnProperty) && (e = {}), t.replace(c, (u, h, o, r) => {
      let n;
      return t[r - 1] === "{" && t[r + u.length] === "}" ? o : (n = p(e, o) ? e[o] : null, n ?? "");
    });
  }
  return l;
}
export {
  y as default
};
