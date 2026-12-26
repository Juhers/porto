// Cubit dua jari untuk zoom gambar dan video slide (ala Instagram: kembali normal saat jari dilepas)
(function () {
    'use strict';
    const SELECTOR = '.pf-slide img, .pf-slide video, #lightbox-img, #experience-lightbox-img';
    let img = null, startDist = 0, startX = 0, startY = 0;
    let pinched = false; // tetap true sampai semua jari diangkat

    const dist = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
    const mid = t => ({ x: (t[0].clientX + t[1].clientX) / 2, y: (t[0].clientY + t[1].clientY) / 2 });

    function reset() {
        if (!img) return;
        img.style.transition = 'transform .2s ease';
        img.style.transform = '';
        img = null;
    }

    document.addEventListener('touchstart', e => {
        if (e.touches.length === 1) pinched = false;
        if (e.touches.length !== 2) return;
        const target = e.target.closest(SELECTOR);
        if (!target) return;
        e.preventDefault();
        img = target;
        pinched = true;
        startDist = dist(e.touches) || 1;
        const m = mid(e.touches), r = img.getBoundingClientRect();
        startX = m.x;
        startY = m.y;
        img.style.transition = 'none';
        img.style.transformOrigin = (m.x - r.left) + 'px ' + (m.y - r.top) + 'px';
    }, { passive: false, capture: true });

    document.addEventListener('touchmove', e => {
        if (!img || e.touches.length < 2) return;
        e.preventDefault(); // jangan ikut scroll / zoom seluruh halaman
        const scale = Math.min(4, Math.max(1, dist(e.touches) / startDist));
        const m = mid(e.touches);
        img.style.transform = `translate(${m.x - startX}px, ${m.y - startY}px) scale(${scale})`;
    }, { passive: false, capture: true });

    function end(e) {
        if (e.touches.length < 2) reset();
        if (pinched) e.stopPropagation(); // agar lightbox tidak ganti gambar setelah zoom
    }
    document.addEventListener('touchend', end, true);
    document.addEventListener('touchcancel', end, true);
})();
