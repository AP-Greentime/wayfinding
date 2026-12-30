// Runs the learning journey pages. Each page has a Component whose renderVals() returns
// the values for its {{ holes }}, plus <sc-if value> and <sc-for list as> blocks.
// What people type stays in this browser (localStorage key "greentime-thinking"). Nothing is sent.
class DCLogic {
  constructor() { this.state = {}; }
  setState(changes) { this.state = Object.assign({}, this.state, changes); this.update(); }
}

function startPage(Component, root) {
  var page = new Component();
  try { page.state = JSON.parse(localStorage.getItem('greentime-thinking') || '{}'); } catch (e) {}

  function read(name, scope) {
    return name.split('.').reduce(function (o, k) { return o == null ? undefined : o[k]; }, scope);
  }
  function whole(text) { var m = /^\s*\{\{\s*([\w.]+)\s*\}\}\s*$/.exec(text); return m && m[1]; }
  function fill(text, scope) {
    return text.replace(/\{\{\s*([\w.]+)\s*\}\}/g, function (_, name) { var v = read(name, scope); return v == null ? '' : v; });
  }

  // Each bind function returns an update(scope) function for one node.
  function bindAll(nodes) {
    var updates = [];
    nodes.forEach(function (n) { var u = bind(n); if (u) updates.push(u); });
    return function (scope) { updates.forEach(function (u) { u(scope); }); };
  }
  function bind(node) {
    if (node.nodeType === 3) {
      var text = node.nodeValue;
      if (text.indexOf('{{') < 0) return null;
      return function (scope) { var v = fill(text, scope); if (node.nodeValue !== v) node.nodeValue = v; };
    }
    if (node.nodeType !== 1) return null;
    if (node.localName === 'sc-if') return bindIf(node);
    if (node.localName === 'sc-for') return bindFor(node);
    var updates = [], current;
    Array.from(node.attributes).forEach(function (a) {
      if (a.value.indexOf('{{') < 0) return;
      var name = a.name, text = a.value, hole = whole(text);
      if (/^on/.test(name)) {
        node.removeAttribute(name);
        node.addEventListener(name === 'onchange' ? 'input' : name.slice(2), function (e) { var f = read(hole, current); if (f) f(e); });
      } else if (name === 'value') {
        node.removeAttribute('value');
        updates.push(function (scope) { var v = String(fill(text, scope)); if (node.value !== v) node.value = v; });
      } else {
        updates.push(function (scope) { var v = String(fill(text, scope)); if (node.getAttribute(name) !== v) node.setAttribute(name, v); });
      }
    });
    var inside = bindAll(Array.from(node.childNodes));
    return function (scope) { current = scope; updates.forEach(function (u) { u(scope); }); inside(scope); };
  }
  function bindIf(node) {
    var name = whole(node.getAttribute('value')), start = document.createComment('if'), end = document.createComment('/if');
    var inside = bindAll(Array.from(node.childNodes)), shown = false, held = document.createDocumentFragment();
    while (node.firstChild) held.appendChild(node.firstChild);
    node.replaceWith(start, end);
    return function (scope) {
      var want = !!read(name, scope);
      if (want) inside(scope);
      if (want && !shown) end.before(held);
      if (!want && shown) while (start.nextSibling !== end) held.appendChild(start.nextSibling);
      shown = want;
    };
  }
  function bindFor(node) {
    var name = whole(node.getAttribute('list')), as = node.getAttribute('as'), spot = document.createComment('for');
    var pattern = Array.from(node.childNodes), made = [], last;
    node.replaceWith(spot);
    return function (scope) {
      var list = read(name, scope) || [], now = JSON.stringify(list);
      if (now === last) return;
      last = now;
      made.forEach(function (n) { n.remove(); });
      made = [];
      var all = document.createDocumentFragment();
      list.forEach(function (item) {
        var box = document.createElement('div'), own = Object.create(scope);
        own[as] = item;
        pattern.forEach(function (n) { box.appendChild(n.cloneNode(true)); });
        bindAll(Array.from(box.childNodes))(own);
        while (box.firstChild) { made.push(box.firstChild); all.appendChild(box.firstChild); }
      });
      spot.after(all);
    };
  }

  var update = bindAll(Array.from(root.childNodes));
  page.update = function () { update(page.renderVals()); };
  page.update();
}
