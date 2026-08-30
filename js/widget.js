/* ojs-plugin-suite: searchHighlight */
(function () {
    'use strict';
    var cfg = window.OjsSearchHighlight || {};
    var query = (cfg.query || '').trim();
    if (!query) { return; }
    var terms = query.split(/\s+/).filter(function (t) { return t.length > 1; });
    if (!terms.length) { return; }
    var escaped = terms.map(function (t) { return t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); });
    var re = new RegExp('(' + escaped.join('|') + ')', 'gi');

    function walk(node) {
        if (node.nodeType === 3) {
            var text = node.nodeValue;
            if (!re.test(text)) { re.lastIndex = 0; return; }
            re.lastIndex = 0;
            var span = document.createElement('span');
            var last = 0, m;
            while ((m = re.exec(text)) !== null) {
                span.appendChild(document.createTextNode(text.slice(last, m.index)));
                var mark = document.createElement('mark');
                mark.className = 'otk-hl';
                mark.textContent = m[0];
                span.appendChild(mark);
                last = m.index + m[0].length;
                if (m[0].length === 0) { re.lastIndex++; }
            }
            span.appendChild(document.createTextNode(text.slice(last)));
            node.parentNode.replaceChild(span, node);
            return;
        }
        if (node.nodeType === 1 && !/(script|style|mark)/i.test(node.tagName)) {
            Array.prototype.slice.call(node.childNodes).forEach(walk);
        }
    }
    function ready(fn) {
        if (document.readyState !== 'loading') { fn(); }
        else { document.addEventListener('DOMContentLoaded', fn); }
    }
    ready(function () {
        var scope = document.querySelector('.obj_article_summary, .search-results, main, body');
        if (!scope) { return; }
        walk(scope);
        var style = document.createElement('style');
        style.textContent = 'mark.otk-hl{background:' + (cfg.color || '#fff3b0') + ';padding:0 2px;border-radius:2px}';
        document.head.appendChild(style);
    });
})();
