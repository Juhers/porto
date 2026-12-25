window.Portfolio = window.Portfolio || {};

// Viewer 3D layar penuh: putar, geser (pan), zoom, sudut pandang, wireframe.
(function (Portfolio) {
    'use strict';

    Portfolio.open3DViewer = function (project, onClose) {
        const dialog = document.createElement('dialog');
        dialog.className = 'v3d';
        dialog.setAttribute('aria-label', '3D viewer');
        dialog.innerHTML = `
            <div class="v3d__bar">
                <h3></h3>
                <button type="button" data-act="close" aria-label="Close" title="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
            </div>
            <div class="v3d__stage" tabindex="0"></div>
            <div class="v3d__tools">
                <div>
                    <button type="button" data-act="rotate" aria-label="Rotate" title="Rotate" aria-pressed="true"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-3-6.2"/><path d="M18 2v4h-4"/></svg></button>
                    <button type="button" data-act="pan" aria-label="Pan" title="Pan" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3"/></svg></button>
                </div>
                <div>
                    <button type="button" data-act="in" aria-label="Zoom in" title="Zoom in"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M7 10h6M10 7v6"/></svg></button>
                    <button type="button" data-act="out" aria-label="Zoom out" title="Zoom out"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M7 10h6"/></svg></button>
                </div>
                <div>
                    <button type="button" data-act="front" aria-label="Front view" title="Front view"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/><path d="M3 7l9 5v10l-9-5z" fill="currentColor"/></svg></button>
                    <button type="button" data-act="side" aria-label="Side view" title="Side view"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/><path d="M21 7l-9 5v10l9-5z" fill="currentColor"/></svg></button>
                    <button type="button" data-act="top" aria-label="Top view" title="Top view"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/><path d="M12 2l9 5-9 5-9-5z" fill="currentColor"/></svg></button>
                    <button type="button" data-act="reset" aria-label="Reset view" title="Reset view"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11l9-8 9 8M5 10v10h14V10"/></svg></button>
                </div>
                <div>
                    <button type="button" data-act="spin" aria-label="Auto-rotate" title="Auto-rotate" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M10 8l6 4-6 4z"/></svg></button>
                    <button type="button" data-act="wire" aria-label="Wireframe" title="Wireframe" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h18v18H3zM3 12h18M12 3v18M3 3l18 18"/></svg></button>
                </div>
            </div>`;
        dialog.querySelector('h3').textContent = project.title;
        document.body.appendChild(dialog);

        const oldOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        dialog.showModal();

        const stage = dialog.querySelector('.v3d__stage');
        let controls = null;
        let wire = false;
        const originals = new Map(); // material asli tiap mesh

        try {
            controls = initViewer(stage, project.modelPath, false, true);
            controls.minDistance = 1;
            controls.maxDistance = 12;
            controls.autoRotateSpeed = 2;
            controls.listenToKeyEvents(stage); // tombol panah = pan
        } catch (err) {
            console.error('Viewer 3D gagal dimuat:', err);
            stage.textContent = 'This 3D model can’t be displayed on this device.';
        }

        function setWire(on) {
            const scene = stage.v3dScene;
            if (!scene) return;
            scene.traverse(mesh => {
                if (!mesh.isMesh) return;
                if (!originals.has(mesh)) originals.set(mesh, mesh.material);
                // material di-clone supaya cache model tidak ikut berubah
                const base = originals.get(mesh);
                const copy = m => { const c = m.clone(); c.wireframe = true; return c; };
                mesh.material = !on ? base : Array.isArray(base) ? base.map(copy) : copy(base);
            });
        }

        function zoom(factor) {
            const camera = controls.object;
            const offset = camera.position.clone().sub(controls.target);
            offset.setLength(THREE.MathUtils.clamp(offset.length() * factor, controls.minDistance, controls.maxDistance));
            camera.position.copy(controls.target).add(offset);
            controls.update();
        }

        function view(x, y, z) {
            controls.target.set(0, 0, 0);
            controls.object.position.set(x, y, z);
            controls.update();
        }

        function press(name, on) {
            dialog.querySelector(`[data-act="${name}"]`).setAttribute('aria-pressed', String(on));
        }

        function dragMode(pan) {
            controls.mouseButtons.LEFT = pan ? THREE.MOUSE.PAN : THREE.MOUSE.ROTATE;
            controls.touches.ONE = pan ? THREE.TOUCH.PAN : THREE.TOUCH.ROTATE;
            press('pan', pan);
            press('rotate', !pan);
        }

        const actions = {
            close: () => dialog.close(),
            rotate: () => dragMode(false),
            pan: () => dragMode(true),
            in: () => zoom(0.8),
            out: () => zoom(1.25),
            front: () => view(0, 0, 4),
            side: () => view(4, 0, 0),
            top: () => view(0, 4, 0.001),
            reset: () => { controls.reset(); },
            spin: () => { controls.autoRotate = !controls.autoRotate; press('spin', controls.autoRotate); },
            wire: () => { wire = !wire; press('wire', wire); setWire(wire); }
        };

        dialog.addEventListener('click', e => {
            const btn = e.target.closest('[data-act]');
            if (!btn) return;
            if (controls || btn.dataset.act === 'close') actions[btn.dataset.act]();
        });

        dialog.addEventListener('keydown', e => {
            if (e.ctrlKey || e.metaKey || e.altKey || !controls) return;
            if (e.key === '+' || e.key === '=') zoom(0.8);
            else if (e.key === '-') zoom(1.25);
            else if (e.key.toLowerCase() === 'r') controls.reset();
        });

        // Escape juga memicu event close
        dialog.addEventListener('close', () => {
            originals.forEach((material, mesh) => { mesh.material = material; });
            if (controls) controls.dispose();
            dialog.remove();
            document.body.style.overflow = oldOverflow;
            if (onClose) onClose();
        });

        if (controls) stage.focus();
    };
})(window.Portfolio);
