window.Portfolio = window.Portfolio || {};

(function (Portfolio) {
  'use strict';

  var IMAGE_RE = /\.(png|jpe?g|webp)$/i;
  var VIDEO_RE = /\.(mp4|webm)$/i;

  // Ikon kontrol video (SVG, mengikuti currentColor)
  var ICON = {
    play:   '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
    pause:  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>',
  };
  var SWIPE_MIN = 40; // px

  function el(tag, className) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    return node;
  }

  function button(className, label, text) {
    var node = el('button', className);
    node.type = 'button';
    node.setAttribute('aria-label', label);
    if (text) node.textContent = text;
    return node;
  }

  function createSlider(container, slides, project) {
    var total = slides.length;
    var index = 0;
    var destroyed = false;
    var viewers = [];   // hasil mount3D, per indeks slide
    var media = [];     // { el, src, userPaused, ctrl }, per indeks slide (img atau video)
    var muted = true;   // status mute bersama untuk semua video di slider ini
    var inView = true;  // slider sedang di layar (lihat setActive)
    var dots = [];
    var cleanups = [];
    var start = null;   // awal gesture swipe
    var prev, next, counter;

    function listen(target, type, handler) {
      target.addEventListener(type, handler);
      cleanups.push(function () { target.removeEventListener(type, handler); });
    }

    var root = el('div', 'pf-slider');
    var viewport = el('div', 'pf-slider__viewport');
    var track = el('div', 'pf-slider__track');

    var slideEls = slides.map(function (slide, i) {
      var node = el('div', 'pf-slide');
      if (slide.type === '3d') {
        node.classList.add('pf-slide--3d');
      } else if (slide.type === 'video') {
        var video = el('video', 'pf-slide__video');
        video.muted = true;               // wajib agar autoplay diizinkan browser
        video.loop = true;
        video.playsInline = true;
        video.setAttribute('playsinline', '');
        video.preload = 'metadata';       // src diisi saat slide mendekati aktif
        video.setAttribute('aria-label', slide.alt || '');
        node.appendChild(video);

        var ctrl = el('div', 'pf-video-ctrl');
        var playBtn = button('pf-video-ctrl__btn', 'Putar video');
        ctrl.append(playBtn);
        node.appendChild(ctrl);

        media[i] = { el: video, src: slide.src, userPaused: false, ctrl: { play: playBtn } };
        listen(playBtn, 'click', function () { togglePlay(i); });
        // ikon ikut status asli video (termasuk saat browser menolak autoplay)
        listen(video, 'play', updateVideoControls);
        listen(video, 'pause', updateVideoControls);
      } else {
        var img = el('img');
        img.alt = slide.alt || '';
        img.draggable = false;
        node.appendChild(img);  // src diisi saat slide mendekati aktif
        media[i] = { el: img, src: slide.src };
      }
      track.appendChild(node);
      return node;
    });

    viewport.appendChild(track);
    root.appendChild(viewport);

    if (total > 1) {
      prev = button('pf-slider__prev', 'Slide sebelumnya', '‹');
      next = button('pf-slider__next', 'Slide berikutnya', '›');
      counter = el('div', 'pf-slider__counter');
      counter.setAttribute('aria-live', 'polite');
      var dotList = el('div', 'pf-slider__dots');

      listen(prev, 'click', function () { goTo(index - 1); });
      listen(next, 'click', function () { goTo(index + 1); });

      slides.forEach(function (_, i) {
        var dot = button('pf-slider__dot', 'Ke slide ' + (i + 1));
        listen(dot, 'click', function () { goTo(i); });
        dotList.appendChild(dot);
        dots.push(dot);
      });

      root.append(prev, next, counter, dotList);

      root.tabIndex = 0;   // tombol panah hanya menggeser slider yang sedang difokus
      listen(root, 'keydown', onKey);
      listen(viewport, 'pointerdown', onPointerDown);
      // di window: drag mouse boleh dilepas di luar area slider
      listen(window, 'pointerup', onPointerUp);
      listen(window, 'pointercancel', function () { start = null; });
    }

    container.appendChild(root);  // harus di DOM sebelum mount3D (butuh ukuran)

    function onKey(e) {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      if (e.target.closest && e.target.closest('input, textarea, select, [contenteditable="true"]')) return;
      if (!root.getClientRects().length) return;  // slider sedang tersembunyi
      if (slides[index].type === '3d') return;    // slide 3D dikunci dari keyboard
      e.preventDefault();
      goTo(index + (e.key === 'ArrowLeft' ? -1 : 1));
    }

    function onPointerDown(e) {
      // Jari kedua (pinch) membatalkan swipe
      if (!e.isPrimary) { start = null; return; }
      start = null;
      if (e.pointerType === 'mouse' && e.button !== 0) return;  // hanya klik kiri
      start = { x: e.clientX, y: e.clientY, id: e.pointerId };
    }

    function onPointerUp(e) {
      if (!start || e.pointerId !== start.id) return;
      var dx = e.clientX - start.x;
      var dy = e.clientY - start.y;
      start = null;
      if (Math.abs(dx) >= SWIPE_MIN && Math.abs(dx) > Math.abs(dy)) {
        goTo(index + (dx < 0 ? 1 : -1));
      }
    }

    function loadNearby() {
      for (var i = index - 1; i <= index + 1; i++) {
        if (media[i] && !media[i].el.getAttribute('src')) {
          media[i].el.src = media[i].src;
        }
      }
    }

    // Video hanya diputar saat slide-nya aktif, slider di layar, dan tidak dijeda pengguna
    function syncVideos() {
      media.forEach(function (m, i) {
        if (!m || slides[i].type !== 'video') return;
        m.el.muted = muted;
        if (inView && i === index && !m.userPaused) {
          var p = m.el.play();
          if (p && p.catch) p.catch(function () {});  // autoplay bisa ditolak browser
        } else {
          m.el.pause();
        }
      });
      updateVideoControls();
    }

    function togglePlay(i) {
      var m = media[i];
      if (!m) return;
      m.userPaused = !m.userPaused;  // jeda/lanjut oleh pengguna dipertahankan saat pindah slide
      syncVideos();
    }

    function updateVideoControls() {
      media.forEach(function (m) {
        if (!m || !m.ctrl) return;
        var playing = !m.el.paused;
        m.ctrl.play.innerHTML = playing ? ICON.pause : ICON.play;
        m.ctrl.play.setAttribute('aria-label', playing ? 'Jeda video' : 'Putar video');
      });
    }

    function activate3D() {
      if (slides[index].type !== '3d') return;
      if (!viewers[index]) {
        if (!Portfolio.mount3D) return;
        viewers[index] = Portfolio.mount3D(slideEls[index], project);
      }
      if (viewers[index]) viewers[index].setActive(true);
    }

    function render() {
      track.style.transform = 'translateX(' + (-100 * index) + '%)';
      // Di slide gambar, scroll vertikal tetap jalan dan geser horizontal milik slider
      viewport.style.touchAction = 'pan-y';

      slideEls.forEach(function (node, i) {
        var active = i === index;
        node.classList.toggle('is-active', active);
        node.setAttribute('aria-hidden', String(!active));
        node.inert = !active;
      });

      if (total > 1) {
        prev.disabled = index === 0;
        next.disabled = index === total - 1;
        counter.textContent = (index + 1) + ' / ' + total;
        dots.forEach(function (dot, i) {
          dot.classList.toggle('is-active', i === index);
          if (i === index) dot.setAttribute('aria-current', 'true');
          else dot.removeAttribute('aria-current');
        });
      }
      loadNearby();
      syncVideos();
    }

    function goTo(target) {
      if (destroyed || !total || !Number.isFinite(target)) return;
      target = Math.max(0, Math.min(total - 1, Math.trunc(target)));
      if (target === index) return;
      if (viewers[index]) viewers[index].setActive(false);
      index = target;
      start = null;
      render();
      activate3D();
    }

    // false = model 3D dihentikan (slider di luar layar), posisi slide tetap
    function setActive(active) {
      if (destroyed || !total) return;
      inView = active;
      if (active) activate3D();
      else if (viewers[index]) viewers[index].setActive(false);
      syncVideos();
    }

    function destroy() {
      if (destroyed) return;
      destroyed = true;
      cleanups.forEach(function (fn) { fn(); });
      cleanups = [];
      viewers.forEach(function (viewer) { if (viewer) viewer.destroy(); });
      viewers = [];
      media.forEach(function (m) {
        if (!m || m.el.tagName !== 'VIDEO') return;
        m.el.pause();
        m.el.removeAttribute('src');  // lepas buffer video
        m.el.load();
      });
      media = [];
      root.remove();
    }

    if (total) {
      render();
      activate3D();
    }

    return { goTo: goTo, setActive: setActive, destroy: destroy };
  }

  function mountProjectSlider(container, project) {
    var slides = [];
    if (Portfolio.has3D && Portfolio.has3D(project)) slides.push({ type: '3d' });

    (project.images || [])
      .filter(function (src) { return IMAGE_RE.test(src) || VIDEO_RE.test(src); })
      .forEach(function (src, i) {
        if (VIDEO_RE.test(src)) {
          slides.push({ type: 'video', src: src, alt: project.title + ', video ' + (i + 1) });
        } else {
          slides.push({ type: 'image', src: src, alt: project.title + ', gambar ' + (i + 1) });
        }
      });

    var slider = Portfolio.createSlider(container, slides, project);
    return { setActive: slider.setActive, destroy: slider.destroy };
  }

  Portfolio.createSlider = createSlider;
  Portfolio.mountProjectSlider = mountProjectSlider;
})(window.Portfolio);
