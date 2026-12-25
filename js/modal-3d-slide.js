window.Portfolio = window.Portfolio || {};

// Slide 3D untuk slider modal. Memakai ulang initViewer() dari three-viewer.js.
(function (Portfolio) {
    const MODEL_EXT = /\.(glb|gltf)$/i;

    Portfolio.has3D = function (project) {
        return Boolean(
            project &&
            typeof project.modelPath === 'string' &&
            MODEL_EXT.test(project.modelPath)
        );
    };

    // Slide baru bersifat TIDAK aktif: panggil setActive(true) untuk memulai 3D.
    Portfolio.mount3D = function (slideElement, project) {
        let host = null;      // wadah canvas, tetap ada sampai destroy()
        let controls = null;  // hanya ada saat slide aktif
        let destroyed = false;
        let active_ = false;  // status slide terakhir

        if (slideElement && Portfolio.has3D(project)) {
            host = document.createElement('div');
            host.className = 'viewer-3d';
            slideElement.appendChild(host);

            var openBtn = document.createElement('button');
            openBtn.type = 'button';
            openBtn.className = 'v3d-open';
            openBtn.setAttribute('aria-label', '3D View');
            openBtn.title = '3D View';
            openBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/></svg>';
            openBtn.addEventListener('click', () => {
                stop(); // lepas WebGL context pratinjau selama viewer penuh terbuka
                Portfolio.open3DViewer(project, () => { if (!destroyed && active_) start(); });
            });
            slideElement.appendChild(openBtn);
        }

        function start() {
            if (controls) return; // sudah aktif, jangan buat renderer kedua
            try {
                // interactive = true hanya untuk kualitas render; input dikunci
                controls = initViewer(host, project.modelPath, true, true);
                host.v3dScene.background = new THREE.Color(0x1d2126); // latar pratinjau abu-abu gelap
                controls.enabled = false; // kunci: tidak merespons mouse, sentuhan, roda
                const canvas = host.querySelector('canvas');
                if (canvas) canvas.style.display = 'block'; // hilangkan celah bawah
            } catch (err) {
                // mis. WebGL tidak tersedia: slide lain tetap harus berfungsi
                console.error('Slide 3D gagal dimuat:', err);
                host.textContent = 'Model 3D tidak dapat ditampilkan.';
            }
        }

        function stop() {
            if (!controls) return;
            // dispose() bawaan: stop loop, lepas observer, buang WebGL context
            controls.dispose();
            controls = null;
        }

        return {
            setActive(active) {
                if (destroyed || !host) return;
                active_ = active;
                if (active) {
                    if (!controls) host.textContent = ''; // bersihkan pesan gagal lama
                    start();
                } else {
                    stop();
                }
            },

            destroy() {
                if (destroyed) return;
                destroyed = true;
                stop();
                if (host) host.remove();
                const btn = slideElement.querySelector('.v3d-open');
                if (btn) btn.remove();
                host = null;
            }
        };
    };
})(window.Portfolio);
