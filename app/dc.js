/* Small runtime for BossBuddy design screens: {{holes}}, sc-if, sc-for, onClick/onInput/onChange, setState. */
(function () {
  var SVGNS = 'http://www.w3.org/2000/svg';
  var HOLE = /\{\{\s*([\w$.]+)\s*\}\}/g;
  var WHOLE = /^\s*\{\{\s*([\w$.]+)\s*\}\}\s*$/;
  function get(scope, path) {
    var parts = path.split('.'), o = scope;
    for (var i = 0; i < parts.length; i++) { if (o == null) return undefined; o = o[parts[i]]; }
    return o;
  }
  function fill(str, scope) {
    return str.replace(HOLE, function (m, p) { var v = get(scope, p); return v == null || v === false ? '' : String(v); });
  }
  function kids(src, dst, scope) { for (var n = src.firstChild; n; n = n.nextSibling) node(n, dst, scope); }
  function node(n, dst, scope) {
    if (n.nodeType === 3) { var t = n.nodeValue; dst.appendChild(document.createTextNode(t.indexOf('{{') > -1 ? fill(t, scope) : t)); return; }
    if (n.nodeType !== 1) return;
    var tag = n.localName, m, v;
    if (tag === 'sc-if') {
      m = (n.getAttribute('value') || '').match(WHOLE);
      v = m ? get(scope, m[1]) : n.getAttribute('value');
      if (v && v !== 'false') kids(n, dst, scope);
      return;
    }
    if (tag === 'sc-for') {
      m = (n.getAttribute('list') || '').match(WHOLE);
      var list = (m ? get(scope, m[1]) : null) || [], as = n.getAttribute('as') || 'item';
      for (var i = 0; i < list.length; i++) { var s = Object.create(scope); s[as] = list[i]; s.$index = i; kids(n, dst, s); }
      return;
    }
    if (tag === 'script') return;
    var el = document.importNode(n, false);
    var attrs = Array.prototype.slice.call(el.attributes);
    for (var a = 0; a < attrs.length; a++) {
      var name = attrs[a].name, val = attrs[a].value;
      if (name.indexOf('hint-') === 0) { el.removeAttribute(name); continue; }
      if (/^on[a-z]+$/.test(name)) {
        el.removeAttribute(name);
        m = val.match(WHOLE);
        var fn = m ? get(scope, m[1]) : null;
        if (typeof fn === 'function') {
          var ev = name.slice(2);
          var txt = (el.localName === 'input' && !/^(checkbox|radio|range|file)$/i.test(el.type || '')) || el.localName === 'textarea';
          if (ev === 'change' && txt) ev = 'input';
          (function (f) { el.addEventListener(ev, function (e) { f(e); }); })(fn);
          el.setAttribute('data-dch', '1');
        }
        continue;
      }
      if (val.indexOf('{{') < 0) continue;
      m = val.match(WHOLE);
      if (m) {
        v = get(scope, m[1]);
        if (v === false || v == null) el.removeAttribute(name);
        else if (v === true) el.setAttribute(name, '');
        else el.setAttribute(name, String(v));
      } else el.setAttribute(name, fill(val, scope));
    }
    kids(n, el, scope);
    if (el.localName === 'input' && el.hasAttribute('value')) el.value = el.getAttribute('value');
    if (el.localName === 'input' && /checkbox|radio/i.test(el.type)) el.checked = el.hasAttribute('checked');
    dst.appendChild(el);
  }
  function path(root, el) { var p = []; while (el && el !== root) { var i = 0, s = el; while ((s = s.previousElementSibling)) i++; p.unshift(i); el = el.parentElement; } return el === root ? p : null; }
  function at(root, p) { var el = root; for (var i = 0; el && i < p.length; i++) el = el.children[p[i]]; return el; }
  function snap(root) {
    var out = { s: [] }, all = root.querySelectorAll('*');
    for (var i = 0; i < all.length; i++) if (all[i].scrollTop || all[i].scrollLeft) out.s.push([path(root, all[i]), all[i].scrollTop, all[i].scrollLeft]);
    var f = document.activeElement;
    if (f && root.contains(f)) { out.f = path(root, f); try { out.sel = [f.selectionStart, f.selectionEnd]; } catch (e) {} }
    return out;
  }
  function restore(root, k) {
    k.s.forEach(function (x) { var el = at(root, x[0]); if (el) { el.scrollTop = x[1]; el.scrollLeft = x[2]; } });
    if (k.f) { var el = at(root, k.f); if (el && el.focus) { el.focus({ preventScroll: true }); try { if (k.sel && k.sel[0] != null) el.setSelectionRange(k.sel[0], k.sel[1]); } catch (e) {} } }
  }
  function DCLogic(props) { this.props = props || {}; this.state = {}; }
  DCLogic.prototype.setState = function (s) {
    var self = this, prev = this.state || {};
    var add = typeof s === 'function' ? s(prev, this.props) : s;
    var next = {}; for (var k in prev) next[k] = prev[k]; for (k in add) next[k] = add[k];
    this.state = next;
    if (!this.__q) { this.__q = true; Promise.resolve().then(function () { self.__q = false; if (self.__render) self.__render(); }); }
  };
  DCLogic.prototype.componentDidMount = function () {};
  DCLogic.prototype.componentWillUnmount = function () {};
  window.DCLogic = DCLogic;
  window.DC = {
    boot: function () {
      var code = document.getElementById('logic').textContent;
      var props = {}; try { props = JSON.parse(document.getElementById('logic').getAttribute('data-props') || '{}'); } catch (e) {}
      var Component = new Function('DCLogic', code + '\n;return Component;')(DCLogic);
      var inst = new Component(props);
      if (!inst.state) inst.state = {};
      var tpl = document.getElementById('tpl').content, root = document.getElementById('app');
      inst.__render = function () {
        var vals = inst.renderVals ? inst.renderVals() || {} : {};
        var keep = snap(root), frag = document.createDocumentFragment();
        kids(tpl, frag, vals);
        root.replaceChildren(frag);
        var r = root.firstElementChild; while (r && /^(STYLE|LINK|SCRIPT|META)$/.test(r.tagName)) r = r.nextElementSibling;
        if (r) { r.style.width = '100%'; r.style.maxWidth = '100%'; r.style.height = '100%'; r.style.minHeight = '0'; }
        restore(root, keep);
        if (window.NAV && NAV.after) NAV.after(root);
      };
      if (window.NAV && NAV.attach) NAV.attach(inst);
      inst.__render();
      try { inst.componentDidMount(); } catch (e) { console.error(e); }
      window.__dc = inst;
    }
  };
})();
