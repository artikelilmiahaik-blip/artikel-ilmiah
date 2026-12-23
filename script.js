document.addEventListener('DOMContentLoaded', () => {
    const ARTICLE_URL = 'https://artikelilmiahaik-blip.github.io/artikel-ilmiah/';

    // 1. Reading Progress Bar & Active Navbar Highlight
    const progressBar = document.getElementById('reading-progress');
    const sections = document.querySelectorAll('main section[id]');
    const navItems = document.querySelectorAll('.nav-item');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
        if (progressBar) progressBar.style.width = `${scrollPercent}%`;

        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 130;
            if (scrollTop >= sectionTop) {
                currentSection = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${currentSection}`) {
                item.classList.add('active');
            }
        });
    }, { passive: true });

    // 2. Dark / Light Mode Toggle (dengan persistensi localStorage)
    const themeToggle = document.getElementById('theme-toggle');
    if (localStorage.getItem('mkch_theme') === 'dark') {
        document.body.classList.add('dark-mode');
        if (themeToggle) themeToggle.textContent = '☀️';
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const isDark = document.body.classList.contains('dark-mode');
            themeToggle.textContent = isDark ? '☀️' : '🌙';
            localStorage.setItem('mkch_theme', isDark ? 'dark' : 'light');
        });
    }

    // 3. Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('open');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
        });

        navItems.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // 4. Interactive Tabs untuk Strategi Kebudayaan & Kelembagaan
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const target = button.getAttribute('data-tab');

            tabButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.setAttribute('aria-selected', 'false');
            });
            tabContents.forEach(content => content.classList.remove('active'));

            button.classList.add('active');
            button.setAttribute('aria-selected', 'true');
            const targetEl = document.getElementById(target);
            if (targetEl) targetEl.classList.add('active');
        });
    });

    // 5. Pencarian Real-Time Daftar Pustaka
    const searchInput = document.getElementById('search-ref');
    const refItems = document.querySelectorAll('#reference-list li');

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const keyword = e.target.value.toLowerCase().trim();
            refItems.forEach(item => {
                const text = item.textContent.toLowerCase();
                item.style.display = text.includes(keyword) ? 'block' : 'none';
            });
        });
    }

    // Helper Notifikasi Toast
    const toast = document.getElementById('toast');
    let toastTimer;
    function showToast(message) {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // Helper Copy Text yang kompatibel di semua browser & perangkat
    async function copyToClipboard(text) {
        if (navigator.clipboard && window.isSecureContext) {
            try {
                await navigator.clipboard.writeText(text);
                return true;
            } catch {
                // Lanjut ke fallback textarea
            }
        }
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.top = '-9999px';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        let success = false;
        try {
            success = document.execCommand('copy');
        } catch {
            success = false;
        }
        document.body.removeChild(textarea);
        return success;
    }

    // 6. Tombol Salin Sitasi Akademik (APA Style + URL GitHub Pages)
    const citeBtn = document.getElementById('cite-btn');
    if (citeBtn) {
        citeBtn.addEventListener('click', async () => {
            const citationText = `Ashari, M. R. B., Praditya, N. D., Aditya, M. R., & Pratama, R. N. (2026). Menuju Baldatun Thayyibatun wa Rabbun Ghafur: Bedah Kritis Poin Kelima MKCH dalam Melawan Patologi Korupsi di Indonesia. Artikel Ilmiah Al-Islam dan Kemuhammadiyahan (AIK), Universitas Muhammadiyah Malang. ${ARTICLE_URL}`;
            const copied = await copyToClipboard(citationText);
            showToast(copied ? 'Sitasi artikel berhasil disalin ke clipboard!' : 'Gagal menyalin sitasi.');
        });
    }

    // 7. Fitur Like & Share
    const BASE_LIKES = 89;
    const BASE_SHARES = 50;

    const likeButtons = [
        document.getElementById('like-btn'),
        document.getElementById('like-btn-bottom')
    ].filter(Boolean);

    const shareButtons = [
        document.getElementById('share-btn'),
        document.getElementById('share-btn-bottom')
    ].filter(Boolean);

    const savedLikes = parseInt(localStorage.getItem('mkch_like_count'), 10);
    let likeCount = Number.isNaN(savedLikes) ? BASE_LIKES : savedLikes;
    let isLiked = localStorage.getItem('mkch_is_liked') === 'true';

    const savedShares = parseInt(localStorage.getItem('mkch_share_count'), 10);
    let shareCount = Number.isNaN(savedShares) ? BASE_SHARES : savedShares;
    let hasShared = localStorage.getItem('mkch_has_shared') === 'true';

    function renderLikeState(animate = false) {
        likeButtons.forEach((btn, idx) => {
            const icon = btn.querySelector('.social-icon');
            const label = btn.querySelector('.social-label');
            const countEl = btn.querySelector('.social-count');

            if (countEl) countEl.textContent = likeCount;
            btn.setAttribute('aria-pressed', String(isLiked));

            if (isLiked) {
                btn.classList.add('liked');
                if (icon) icon.textContent = '❤️';
                if (label) label.textContent = 'Disukai';
            } else {
                btn.classList.remove('liked');
                if (icon) icon.textContent = '🤍';
                if (label) label.textContent = idx === 0 ? 'Suka' : 'Sukai Artikel';
            }

            if (animate && icon) {
                icon.classList.remove('pop-anim');
                void icon.offsetWidth;
                icon.classList.add('pop-anim');
            }
        });
    }

    function renderShareState() {
        shareButtons.forEach(btn => {
            const label = btn.querySelector('.social-label');
            const countEl = btn.querySelector('.social-count');
            if (countEl) countEl.textContent = shareCount;
            if (hasShared) {
                btn.classList.add('shared');
                if (label) label.textContent = 'Dibagikan';
            } else {
                btn.classList.remove('shared');
                if (label) label.textContent = 'Bagikan';
            }
        });
    }

    function incrementShareCount() {
        if (!hasShared) {
            hasShared = true;
            shareCount += 1;
            localStorage.setItem('mkch_has_shared', 'true');
            localStorage.setItem('mkch_share_count', String(shareCount));
            renderShareState();
        }
    }

    renderLikeState(false);
    renderShareState();

    likeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            isLiked = !isLiked;
            likeCount = isLiked ? likeCount + 1 : Math.max(BASE_LIKES, likeCount - 1);
            localStorage.setItem('mkch_is_liked', String(isLiked));
            localStorage.setItem('mkch_like_count', String(likeCount));
            renderLikeState(true);
            showToast(isLiked ? 'Terima kasih! Anda menyukai artikel ini.' : 'Tanda suka dibatalkan.');
        });
    });

    // Setup Modal Share dengan URL resmi GitHub Pages
    const shareModal = document.getElementById('share-modal');
    const closeShareModalBtn = document.getElementById('close-share-modal');
    const shareUrlInput = document.getElementById('share-url-input');
    const copyShareUrlBtn = document.getElementById('copy-share-url');
    const nativeShareBtn = document.getElementById('native-share-btn');

    const shareTitle = 'Menuju Baldatun Thayyibatun wa Rabbun Ghafur — Artikel Ilmiah AIK UMM';
    const shareText = 'Baca Artikel Ilmiah AIK UMM: Bedah Kritis Poin Kelima MKCH dalam Melawan Patologi Korupsi di Indonesia';

    function openShareModal() {
        if (!shareModal) return;
        const encodedUrl = encodeURIComponent(ARTICLE_URL);
        const encodedText = encodeURIComponent(shareText);
        const encodedFull = encodeURIComponent(`${shareText}\n\n${ARTICLE_URL}`);

        if (shareUrlInput) shareUrlInput.value = ARTICLE_URL;

        const waLink = document.getElementById('share-wa');
        const xLink = document.getElementById('share-x');
        const tgLink = document.getElementById('share-tg');
        const fbLink = document.getElementById('share-fb');

        if (waLink) waLink.href = `https://wa.me/?text=${encodedFull}`;
        if (xLink) xLink.href = `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`;
        if (tgLink) tgLink.href = `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`;
        if (fbLink) fbLink.href = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;

        if (nativeShareBtn) {
            nativeShareBtn.hidden = !navigator.share;
        }

        shareModal.hidden = false;
    }

    function closeShareModal() {
        if (shareModal) shareModal.hidden = true;
    }

    shareButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            openShareModal();
        });
    });

    if (nativeShareBtn) {
        nativeShareBtn.addEventListener('click', async () => {
            if (!navigator.share) return;
            try {
                await navigator.share({
                    title: shareTitle,
                    text: shareText,
                    url: ARTICLE_URL
                });
                incrementShareCount();
                closeShareModal();
                showToast('Artikel berhasil dibagikan!');
            } catch (err) {
                if (err.name !== 'AbortError') {
                    showToast('Gagal membuka menu berbagi sistem.');
                }
            }
        });
    }

    if (closeShareModalBtn) {
        closeShareModalBtn.addEventListener('click', closeShareModal);
    }

    if (shareModal) {
        shareModal.addEventListener('click', (e) => {
            if (e.target === shareModal) closeShareModal();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && shareModal && !shareModal.hidden) {
            closeShareModal();
        }
    });

    document.querySelectorAll('.share-option').forEach(link => {
        link.addEventListener('click', () => {
            incrementShareCount();
            showToast('Membuka aplikasi untuk berbagi...');
            setTimeout(closeShareModal, 400);
        });
    });

    if (copyShareUrlBtn && shareUrlInput) {
        copyShareUrlBtn.addEventListener('click', async () => {
            const copied = await copyToClipboard(ARTICLE_URL);
            if (copied) {
                incrementShareCount();
                copyShareUrlBtn.textContent = 'Tersalin ✓';
                showToast('Tautan artikel berhasil disalin!');
                setTimeout(() => {
                    copyShareUrlBtn.textContent = 'Salin Tautan';
                }, 2000);
            } else {
                shareUrlInput.select();
                showToast('Silakan tekan Ctrl+C untuk menyalin tautan.');
            }
        });
    }
});
