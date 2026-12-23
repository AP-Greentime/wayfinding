/* The human thinking lesson. Nothing typed here is saved or sent anywhere. */
class DCLogic {
  setState(o) { this.state = Object.assign({}, this.state, o); render(); }
}
class Component extends DCLogic {
renderVals() {
var self = this, s = this.state || {}, i = s.stop || 0;
var names = ['Start', 'Memory', 'Persistence', 'Judgment', 'Creativity', 'Lookout'];
var prompt = "I want to explore how using AI may affect the way people think. I'm starting with four areas: memory, persistence, judgment, and creativity. Please be a thinking partner and help me reach my own conclusions.\n\n1. First, ask which of the four I care about most and what I've noticed in my own life or work. Wait for my answer.\n2. Then take me through the research on that area, one study at a time. Tell me what the researchers did, what they found, how strong the evidence is, and where I can read it. If you can't confirm that a study is real, say so.\n3. Include at least one finding that points the other way.\n4. After each study, ask me one question before you go on.\n5. At the end, ask me to sum up what I think now, in my own words, before you add anything.";
var last = names.length - 1;
function set(o) { return function () { self.setState(o); }; }
function go(k) { return function () { self.setState({ stop: k, open: null }); try { window.scrollTo(0, 0); } catch (e) {} }; }
var out = {
prompt: prompt,
hasPrev: i > 0, isFirst: i === 0, hasNext: i < last, isLast: i === last,
prev: go(Math.max(0, i - 1)), next: go(Math.min(last, i + 1)),
prevLabel: i > 0 ? names[i - 1] : '', nextLabel: i < last ? names[i + 1] : '',
prevC: 'dot d' + Math.max(0, i - 1), nextC: 'dot d' + Math.min(last, i + 1), noIdeas: !s.ideas,
best: !!s.best, more: !!s.more, ideas: !!s.ideas,
showBest: set({ best: true }), showMore: set({ more: true }), showIdeas: set({ ideas: true }),
aPicked: !!s.a, bPicked: !!s.b,
typeWords: function (e) { self.setState({ words: e.target.value, counted: false }); },
counted: !!s.counted, countMsg: s.countMsg || '', countNote: s.countNote || '', copyMsg: s.copyMsg || ''
};
names.forEach(function (n, k) { out['s' + k] = i === k; out['go' + k] = go(k);
out['c' + k] = 'nd ' + (k === i ? 'here' : (k < i ? 'been' : 'ahead')); out['a' + k] = n + (k === i ? ' (you are here)' : ''); });
["guess", "mnem", "palace", "puzzle", "taste", "know", "ideas", "dig", "read"].forEach(function (k) {
var o = s.open === k;
out['o_' + k] = o; out['l_' + k] = o ? 'Close' : 'Open';
out['t_' + k] = function () { self.setState({ open: (self.state || {}).open === k ? null : k, words: '', counted: false, copyMsg: '' }); };
});
['a', 'b'].forEach(function (g) { ['A', 'B', 'C'].forEach(function (c) {
var o = {}; o[g] = c;
out[g + c] = set(o); out[g + c + '_l'] = s[g] === c ? 'Your choice \u2713' : 'Choose this one';
}); });
out.countWords = function () {
var seen = {}, good = [], off = [];
String((self.state || {}).words || '').toUpperCase().split(/[^A-Z]+/).forEach(function (w) {
if (!w || seen[w]) return; seen[w] = 1;
var pool = 'WATERSHED'.split(''), ok = w.length >= 4;
w.split('').forEach(function (c) { var at = pool.indexOf(c); if (at < 0) ok = false; else pool.splice(at, 1); });
(ok ? good : off).push(w.toLowerCase());
});
self.setState({ counted: true,
countMsg: 'You found ' + good.length + (good.length === 1 ? ' word.' : ' words.'),
countNote: off.length ? 'Not counted, because of length or letters: ' + off.join(', ') + '.' : '' });
};
out.copyPrompt = function () {
function no() { self.setState({ copyMsg: 'Copying is blocked here. Select the text above and copy it.' }); }
try { navigator.clipboard.writeText(prompt).then(function () { self.setState({ copyMsg: 'Copied.' }); }, no); } catch (e) { no(); }
};
return out;
}
}

const lesson = new Component();
const pageNames = ['start', 'memory', 'persistence', 'judgment', 'creativity', 'lookout'];
function each(attr, fn) { document.querySelectorAll('[data-' + attr + ']').forEach(el => fn(el, el.getAttribute('data-' + attr))); }
function render() {
  const v = lesson.renderVals();
  each('if', (el, k) => { el.hidden = !v[k]; });
  each('text', (el, k) => { el.textContent = v[k]; });
  each('class', (el, k) => { el.className = v[k]; });
  each('aria-label', (el, k) => el.setAttribute('aria-label', v[k]));
  each('aria-expanded', (el, k) => el.setAttribute('aria-expanded', String(!!v[k])));
  const stop = (lesson.state || {}).stop || 0;
  if (stop !== shown) {
    shown = stop;
    if (location.hash.slice(1) !== pageNames[stop]) history.pushState(null, '', '#' + pageNames[stop]);
  }
}
function fromAddress() { return Math.max(0, pageNames.indexOf(location.hash.slice(1))); }
let shown = fromAddress();
each('click', (el, k) => el.addEventListener('click', () => lesson.renderVals()[k]()));
each('input', (el, k) => el.addEventListener('input', e => lesson.renderVals()[k](e)));
window.addEventListener('popstate', () => { shown = fromAddress(); lesson.setState({ stop: shown, open: null }); window.scrollTo(0, 0); });
lesson.setState({ stop: shown });
