(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── 演示按钮提示 ───────────────────────── */
  var toast = document.getElementById('toast');
  var toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove('is-show');
    }, 3200);
  }

  document.querySelectorAll('[data-demo]').forEach(function (el) {
    el.addEventListener('click', function (event) {
      event.preventDefault();
      showToast(el.getAttribute('data-demo') || '这是演示内容。');
    });
  });

  /* ── 议程日期切换（可访问 Tabs） ─────────── */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));

  function selectTab(tab, moveFocus) {
    tabs.forEach(function (item) {
      var selected = item === tab;
      item.setAttribute('aria-selected', selected ? 'true' : 'false');
      item.setAttribute('tabindex', selected ? '0' : '-1');
      var panel = document.getElementById(item.getAttribute('aria-controls'));
      if (panel) panel.hidden = !selected;
    });
    if (moveFocus) tab.focus();
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () { selectTab(tab, false); });
    tab.addEventListener('keydown', function (event) {
      var next = null;
      if (event.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length];
      if (event.key === 'ArrowLeft') next = tabs[(index - 1 + tabs.length) % tabs.length];
      if (event.key === 'Home') next = tabs[0];
      if (event.key === 'End') next = tabs[tabs.length - 1];
      if (!next) return;
      event.preventDefault();
      selectTab(next, true);
    });
  });

  /* ── 海报横向滚动 ───────────────────────── */
  var rail = document.getElementById('poster-rail');
  var prev = document.getElementById('poster-prev');
  var next = document.getElementById('poster-next');

  if (rail && prev && next) {
    var posterStep = function () {
      var card = rail.querySelector('.poster');
      var gap = 18;
      try {
        gap = parseFloat(window.getComputedStyle(rail).columnGap || window.getComputedStyle(rail).gap) || 18;
      } catch (e) { /* noop */ }
      return (card ? card.getBoundingClientRect().width : 260) + gap;
    };

    var syncRailButtons = function () {
      var max = rail.scrollWidth - rail.clientWidth;
      var left = rail.scrollLeft;
      prev.disabled = left <= 2;
      next.disabled = left >= max - 2;
    };

    var slide = function (direction) {
      var step = posterStep() * direction;
      if (typeof rail.scrollBy === 'function') {
        rail.scrollBy({ left: step, behavior: reduceMotion ? 'auto' : 'smooth' });
      } else {
        rail.scrollLeft += step;
      }
    };

    prev.addEventListener('click', function () { slide(-1); });
    next.addEventListener('click', function () { slide(1); });

    var railTick = false;
    rail.addEventListener('scroll', function () {
      if (railTick) return;
      railTick = true;
      window.requestAnimationFrame(function () {
        syncRailButtons();
        railTick = false;
      });
    }, { passive: true });

    window.addEventListener('resize', syncRailButtons);
    window.requestAnimationFrame(syncRailButtons);
    window.setTimeout(syncRailButtons, 350);
  }

  /* ── 阅读进度 & 回到顶部 ─────────────────── */
  var bar = document.getElementById('read-progress');
  var toTop = document.getElementById('to-top');
  var scrollTick = false;

  function updateScrollUI() {
    var root = document.documentElement;
    var max = root.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
    if (bar) bar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    if (toTop) toTop.classList.toggle('is-show', window.scrollY > 760);
    scrollTick = false;
  }

  window.addEventListener('scroll', function () {
    if (!scrollTick) {
      scrollTick = true;
      window.requestAnimationFrame(updateScrollUI);
    }
  }, { passive: true });
  window.requestAnimationFrame(updateScrollUI);

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ── 导航高亮当前板块 ───────────────────── */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.ev-nav a'));
  if ('IntersectionObserver' in window && navLinks.length) {
    var byId = {};
    navLinks.forEach(function (link) {
      var id = (link.getAttribute('href') || '').replace(/^#/, '');
      if (id) byId[id] = link;
    });
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var link = byId[entry.target.id];
        if (!link) return;
        if (entry.isIntersecting) {
          navLinks.forEach(function (item) {
            if (item !== link) item.removeAttribute('aria-current');
          });
          link.setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-38% 0px -55% 0px', threshold: 0 });
    Object.keys(byId).forEach(function (id) {
      var section = document.getElementById(id);
      if (section) sectionObserver.observe(section);
    });
  }

  /* ── 滚动入场动画 ───────────────────────── */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll('.reveal-up'));
  if (!('IntersectionObserver' in window) || reduceMotion) {
    revealItems.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -5% 0px', threshold: 0.06 });
    revealItems.forEach(function (el, index) {
      el.style.transitionDelay = Math.min(index % 4, 3) * 60 + 'ms';
      revealObserver.observe(el);
    });
  }
})();
