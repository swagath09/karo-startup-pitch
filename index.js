function toggleNav() {
        document.getElementById('navLinks').classList.toggle('open');
    }

    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), i * 80);
        }
        });
    }, { threshold: 0.1 });

    reveals.forEach(el => observer.observe(el));

    window.addEventListener('scroll', () => {
        const nav = document.getElementById('navbar');
        nav.style.background = window.scrollY > 60
        ? 'rgba(13,13,18,0.95)'
        : 'rgba(13,13,18,0.7)';
    });

    document.querySelectorAll('.nav-links a').forEach(a => {
        a.addEventListener('click', () => {
        document.getElementById('navLinks').classList.remove('open');
        });
    });

    function animateCounters() {
        document.querySelectorAll('.stat-num').forEach(el => {
        const target = parseInt(el.textContent.replace(/\D/g,''));
        const suffix = el.textContent.replace(/[\d]/g,'').trim();
        let count = 0;
        const step = Math.ceil(target / 60);
        const timer = setInterval(() => {
            count = Math.min(count + step, target);
            el.textContent = count.toLocaleString('en-IN') + suffix;
            if (count >= target) clearInterval(timer);
        }, 25);
        });
    }

    const heroObserver = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) { animateCounters(); heroObserver.disconnect(); }
    }, { threshold: 0.5 });

    heroObserver.observe(document.querySelector('.hero-stats'));