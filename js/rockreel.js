/* ============================================================
   ROCK REEL — shared behavior
   Scroll reveal, timeline rail highlighting, genre tree connectors.
   ============================================================ */

window.RockReel = (function () {

  // ---------- scroll reveal ----------
  function initReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  // ---------- timeline rail active state ----------
  function initTimelineRail() {
    var rail = document.querySelector('.timeline-rail');
    var blocks = document.querySelectorAll('.era-block[id]');
    if (!rail || !blocks.length) return;
    var links = rail.querySelectorAll('a[href^="#"]');

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.id;
          links.forEach(function (a) {
            a.classList.toggle('active', a.getAttribute('href') === '#' + id);
          });
          var active = rail.querySelector('a.active');
          if (active) rail.scrollLeft += active.getBoundingClientRect().left - rail.getBoundingClientRect().left - (rail.clientWidth-active.clientWidth)/2;
        }
      });
    }, { rootMargin: "-20% 0px -60% 0px",threshold: 0 });

    blocks.forEach(function (b) { io.observe(b); });
  }

  // ---------- genre family tree connectors ----------
  // nodesEl: container with position:relative that holds the .genre-node elements
  // svgEl: full-size <svg> overlay positioned absolute inset:0 inside nodesEl
  // connections: [{ from: 'id', to: 'id', color: '#hex' }]
  function initTree(nodesSelector, svgSelector, connections) {
    var container = document.querySelector(nodesSelector);
    var svg = document.querySelector(svgSelector);
    if (!container || !svg || !connections) return;

    function draw() {
      svg.innerHTML = '';
      var cRect = container.getBoundingClientRect();
      svg.setAttribute('width', container.scrollWidth);
      svg.setAttribute('height', container.scrollHeight);
      svg.setAttribute('viewBox', '0 0 ' + container.scrollWidth + ' ' + container.scrollHeight);

      connections.forEach(function (conn) {
        var a = document.getElementById(conn.from);
        var b = document.getElementById(conn.to);
        if (!a || !b) return;
        var ar = a.getBoundingClientRect();
        var br = b.getBoundingClientRect();

        var x1 = ar.left - cRect.left + ar.width / 2;
        var y1 = ar.bottom - cRect.top;
        var x2 = br.left - cRect.left + br.width / 2;
        var y2 = br.top - cRect.top;

        var midY = (y1 + y2) / 2;
        var d = 'M ' + x1 + ' ' + y1 + ' C ' + x1 + ' ' + midY + ', ' + x2 + ' ' + midY + ', ' + x2 + ' ' + y2;

        var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', d);
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke', conn.color || 'rgba(255,255,255,0.25)');
        path.setAttribute('stroke-width', '2');
        path.setAttribute('opacity', '0.55');
        svg.appendChild(path);
      });
    }

    draw();
    window.addEventListener('resize', debounce(draw, 150));
    // fonts loading late can shift layout; redraw shortly after load
    window.addEventListener('load', function () { setTimeout(draw, 200); });
    return draw;
  }

  function debounce(fn, wait) {
    var t;
    return function () {
      clearTimeout(t);
      var args = arguments;
      t = setTimeout(function () { fn.apply(null, args); }, wait);
    };
  }

  // ---------- genre node click -> panel ----------

  // turns "Name One, Name Two" into linked names for any that match an
  // entry in window.ARTISTS (by exact name), leaving the rest as plain text
  function linkActs(actsStr) {
    if (!window.ARTISTS) return actsStr;
    var names = actsStr.split(',').map(function (s) { return s.trim(); });
    return names.map(function (n) {
      var match = window.ARTISTS.filter(function (a) { return a.name === n; })[0];
      return match ? '<a href="artist.html?slug=' + match.slug + '">' + n + '</a>' : n;
    }).join(', ');
  }

  function initGenrePanel(dataMap) {
    var panel = document.querySelector('.genre-panel');
    if (!panel) return;
    var nodes = document.querySelectorAll('.genre-node');
    var closeBtn = panel.querySelector('.close-btn');

    function open(id) {
      var d = dataMap[id];
      if (!d) return;
      nodes.forEach(function (n) { n.classList.toggle('active', n.id === id); });
      panel.style.setProperty('--panel-color', d.color || '#ff3b30');
      panel.querySelector('.decade').textContent = d.decade;
      panel.querySelector('h3').textContent = d.label;
      panel.querySelector('p').textContent = d.blurb;
      panel.querySelector('.acts').innerHTML = '<b>Key acts — </b>' + linkActs(d.acts);
      panel.classList.add('open');
    }

    nodes.forEach(function (n) {
      n.addEventListener('click', function () { open(n.id); });
    });
    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        panel.classList.remove('open');
        nodes.forEach(function (n) { n.classList.remove('active'); });
      });
    }
  }

  return { initReveal: initReveal, initTimelineRail: initTimelineRail, initTree: initTree, initGenrePanel: initGenrePanel };
})();

document.addEventListener('DOMContentLoaded', function () {
  RockReel.initReveal();
  RockReel.initTimelineRail();
});
