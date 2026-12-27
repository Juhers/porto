// Data Projects
const projects = [
    {
        title: "Smart Scheduled Chicken Feeder",
        description: "This project is an automated chicken feeder system designed to dispense feed at scheduled times. The device delivers feed daily at 7 AM and 4 PM, ensuring consistent nutrition for the chickens while reducing manual labor.",
        tools: "Autodesk Inventor, Fusion 360, Arduino IDE",
        modelPath: "assets/models/Smart Chicken Feeder.glb",
        details: "I designed the mechanical model, 2D technical drawings for the project, creating the electrical schematics and system, and programming the control system for the automated chicken feeder.",
        images: [
            "assets/videos/pakan.mp4",
            "assets/images/pakanayam (1).png",
            "assets/images/pakanayam (2).jpeg",
            "assets/images/pakanayam (1).jpeg",
            "assets/images/pakanayam (6).jpeg",
            "assets/images/pakanayam (3).jpeg",
            "assets/images/pakanayam (4).jpeg",
            "assets/images/pakanayam (5).jpeg"
        ]
    },    
    {
        title: "Self Cleaning Water Filtration System",
        description: "The Self-Cleaning Water Filtration System automatically flushes water through left and right valves for 20 minutes daily, then resumes delivering clean filtered water through the top valve.",
        tools: "Solidworks, Fusion 360, Arduino IDE",
        modelPath: "assets/models/Self Clean Water Filtration.glb",
        details: "I designed the mechanical model, creating the electrical schematics and system, and programming the control system for the Self Cleaning Water Filtration System.",
        images: [
            "assets/videos/filterotomatis.mp4",
            "assets/images/filterair (1).png",
            "assets/images/filterair (2).jpeg",
            "assets/images/filterair (1).jpeg",
            "assets/images/filterair (6).jpeg",
            "assets/images/filterair (3).jpeg",
            "assets/images/filterair (4).jpeg",
            "assets/images/filterair (5).jpeg"
        ]
    },
    {
        title: "Robot Virtual Path Follower",
        description: "A control system for a differential-drive robot that follows a path drawn freehand with a mouse over a live camera feed. An overhead camera tracks the robot's position and heading in real time using ArUco markers. Steering combines Pure Pursuit with a Fuzzy-PID controller, whose gains are scheduled by Sugeno fuzzy logic, and adaptive speed control slows the robot before and during turns. Motor commands are sent to an ESP32 over WebSocket, with auto-reconnect and a fail-safe that stops the robot if the marker is lost.",
        tools: "Solidworks, Arduino IDE, Python",
        modelPath: "assets/models/robot.glb",
        details: "I designed the mechanical model, built the electrical system and schematics, wrote the ESP32 firmware, and developed the Python control software, including ArUco localization, path planning, Pure Pursuit, and the Fuzzy-PID controller.",
        images: [
            "assets/videos/virtualpath.mp4",
            "assets/images/Slambengok (1).png",
            "assets/images/Slambengok (2).png",
            "assets/images/Slambengok (3).png",
            "assets/images/Slambengok (4).png",
            "assets/images/Slambengok (5).png"
        ]
    },
    {
        title: "Corn Sheller Machine + Solar Tracker",
        description: "This corn sheller machine is integrated with a solar tracker system to utilize renewable energy for agricultural processing. The solar panels automatically adjust their angle to capture maximum sunlight, which is then stored in a battery to power the electric motor that drives the shelling mechanism.",
        tools: "SolidWorks",
        modelPath: "assets/models/Pemipil_Solar_Tracer.glb",
        details: "I designed the 3D CAD mechanical model of the corn sheller machine and the solar tracker system, along with creating the 2D technical working drawings for manufacturing.",
        images: [
            "assets/videos/mesinpemipil.mp4",
            "assets/images/Gambar Kerja Mesin_page-0001.jpg",
            "assets/images/Gambar Kerja Mesin_page-0002.jpg",
            "assets/images/Gambar Kerja Mesin_page-0003.jpg",
            "assets/images/Gambar Kerja Mesin_page-0004.jpg",
            "assets/images/Gambar Kerja Mesin_page-0005.jpg",
            "assets/images/Gambar Kerja Mesin_page-0006.jpg",
            "assets/images/Gambar Kerja Mesin_page-0007.jpg",
            "assets/images/Gambar Kerja Mesin_page-0008.jpg",
            "assets/images/Gambar Kerja Mesin_page-0009.jpg",
            "assets/images/Gambar Kerja Mesin_page-0010.jpg",
            "assets/images/Gambar Kerja Mesin_page-0011.jpg",
            "assets/images/Gambar Kerja Mesin_page-0012.jpg",
            "assets/images/Gambar Kerja Mesin_page-0013.jpg"
        ]
    },
    {
        title: "Rice Planting Robot",
        description: "This rice planting robot is designed to assist in the process of transplanting rice seedlings. Currently, the robot is manually controlled via a remote control and operates using electrical power. In the future, it is planned to be fully automated using computer vision and machine learning technologies.",
        tools: "Autodesk Inventor",
        modelPath: "assets/models/Robot Penanam Padi.glb",
        details: "I designed the 3D mechanical model of the rice planting robot using Autodesk Inventor, and 2D technical drawings for the project.",
        images: [
            "assets/images/pnanampadi (1).png",
            "assets/images/pnanampadi (2).png",
            "assets/images/pnanampadi (3).png"
        ]
    },
    {
        title: "Grain Transporter",
        description: "This project involves designing a grain transporter machine that efficiently transports grains from one location to another. The design focuses on optimizing mechanical performance, safety, and ease of operation for agricultural applications.",
        tools: "Solidworks",
        modelPath: "assets/models/pengangkut_gabah.glb",
        details: "My responsibilities in this project included reassembling the mechanical components, creating detailed engineering drawings for each part, performing static structural analysis to identify the maximum load conditions, integrating a shock absorber system into the design, and conducting dynamic motion analysis to evaluate the equipment's movement and overall performance after the shock absorber system was installed.",
        images: [
            "assets/images/PengangkutGabah (1).png",
            "assets/images/PengangkutGabah (2).png",
            "assets/images/PengangkutGabah (3).png",
            "assets/images/PengangkutGabah (4).png",
            "assets/images/PengangkutGabah (5).png",
            "assets/images/PengangkutGabah (6).jpeg",
        ],
    },
    {
        title: "Module Trainer Heavy Equipment Sensors",
        description: "This project involves designing a module trainer for heavy equipment sensors, aimed at providing hands-on training for students and professionals in the field of heavy machinery. The trainer simulates real-world sensor applications, allowing users to learn about sensor integration, data acquisition, and system diagnostics.",
        tools: "Autodesk Inventor",
        modelPath: "assets/models/Modul Belajar Sensor.glb",
        details: "I designed the 3D mechanical model of the Module Trainer Heavy Equipment Sensors using Autodesk Inventor.",
        images: [
            "assets/images/Modul_belajar_Sensor.png"
        ]
    },
    {
        title: "Smart Vertical Komposter",
        description: "The Smart Vertical Komposter is a three-stage system designed to convert tofu waste into maggot feed. First, the tofu residue is filtered, then transferred into a fermentor for mixing and fermentation, and finally, the fermented material is processed into nutritious feed for maggots.",
        tools: "Autodesk Inventor, Microsoft Excel",
        modelPath: "assets/models/Fermentor Okara.glb",
        details: "I designed the 3D mechanical model of the Smart Vertical Komposter using Autodesk Inventor, also developed the cost analysis and design plan for the fabrication of the device.",
        images: [
            "assets/images/okara.png"
        ]
    },
    {
        title: "Peanut Chopper",
        description: "This project involves designing a peanut chopper machine aimed at efficiently chopping peanuts into smaller pieces. The design focuses on optimizing mechanical performance, safety, and ease of operation for small-scale food processing.",
        tools: "Autodesk Inventor",
        modelPath: "assets/models/Pencacah Kacang.glb",
        details: "I designed the 3D mechanical model of the Peanut Chopper using Autodesk Inventor.",
        images: [
            "assets/images/pencacah.png"
        ] 
    },
    {
        title: "Mini Dozer X Excavator Toy",
        description: "This project involves designing a realistic Dozer X Excavator toy, focusing on both mechanical functionality and aesthetic appeal. The design emphasizes movable parts, durability, and an engaging user experience, making it suitable for interactive play and educational purposes.",
        tools: "Autodesk Inventor",
        modelPath: "assets/models/Dozer X Excavator Toy.glb",
        details: "I designed the 3D mechanical model of the Mini Dozer X Excavator Toy using Autodesk Inventor.",
        images: [
            "assets/images/mainan.png"
        ]
    },
    {
        title: "Bag Buddy Keychain",
        description: "A smart keychain that shows the song playing on your iPhone over a custom animated GIF, and turns into a photo gallery when the music stops.",
        tools: "Solidworks, Arduino IDE, ESP32-C3, Web Bluetooth",
        modelPath: "assets/models/project_ganci.glb",
        details: "Built on an ESP32-C3 Super Mini with a 240x240 ST7789 LCD and an SW-420 vibration sensor. " +
                 "The firmware reads the iPhone's now-playing info (title, artist, time and progress bar) over BLE using Apple Media Service, and draws it flicker-free over a fullscreen GIF background. " +
                 "When music is paused or absent, the keychain shows a photo slideshow instead. " +
                 "I also built a Web Bluetooth uploader page for sending photos and GIFs to the device and changing 47 runtime settings, such as colors, fonts, brightness and slideshow behavior, without recompiling. " +
                 "To save battery, the device enters deep sleep when idle and wakes on a validated vibration, and a stats tab tracks usage.",
        images: [
            "assets/videos/ganci.mp4",
            "assets/images/Ganci (1).png",
            "assets/images/Ganci (1).jpeg",
            "assets/images/Ganci (2).jpeg",
            "assets/images/Ganci (3).jpeg"
        ]
    },
    {
        title: "ESP8266 Trainer Module",
        description: "An ESP8266 trainer module for microcontroller and IoT learning.",
        tools: "Autodesk Fusion360",
        modelPath: "assets/models/pbl2.glb",
        details: "I designed the schematic and PCB layout, performed PCB etching, and assembled the ESP8266 trainer module.",
        images: [
            "assets/images/pbl PCB (1).png",
            "assets/images/pbl PCB (2).png",
            "assets/images/pbl PCB (3).png",
            "assets/images/pbl PCB (1).jpeg",
            "assets/images/pbl PCB (2).jpeg"
        ]
    },
    {
        title: "Digital Status Board",
        description: "An IoT-based digital status board showing the current availability of the Head of Department, managed via a Telegram Bot.",
        tools: "Arduino IDE, Microsoft Visio",
        modelPath: "",
        details: "Designed the system architecture, created the schematic, and developed the control program.",
        images: [
            "assets/images/statusboard (1).jpeg",
            "assets/videos/kajurfinder.mp4",
            "assets/images/statusboard (2).jpeg",
            "assets/images/statusboard (3).jpeg",
            "assets/images/statusboard (4).jpeg",
            "assets/images/statusboard (5).jpeg"
        ]
    }
];

const experiences = [
    {
        title: "Field Internship - PT. Pelindo Terminal Petikemas Regional - 2026",
        description: "Completed a field internship at PT. Pelindo Terminal Petikemas Regional from February to June 2026 on a hybrid basis. Contributed to the development of an automated container ID inspection system using YOLOv8 and OCR for the Makassar New Port autogate. The system streamlines export and import data logging by automatically identifying container and truck IDs. My primary responsibility was annotating image datasets for container and truck ID detection to support YOLOv8 model training.",
        image: "assets/images/pkl.jpeg"
    },
    {
        title: "National CAD-CAM Competition - 2026",
        description: "Achieved 3rd place (Competent level) in the 3D Modelling category at the National CAD-CAM Competition 2026 held in Bandung, representing Politeknik Negeri Ujung Pandang. Demonstrated solid 3D modeling skills, design accuracy, and effective time management in a competitive national environment.",
        image: "assets/images/Lomba26.jpeg"
    },
    {
        title: "Sulsel Student CAD Competition Committee - 2026",
        description: "Served as a committee member in the Equipment Division for the Sulsel Student CAD Competition. Responsible for preparing and managing competition equipment and facilities. Also acted as a training assistant during pre-competition sessions, guiding participants through basic drawing functions and fundamental 3D modeling techniques using SolidWorks to ensure readiness for the competition.",
        image: "assets/images/Lomba CAD.jpeg"
    },
    {
        title: "National CAD-CAM Competition - 2025",
        description: "Participated in the National CAD-CAM Competition 2025 under the 3D Modelling category, competing against 63 participants nationwide. Achieved 28th place out of 63 participants in the preliminary round, demonstrating solid 3D modeling skills, design accuracy, and effective time management in a competitive environment.",
        image: "assets/images/lomba.png"
    },
    {
        title: "PLC-SCADA Competition Committee - Mechatronics Day - 2024",
        description: "Served as a committee member for the PLC-SCADA Competition at the 8th Mechatronics Day event. Responsible for preparing competition requirements and supervising participants throughout the contest to ensure compliance with regulations, safety, and smooth execution of the event.",
        image: "assets/images/lomba PLC.jpeg"
    },
    {
        title: "Robotics Implementation for High School Education - PKM PNUP 2024",
        description: "Contributed to a community service (PKM) program by developing and improving an educational robotics system for high school students. Worked as a robotics technician handling both software and hardware, including enhancing a voice-command robot to recognize multiple users and troubleshooting power circuitry to ensure safe and reliable classroom operation. The project supported hands-on STEM learning and increased student engagement in robotics technology.",
        image: "assets/images/pkm.jpeg"
    }
];

let TOTAL_RESOURCES = 0;
let LOADED_RESOURCES = 0;

function resourceLoaded() {
    LOADED_RESOURCES++;

    const percent = Math.round((LOADED_RESOURCES / TOTAL_RESOURCES) * 100);
    const percentEl = document.getElementById("loader-percent");
    if (percentEl) percentEl.textContent = percent + "%";

    if (LOADED_RESOURCES >= TOTAL_RESOURCES) {
        finishLoading();
    }
}

function finishLoading() {
    const loader = document.getElementById("page-loader");
    if (!loader) return;

    loader.style.opacity = "0";
    setTimeout(() => {
        loader.remove();
        document.body.classList.remove("preload");
        document.body.classList.add("loaded");
    }, 500);
}

function is3DModel(path) {
  return /\.(glb|gltf)$/i.test(path);
}

function isImage(path) {
  return /\.(png|jpe?g|webp)$/i.test(path);
}

document.addEventListener("DOMContentLoaded", () => {
    const experienceContainer = document.getElementById('experience-container');

    if (!experienceContainer) return;

    experiences.forEach(exp => {
        const card = document.createElement('div');
        card.className = 'experience-card';

        card.innerHTML = `
            <img src="${exp.image}" alt="${exp.title}" class="experience-image" loading="lazy" decoding="async">
            <div class="experience-content">
                <h3>${exp.title}</h3>
                <p class="caption-lead">${exp.description}</p>
                <button type="button" class="caption-more" aria-expanded="false">... More</button>
            </div>
        `;

        experienceContainer.appendChild(card);
    });

    // More / Less (tombol hanya tampil di HP)
    experienceContainer.addEventListener('click', e => {
        const btn = e.target.closest('.caption-more');
        if (!btn) return;
        const card = btn.closest('.experience-card');
        const open = card.classList.toggle('is-expanded');
        btn.setAttribute('aria-expanded', String(open));
        btn.textContent = open ? 'Less' : '... More';
        if (!open && card.getBoundingClientRect().top < 0) card.scrollIntoView({ block: 'start' });
    });

    // ================= LIGHTBOX =================
    const lightbox = document.getElementById('experience-lightbox');
    const lightboxImg = document.getElementById('experience-lightbox-img');
    const closeBtn = lightbox.querySelector('.lightbox-close');

    // klik gambar
    experienceContainer.addEventListener('click', e => {
        const img = e.target.closest('.experience-image');
        if (!img) return;

        lightboxImg.src = img.src;
        lightbox.classList.add('show');
        document.body.style.overflow = 'hidden'; // disable scroll
    });

    // klik close
    closeBtn.addEventListener('click', () => {
        lightbox.classList.remove('show');
        document.body.style.overflow = 'auto';
    });

    // klik background
    lightbox.addEventListener('click', e => {
        if (e.target === lightbox) {
            lightbox.classList.remove('show');
            document.body.style.overflow = 'auto';
        }
    });
});


// (Lazy-load & dispose viewer 3D kini ditangani di js/three-viewer.js)

// Render Projects: media + detail langsung di halaman utama (tanpa modal)
const projectsContainer = document.getElementById('projects-container');

// Slider dipasang saat project mendekati layar; model 3D dimatikan saat keluar layar
const sliders = new Map();
const mediaObserver = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
        let slider = sliders.get(target);
        if (isIntersecting) {
            if (!slider) {
                const project = projects[target.closest('.project').dataset.index];
                slider = Portfolio.mountProjectSlider(target, project);
                sliders.set(target, slider);
            } else {
                slider.setActive(true);
            }
        } else if (slider) {
            slider.setActive(false);
        }
    });
}, { threshold: 0.15 });

projects.forEach((project, index) => {
    const projectDiv = document.createElement('article');
    projectDiv.className = 'project';
    projectDiv.setAttribute('data-index', index);

    projectDiv.innerHTML = `
        <div class="project-media"></div>
        <div class="project-content">
            <h3>${project.title}</h3>
            <div class="caption" id="caption-${index}">
                <p class="caption-lead">${project.description}</p>
                <h4>What I Did</h4>
                <p>${project.details}</p>
                <ul class="tools" aria-label="Tools">${project.tools.split(',').map(t => `<li>${t.trim()}</li>`).join('')}</ul>
            </div>
            <button type="button" class="caption-more" aria-expanded="false" aria-controls="caption-${index}">... More</button>
        </div>
    `;

    projectsContainer.appendChild(projectDiv);
    mediaObserver.observe(projectDiv.querySelector('.project-media'));
});

// Caption ala Instagram (tombolnya hanya tampil di HP, lihat modal-slider.css)
projectsContainer.addEventListener('click', e => {
    const btn = e.target.closest('.caption-more');
    if (!btn) return;
    const card = btn.closest('.project');
    const open = card.classList.toggle('is-expanded');
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? 'Less' : '... More';
    // saat ditutup, jangan biarkan pembaca terlempar jauh ke bawah
    if (!open && card.getBoundingClientRect().top < 0) card.scrollIntoView({ block: 'start' });
});

// Scroll Animations with Intersection Observer
const sections = document.querySelectorAll('section, header');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, { threshold: 0.1 });

sections.forEach(section => observer.observe(section));

// Navbar Sticky and Scroll Effect (hanya ubah DOM saat status berubah)
const navbarEl = document.getElementById('navbar');
let navScrolled = false;
window.addEventListener('scroll', () => {
    const now = window.scrollY > 50;
    if (now !== navScrolled) {
        navScrolled = now;
        navbarEl.classList.toggle('scrolled', now);
    }
}, { passive: true });

// NAVBAR HP
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');

toggle.addEventListener('click', () => {
    links.classList.toggle('show');
});

// ================= IMAGE LIGHTBOX =================
const lightbox = document.getElementById('image-lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeLightbox = lightbox.querySelector('.lightbox-close');

let currentImages = [];
let currentIndex = 0;
let startX = 0;

// posisi awal klik, untuk membedakan klik dengan drag mouse
let pressX = 0;
let pressY = 0;
document.addEventListener('pointerdown', e => {
    pressX = e.clientX;
    pressY = e.clientY;
});

document.addEventListener('click', e => {
    const img = e.target.closest('.pf-slide img');
    if (!img || Math.hypot(e.clientX - pressX, e.clientY - pressY) > 8) return;

    // daftar dari data, karena gambar slide yang jauh belum dimuat
    const card = img.closest('.project');
    currentImages = projects[card.dataset.index].images.filter(isImage);
    currentIndex = [...card.querySelectorAll('.pf-slide img')].indexOf(img);

    lightboxImg.src = img.src;
    lightbox.classList.add('show');
    document.body.style.overflow = 'hidden';
});

closeLightbox.onclick = closeLightboxFn;
lightbox.onclick = e => e.target === lightbox && closeLightboxFn();

function closeLightboxFn() {
    lightbox.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// ================= KEYBOARD (DESKTOP) =================
// Fase capture: jalan sebelum listener slider, jadi preventDefault()
// membuat slider di belakang lightbox tidak ikut bergeser.
document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('show')) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); prevImg(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); nextImg(); }
}, true);

// ================= SWIPE (MOBILE) =================
lightbox.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
});

lightbox.addEventListener('touchend', e => {
    const diff = e.changedTouches[0].clientX - startX;
    if (Math.abs(diff) > 50) diff < 0 ? nextImg() : prevImg();
});

function nextImg() {
    currentIndex = (currentIndex + 1) % currentImages.length;
    lightboxImg.src = currentImages[currentIndex];
}

function prevImg() {
    currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
    lightboxImg.src = currentImages[currentIndex];
}



// ================= COMMENTS SECTION =================
const MY_NAME = "juhers123@#"; // Ganti dengan nama Anda
const API_URL = "https://script.google.com/macros/s/AKfycbzS8WtB-3LqSITtVFvgKCnAh7s-tAgemLG2fyEUtBp1twJxWO0Tyt_mfxjYZfLtLg7FwA/exec";

const form = document.getElementById('comment-form');
const list = document.getElementById('comment-list');

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById('c-name').value.trim();
  const message = document.getElementById('c-message').value.trim();

  if (!name || !message) return;

  const isMe = name.trim().toLowerCase() === MY_NAME.toLowerCase();
    let realname;

    if (isMe) {
        realname = '[REAL] Juhers';
    } else if (name.trim().toLowerCase() === 'juhers') {
        realname = '[FAKE] Juhers';
    } else {
        realname = name;
    }

  await fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({ name, message })
  });

  form.reset();
  loadComments();
});

const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));

async function loadComments() {
    const res = await fetch(API_URL);
    const data = await res.json();

    list.innerHTML = data
    .slice()
    .reverse()
    .map(c => {
        const isMe = c.name.trim().toLowerCase() === MY_NAME.toLowerCase();
        const side = isMe ? 'right' : 'left';
        let realname;

        if (isMe) {
            realname = 'Juhers';
        } else if (c.name.trim().toLowerCase() === 'juhers') {
            realname = '[FAKE] Juhers';
        } else {
            realname = c.name;
        }

        const initials = c.name
        .split(' ')
        .slice(0, 2)
        .map(w => w[0])
        .join('');

        return `
        <div class="comment ${side}">
            <div class="avatar">${esc(initials)}</div>
            <div class="comment-content">
            <strong>${esc(realname)}</strong>
            <p>${esc(c.message)}</p>
            <small>${new Date(c.time).toLocaleString()}</small>
            </div>
        </div>
        `;
    })
    .join('');
}

// load komentar pertama kali
loadComments();
resourceLoaded();