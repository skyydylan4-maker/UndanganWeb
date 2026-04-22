/**
 * =============================================
 * SCRIPT.JS - Logika Utama Undangan Pernikahan
 * =============================================
 * Berisi: Countdown, Gallery, RSVP, Animasi,
 * Copy Clipboard, Audio, Falling Petals
 * =============================================
 */

// ============================================
// GLOBALS
// ============================================
let currentGalleryIndex = 0;
let isPlaying = false;
let audio = null;
let galleryModal = null;

const galleryImages = [
    'img/gallery1.jpg',
    'img/gallery2.jpg',
    'img/gallery3.jpg',
    'img/gallery4.jpg',
    'img/gallery5.jpg',
    'img/gallery6.jpg'
];

// ============================================
// OPEN INVITATION
// ============================================
function openInvitation() {
    const opening = document.getElementById('opening');
    const mainContent = document.getElementById('main-content');
    const audioToggle = document.getElementById('audioToggle');

    // ====== AUTO-PLAY MUSIK ======
    // MUST dipanggil langsung di dalam click handler (bukan di setTimeout)
    // supaya browser autoplay policy nggak nolak.
    if (audio && WEDDING_CONFIG.MUSIC_URL && WEDDING_CONFIG.MUSIC_URL !== 'null') {
        audio.play().then(() => {
            isPlaying = true;
            const icon = document.getElementById('audioIcon');
            if (icon) icon.className = 'bi bi-music-note-beamed';
            if (audioToggle) audioToggle.classList.add('playing');
        }).catch(err => {
            console.warn('Autoplay diblokir browser, user perlu klik tombol musik manual:', err);
            isPlaying = false;
        });
    }
    // =============================

    // Animasi keluar
    opening.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    opening.style.opacity = '0';
    opening.style.transform = 'translateY(-50px)';

    setTimeout(() => {
        opening.classList.add('d-none');
        mainContent.classList.remove('d-none');
        audioToggle.classList.remove('d-none');
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Show navbar with animation
        setTimeout(() => {
            document.getElementById('mainNav').classList.add('nav-visible');
        }, 400);

        // Trigger semua reveal yang sudah visible
        setTimeout(() => {
            checkReveal();
        }, 300);

        // Mulai petals
        if (WEDDING_CONFIG.ENABLE_PETALS) {
            startPetals();
        }
    }, 800);
}

// ============================================
// NAVBAR - Scroll behavior & Active tracking
// ============================================
const navSections = ['hero', 'story', 'acara', 'galeri', 'maps', 'hadiah', 'rsvp'];
let lastScrollY = 0;
let isNavHidden = false;

function initNavbar() {
    // Create scroll progress bar
    const nav = document.getElementById('mainNav');
    const progressBar = document.createElement('div');
    progressBar.className = 'nav-scroll-progress';
    nav.appendChild(progressBar);

    // Initial check
    updateNavbarState();
    updateActiveSection();
}

function updateNavbarState() {
    const nav = document.getElementById('mainNav');
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollY / docHeight) * 100;

    // Update progress bar
    const progressBar = nav.querySelector('.nav-scroll-progress');
    if (progressBar) {
        progressBar.style.width = scrollPercent + '%';
    }

    // Scrolled state
    if (scrollY > 80) {
        nav.classList.add('nav-scrolled');
        nav.classList.remove('nav-at-top');
    } else {
        nav.classList.remove('nav-scrolled');
        nav.classList.add('nav-at-top');
    }

    // Hide on scroll down, show on scroll up
    if (scrollY > lastScrollY && scrollY > 200) {
        if (!isNavHidden) {
            nav.style.transform = 'translateY(-100%)';
            nav.style.opacity = '0';
            isNavHidden = true;
        }
    } else {
        if (isNavHidden) {
            nav.style.transform = 'translateY(0)';
            nav.style.opacity = '1';
            isNavHidden = false;
        }
    }

    lastScrollY = scrollY;
}

function updateActiveSection() {
    let currentSection = 'hero';

    navSections.forEach(sectionId => {
        const section = document.getElementById(sectionId);
        if (!section) return;

        const rect = section.getBoundingClientRect();
        if (rect.top <= 150) {
            currentSection = sectionId;
        }
    });

    // Update desktop nav links
    document.querySelectorAll('.nav-link-wedding').forEach(link => {
        link.classList.toggle('active', link.dataset.section === currentSection);
    });

    // Update mobile nav links
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.classList.toggle('active', link.dataset.section === currentSection);
    });
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (!section) return;

    const navHeight = document.getElementById('mainNav').offsetHeight;
    const targetPosition = section.offsetTop - navHeight - 10;

    window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
    });
}

// Mobile nav toggle
function toggleMobileNav() {
    const panel = document.getElementById('mobileNavPanel');
    const overlay = document.getElementById('mobileNavOverlay');
    const hamburger = document.querySelector('.navbar-hamburger');
    const isOpen = panel.classList.contains('active');

    if (isOpen) {
        closeMobileNav();
    } else {
        panel.classList.add('active');
        overlay.classList.add('active');
        hamburger.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeMobileNav() {
    const panel = document.getElementById('mobileNavPanel');
    const overlay = document.getElementById('mobileNavOverlay');
    const hamburger = document.querySelector('.navbar-hamburger');

    panel.classList.remove('active');
    overlay.classList.remove('active');
    hamburger.classList.remove('active');
    document.body.style.overflow = '';
}

// Throttled scroll for navbar
let navScrollTimeout;
function handleNavScroll() {
    if (navScrollTimeout) cancelAnimationFrame(navScrollTimeout);
    navScrollTimeout = requestAnimationFrame(() => {
        updateNavbarState();
        updateActiveSection();
    });
}

// ============================================
// COUNTDOWN TIMER
// ============================================
function startCountdown() {
    const weddingDate = new Date(WEDDING_CONFIG.WEDDING_DATE).getTime();

    function update() {
        const now = new Date().getTime();
        const diff = weddingDate - now;

        if (diff <= 0) {
            document.getElementById('days').textContent = '00';
            document.getElementById('hours').textContent = '00';
            document.getElementById('minutes').textContent = '00';
            document.getElementById('seconds').textContent = '00';
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        animateNumber('days', days);
        animateNumber('hours', hours);
        animateNumber('minutes', minutes);
        animateNumber('seconds', seconds);
    }

    update();
    setInterval(update, 1000);
}

function animateNumber(elementId, newValue) {
    const el = document.getElementById(elementId);
    const formatted = String(newValue).padStart(2, '0');

    if (el.textContent !== formatted) {
        el.style.transition = 'transform 0.3s ease, opacity 0.3s ease';
        el.style.transform = 'translateY(-10px)';
        el.style.opacity = '0';

        setTimeout(() => {
            el.textContent = formatted;
            el.style.transform = 'translateY(10px)';
            setTimeout(() => {
                el.style.transform = 'translateY(0)';
                el.style.opacity = '1';
            }, 50);
        }, 150);
    }
}

// ============================================
// SCROLL REVEAL ANIMATION
// ============================================
function checkReveal() {
    const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-rotate');
    const windowHeight = window.innerHeight;
    const offset = WEDDING_CONFIG.REVEAL_OFFSET || 100;

    reveals.forEach((el, index) => {
        const elementTop = el.getBoundingClientRect().top;
        const elementVisible = elementTop < windowHeight - offset;

        if (elementVisible) {
            // Add stagger delay if parent has stagger-children class
            const parent = el.closest('.stagger-children');
            if (parent) {
                const siblings = Array.from(parent.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale'));
                const siblingIndex = siblings.indexOf(el);
                el.style.transitionDelay = `${siblingIndex * 0.15}s`;
            }

            el.classList.add('active');
        }
    });
}

// Throttled scroll listener
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) cancelAnimationFrame(scrollTimeout);
    scrollTimeout = requestAnimationFrame(() => {
        checkReveal();
        handleNavScroll();
    });
});

// ============================================
// GALLERY MODAL
// ============================================
function initGallery() {
    galleryModal = new bootstrap.Modal(document.getElementById('galleryModal'));
}

function showGallery(index) {
    currentGalleryIndex = index;
    const modalImg = document.getElementById('modalImage');
    modalImg.style.opacity = '0';
    modalImg.style.transform = 'scale(0.9)';

    galleryModal.show();

    setTimeout(() => {
        modalImg.src = galleryImages[currentGalleryIndex];
        modalImg.style.transition = 'all 0.4s ease';
        modalImg.style.opacity = '1';
        modalImg.style.transform = 'scale(1)';
    }, 200);
}

function nextGallery() {
    currentGalleryIndex = (currentGalleryIndex + 1) % galleryImages.length;
    animateGalleryChange();
}

function prevGallery() {
    currentGalleryIndex = (currentGalleryIndex - 1 + galleryImages.length) % galleryImages.length;
    animateGalleryChange();
}

function animateGalleryChange() {
    const modalImg = document.getElementById('modalImage');

    modalImg.style.transition = 'all 0.3s ease';
    modalImg.style.opacity = '0';
    modalImg.style.transform = 'scale(0.9)';

    setTimeout(() => {
        modalImg.src = galleryImages[currentGalleryIndex];
        modalImg.style.transform = 'scale(1.03)';
        setTimeout(() => {
            modalImg.style.opacity = '1';
            modalImg.style.transform = 'scale(1)';
        }, 50);
    }, 300);
}

// Keyboard navigation for gallery
document.addEventListener('keydown', (e) => {
    if (!galleryModal || !galleryModal._isShown) return;
    if (e.key === 'ArrowLeft') prevGallery();
    if (e.key === 'ArrowRight') nextGallery();
});

// ============================================
// COPY TO CLIPBOARD
// ============================================
function copyToClipboard(text, btn) {
    navigator.clipboard.writeText(text).then(() => {
        showCopySuccess(btn);
        showToast('Berhasil disalin!');
    }).catch(() => {
        // Fallback
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showCopySuccess(btn);
        showToast('Berhasil disalin!');
    });
}

function showCopySuccess(btn) {
    if (!btn) return;

    const originalHTML = btn.innerHTML;
    const originalClasses = btn.className;

    btn.innerHTML = '<i class="bi bi-check-lg"></i>';
    btn.classList.add('copied');

    setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.className = originalClasses;
    }, 2000);
}

// ============================================
// TOAST NOTIFICATION
// ============================================
function showToast(message) {
    // Remove existing toast
    const existingToast = document.querySelector('.custom-toast');
    if (existingToast) existingToast.remove();

    const toast = document.createElement('div');
    toast.className = 'custom-toast';
    toast.innerHTML = `<i class="bi bi-check-circle-fill" style="color: var(--rose-gold);"></i> ${message}`;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('hide');
        setTimeout(() => toast.remove(), 500);
    }, 2500);
}

// ============================================
// RSVP FORM SUBMISSION
// ============================================
async function submitRSVP(event) {
    event.preventDefault();

    const btn = document.getElementById('btnSubmit');
    const form = document.getElementById('rsvpForm');

    // Loading state
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Mengirim...';

    const formData = new FormData(form);
    const data = {
        timestamp: new Date().toLocaleString('id-ID'),
        nama: formData.get('nama'),
        email: formData.get('email'),
        telepon: formData.get('telepon') || '-',
        kehadiran: formData.get('kehadiran'),
        jumlah_tamu: formData.get('jumlahtamu'),
        acara_akad: formData.get('acara_akad') ? 'Ya' : 'Tidak',
        acara_resepsi: formData.get('acara_resepsi') ? 'Ya' : 'Tidak',
        pesan: formData.get('pesan') || '-'
    };

    try {
        if (WEDDING_CONFIG.GOOGLE_SCRIPT_URL && !WEDDING_CONFIG.GOOGLE_SCRIPT_URL.includes('PASTE_')) {
            await fetch(WEDDING_CONFIG.GOOGLE_SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
        }

        showRSVPSuccess(data);
    } catch (error) {
        console.error('RSVP Error:', error);
        showRSVPSuccess(data); // tetap show success
    }
}

function showRSVPSuccess(data) {
    const form = document.getElementById('rsvpForm');
    const success = document.getElementById('rsvpSuccess');

    form.classList.add('d-none');
    success.classList.remove('d-none');

    // Tambah ucapan ke list
    if (data.pesan && data.pesan !== '-') {
        addWishToUI(data);
    }
}

function addWishToUI(data) {
    const wishesList = document.getElementById('wishesList');

    const badgeClass = data.kehadiran === 'Hadir' ? 'badge-hadir'
        : data.kehadiran === 'Tidak Hadir' ? 'badge-tidak' : 'badge-ragu';

    const wishCard = document.createElement('div');
    wishCard.className = 'wish-card';
    wishCard.style.opacity = '0';
    wishCard.style.transform = 'translateY(20px)';

    wishCard.innerHTML = `
        <div class="p-3 p-md-4">
            <div class="d-flex justify-content-between align-items-start mb-2">
                <h6 class="wish-name mb-0"><i class="bi bi-person-circle me-1"></i> ${escapeHtml(data.nama)}</h6>
                <small class="wish-time">${data.timestamp}</small>
            </div>
            <p class="wish-text mb-2">${escapeHtml(data.pesan)}</p>
            <span class="badge badge-kehadiran ${badgeClass}">${data.kehadiran}</span>
        </div>
    `;

    wishesList.prepend(wishCard);

    // Animate in
    setTimeout(() => {
        wishCard.style.transition = 'all 0.5s ease';
        wishCard.style.opacity = '1';
        wishCard.style.transform = 'translateY(0)';
    }, 50);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ============================================
// SAMPLE WISHES
// ============================================
function loadSampleWishes() {
    const sampleWishes = [
        {
            nama: 'Budi Santoso',
            pesan: 'Selamat menempuh hidup baru! Semoga menjadi keluarga yang sakinah, mawaddah, warahmah. Aamiin ya Rabbal Alamin.',
            kehadiran: 'Hadir',
            timestamp: '01/12/2025 14:30'
        },
        {
            nama: 'Ani Rahmawati',
            pesan: 'Barakallahu lakuma wa baraka alaikuma wa jama\'a bainakuma fi khair. Semoga pernikahan kalian penuh keberkahan!',
            kehadiran: 'Hadir',
            timestamp: '02/12/2025 09:15'
        },
        {
            nama: 'Dedi Kurniawan',
            pesan: 'Happy wedding Arif & Sinta! Semoga langgeng sampai Jannah. Maaf tidak bisa hadir, doa saya selalu menyertai.',
            kehadiran: 'Tidak Hadir',
            timestamp: '03/12/2025 16:45'
        }
    ];

    const wishesList = document.getElementById('wishesList');
    sampleWishes.forEach(w => {
        const badgeClass = w.kehadiran === 'Hadir' ? 'badge-hadir' : 'badge-tidak';

        const wishCard = document.createElement('div');
        wishCard.className = 'wish-card reveal';
        wishCard.innerHTML = `
            <div class="p-3 p-md-4">
                <div class="d-flex justify-content-between align-items-start mb-2">
                    <h6 class="wish-name mb-0"><i class="bi bi-person-circle me-1"></i> ${w.nama}</h6>
                    <small class="wish-time">${w.timestamp}</small>
                </div>
                <p class="wish-text mb-2">${w.pesan}</p>
                <span class="badge badge-kehadiran ${badgeClass}">${w.kehadiran}</span>
            </div>
        `;
        wishesList.appendChild(wishCard);
    });
}

// ============================================
// AUDIO PLAYER
// ============================================
function initAudio() {
    if (!WEDDING_CONFIG.MUSIC_URL || WEDDING_CONFIG.MUSIC_URL === 'null') {
        // No music configured — hide button completely
        const btn = document.getElementById('audioToggle');
        if (btn) btn.style.display = 'none';
        return;
    }

    audio = new Audio(WEDDING_CONFIG.MUSIC_URL);
    audio.loop = true;
    audio.volume = 0.3;
    audio.preload = 'auto';

    // Error handling
    audio.addEventListener('error', function () {
        console.warn('Audio file gagal dimuat:', WEDDING_CONFIG.MUSIC_URL);
        const btn = document.getElementById('audioToggle');
        if (btn) btn.style.display = 'none';
    });
}

function toggleAudio() {
    if (!audio) {
        showToast('Musik belum dikonfigurasi');
        return;
    }

    isPlaying = !isPlaying;
    const icon = document.getElementById('audioIcon');
    const btn = document.getElementById('audioToggle');

    if (isPlaying) {
        // Browser autoplay policy: play() returns a Promise
        const playPromise = audio.play();
        if (playPromise !== undefined) {
            playPromise.then(() => {
                icon.className = 'bi bi-music-note-beamed';
                btn.classList.add('playing');
            }).catch(err => {
                console.warn('Autoplay blocked:', err);
                isPlaying = false;
                showToast('Klik tombol musik lagi untuk mulai');
            });
        }
    } else {
        audio.pause();
        icon.className = 'bi bi-pause-fill';
        btn.classList.remove('playing');
    }
}

// ============================================
// FALLING PETALS ANIMATION
// ============================================
function startPetals() {
    createPetal();
    setInterval(createPetal, WEDDING_CONFIG.PETAL_INTERVAL || 2000);
}

function createPetal() {
    const petal = document.createElement('div');
    petal.className = 'petal';

    // Random position & size
    const startX = Math.random() * window.innerWidth;
    const size = 12 + Math.random() * 16;
    const duration = 6 + Math.random() * 6;
    const delay = Math.random() * 2;

    // SVG petal shapes
    const petals = [
        `<svg viewBox="0 0 24 24"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c1.5-3 2-7 0-10-2-3-6-3-8-1 2-5 7-8 12-9z" fill="#D4A0A7" opacity="0.6"/></svg>`,
        `<svg viewBox="0 0 24 24"><path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 008 20c4 0 8.5-3.5 9-12z" fill="#B76E79" opacity="0.5"/></svg>`,
        `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" fill="#E8D5A3" opacity="0.5"/></svg>`,
        `<svg viewBox="0 0 24 24"><path d="M12 2l3 9h9l-7 5 3 9-8-6-8 6 3-9-7-5h9z" fill="#D4A0A7" opacity="0.4" transform="scale(0.6) translate(8,8)"/></svg>`
    ];

    petal.innerHTML = petals[Math.floor(Math.random() * petals.length)];
    petal.style.left = `${startX}px`;
    petal.style.width = `${size}px`;
    petal.style.height = `${size}px`;

    petal.style.animation = `fallingPetal ${duration}s ease-in-out ${delay}s forwards`;

    document.body.appendChild(petal);

    // Cleanup setelah animasi selesai
    setTimeout(() => {
        petal.remove();
    }, (duration + delay) * 1000);
}

// ============================================
// PARALLAX EFFECT (ring section)
// ============================================
function initParallax() {
    window.addEventListener('scroll', () => {
        const ring = document.querySelector('.ring-image-wrapper');
        if (!ring) return;

        const rect = ring.getBoundingClientRect();
        const scrolled = window.scrollY;

        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const offset = (rect.top - window.innerHeight / 2) * 0.1;
            ring.style.transform = `translateY(${offset}px)`;
        }
    });
}

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    startCountdown();
    initGallery();
    initAudio();
    initNavbar();
    initParallax();
    loadSampleWishes();
    checkReveal();
});
