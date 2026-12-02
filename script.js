document.addEventListener('DOMContentLoaded', () => {
    // 1. Reading Progress Bar & Active Navbar Highlight
    const progressBar = document.getElementById('reading-progress');
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-item');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = `${scrollPercent}%`;

        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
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
    });

    // 2. Dark / Light Mode Toggle
    const themeToggle = document.getElementById('theme-toggle');
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        themeToggle.textContent = isDark ? '☀️' : '🌙';
    });

    // 3. Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });

    navItems.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
        });
    });

    // 4. Interactive Tabs untuk Strategi Kebudayaan & Kelembagaan
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const target = button.getAttribute('data-tab');

            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            button.classList.add('active');
            document.getElementById(target).classList.add('active');
        });
    });

    // 5. Pencarian Real-Time Daftar Pustaka
    const searchInput = document.getElementById('search-ref');
    const refItems = document.querySelectorAll('#reference-list li');

    searchInput.addEventListener('input', (e) => {
        const keyword = e.target.value.toLowerCase();
        refItems.forEach(item => {
            const text = item.textContent.toLowerCase();
            item.style.display = text.includes(keyword) ? 'block' : 'none';
        });
    });

    // 6. Tombol Salin Sitasi Akademik (APA Style)
    const citeBtn = document.getElementById('cite-btn');
    const toast = document.getElementById('toast');

    citeBtn.addEventListener('click', () => {
        const citationText = "Ashari, M. R. B., Praditya, N. D., Aditya, M. R., & Pratama, R. N. (2026). Menuju Baldatun Thayyibatun wa Rabbun Ghafur: Bedah Kritis Poin Kelima MKCH dalam Melawan Patologi Korupsi di Indonesia. Artikel Ilmiah Al-Islam dan Kemuhammadiyahan (AIK), Universitas Muhammadiyah Malang.";
        
        navigator.clipboard.writeText(citationText).then(() => {
            toast.classList.add('show');
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        });
    });
});document.addEventListener('DOMContentLoaded', () => {
    // 1. Reading Progress Bar & Active Navbar Highlight
    const progressBar = document.getElementById('reading-progress');
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-item');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = `${scrollPercent}%`;

        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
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
    });

    // 2. Dark / Light Mode Toggle
    const themeToggle = document.getElementById('theme-toggle');
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        themeToggle.textContent = isDark ? '☀️' : '🌙';
    });

    // 3. Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });

    navItems.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
        });
    });

    // 4. Interactive Tabs untuk Strategi Kebudayaan & Kelembagaan
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const target = button.getAttribute('data-tab');

            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            button.classList.add('active');
            document.getElementById(target).classList.add('active');
        });
    });

    // 5. Pencarian Real-Time Daftar Pustaka
    const searchInput = document.getElementById('search-ref');
    const refItems = document.querySelectorAll('#reference-list li');

    searchInput.addEventListener('input', (e) => {
        const keyword = e.target.value.toLowerCase();
        refItems.forEach(item => {
            const text = item.textContent.toLowerCase();
            item.style.display = text.includes(keyword) ? 'block' : 'none';
        });
    });

    // 6. Tombol Salin Sitasi Akademik (APA Style)
    const citeBtn = document.getElementById('cite-btn');
    const toast = document.getElementById('toast');

    citeBtn.addEventListener('click', () => {
        const citationText = "Ashari, M. R. B., Praditya, N. D., Aditya, M. R., & Pratama, R. N. (2026). Menuju Baldatun Thayyibatun wa Rabbun Ghafur: Bedah Kritis Poin Kelima MKCH dalam Melawan Patologi Korupsi di Indonesia. Artikel Ilmiah Al-Islam dan Kemuhammadiyahan (AIK), Universitas Muhammadiyah Malang.";
        
        navigator.clipboard.writeText(citationText).then(() => {
            toast.classList.add('show');
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        });
    });
});