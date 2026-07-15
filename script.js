/* ==========================================================================
   PRAVIN K R — PORTFOLIO SCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------------- Footer year ---------------- */
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ---------------- Mobile menu ---------------- */
    const menuToggle = document.getElementById('menuToggle');
    const tabs = document.getElementById('tabs');
    if (menuToggle && tabs) {
        menuToggle.addEventListener('click', () => {
            const isOpen = tabs.classList.toggle('open');
            menuToggle.classList.toggle('open', isOpen);
            menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });
        tabs.querySelectorAll('.tab').forEach(t => {
            t.addEventListener('click', () => {
                tabs.classList.remove('open');
                menuToggle.classList.remove('open');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    /* ---------------- Scroll-spy active tab ---------------- */
    const sections = document.querySelectorAll('main section[id]');
    const tabLinks = document.querySelectorAll('.tab');
    const spyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                tabLinks.forEach(l => l.classList.remove('active'));
                const activeLink = document.querySelector(`.tab[data-tab="${entry.target.id}"]`);
                if (activeLink) activeLink.classList.add('active');
            }
        });
    }, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });
    sections.forEach(s => spyObserver.observe(s));

    /* ---------------- Reveal on scroll ---------------- */
    const revealEls = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    revealEls.forEach((el, i) => {
        el.style.transitionDelay = reduceMotion ? '0s' : `${(i % 4) * 0.08}s`;
        revealObserver.observe(el);
    });

    /* ---------------- Skill bar fill on reveal ---------------- */
    const bars = document.querySelectorAll('.bar-fill');
    const barObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const fill = entry.target.dataset.fill || 0;
                entry.target.style.width = fill + '%';
                barObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.4 });
    bars.forEach(b => barObserver.observe(b));

    /* ---------------- Animated counters ---------------- */
    const counters = document.querySelectorAll('.stat-num');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseFloat(entry.target.dataset.count);
                const isDecimal = String(target).includes('.');
                let current = 0;
                const duration = 1200;
                const start = performance.now();
                function tick(now) {
                    const progress = Math.min((now - start) / duration, 1);
                    current = target * progress;
                    entry.target.textContent = isDecimal ? current.toFixed(2) : Math.floor(current);
                    if (progress < 1) requestAnimationFrame(tick);
                    else entry.target.textContent = isDecimal ? target.toFixed(2) : target;
                }
                requestAnimationFrame(tick);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    counters.forEach(c => counterObserver.observe(c));

    /* ---------------- Hero terminal typing effect ---------------- */
    const typedCmd = document.getElementById('typedCmd');
    const typedOutput = document.getElementById('typedOutput');
    const cmdCursor = document.getElementById('cmdCursor');

    const command = 'whoami --verbose';
    const outputLines = [
        '<span class="hl-name">Pravin K R</span>',
        '<span class="hl-role">Computer Science Engineer · App Developer</span>',
        'Location: Dharmapuri, Tamil Nadu, India',
        'Focus: <span class="hl-tag"> AI APP Development</span> · <span class="hl-tag"> UI/UX Design</span> · <span class="hl-tag">Web Development</span>',
        'Status: Pursuing BE.CSE — CGPA 7.68'
    ];

    function typeCommand(text, el, speed, callback) {
        if (reduceMotion) { el.textContent = text; callback && callback(); return; }
        let i = 0;
        (function step() {
            if (i <= text.length) {
                el.textContent = text.slice(0, i);
                i++;
                setTimeout(step, speed);
            } else {
                callback && callback();
            }
        })();
    }

    function printOutput(lines, container) {
        if (!container) return;
        lines.forEach((line, idx) => {
            const p = document.createElement('p');
            p.className = 'out-line';
            p.innerHTML = line;
            p.style.animationDelay = `${idx * 0.18}s`;
            container.appendChild(p);
        });
        if (cmdCursor) cmdCursor.style.display = 'none';
    }

    if (typedCmd) {
        setTimeout(() => {
            typeCommand(command, typedCmd, 55, () => {
                setTimeout(() => printOutput(outputLines, typedOutput), 200);
            });
        }, 500);
    }

    /* ---------------- Matrix-style rain canvas (hero backdrop) ---------------- */
    const canvas = document.getElementById('rain-canvas');
    if (canvas && !reduceMotion) {
        const ctx = canvas.getContext('2d');
        let width, height, columns, drops;
        const glyphs = '01</>{}[]#;=+PYTHONJAVASQLCSS'.split('');

        function resizeCanvas() {
            const hero = document.querySelector('.hero');
            width = canvas.width = window.innerWidth;
            height = canvas.height = hero ? hero.offsetHeight : window.innerHeight;
            const fontSize = 15;
            columns = Math.floor(width / fontSize);
            drops = new Array(columns).fill(0).map(() => Math.random() * -100);
        }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        function draw() {
            ctx.fillStyle = 'rgba(10,14,20,0.08)';
            ctx.fillRect(0, 0, width, height);
            ctx.font = '15px "JetBrains Mono", monospace';
            for (let i = 0; i < drops.length; i++) {
                const text = glyphs[Math.floor(Math.random() * glyphs.length)];
                const amber = Math.random() > 0.94;
                ctx.fillStyle = amber ? 'rgba(227,179,65,0.55)' : 'rgba(86,212,221,0.28)';
                ctx.fillText(text, i * 15, drops[i] * 15);
                if (drops[i] * 15 > height && Math.random() > 0.975) drops[i] = 0;
                drops[i]++;
            }
            requestAnimationFrame(draw);
        }
        requestAnimationFrame(draw);
    }

    /* ---------------- Custom cursor ---------------- */
    const cursorDot = document.getElementById('cursorDot');
    if (cursorDot && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
        window.addEventListener('mousemove', (e) => {
            cursorDot.style.left = e.clientX + 'px';
            cursorDot.style.top = e.clientY + 'px';
        });
        document.querySelectorAll('a, button, .project-card, .exp-card, .pill, .social-btn').forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorDot.style.width = '30px';
                cursorDot.style.height = '30px';
                cursorDot.style.background = 'rgba(227,179,65,0.15)';
            });
            el.addEventListener('mouseleave', () => {
                cursorDot.style.width = '16px';
                cursorDot.style.height = '16px';
                cursorDot.style.background = 'transparent';
            });
        });
    }

    /* ---------------- Project card mouse-follow glow ---------------- */
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
            card.style.setProperty('--my', `${e.clientY - rect.top}px`);
        });
    });

    /* ---------------- Contact form (front-end only) ---------------- */
    const contactForm = document.getElementById('contactForm');
    const formNote = document.getElementById('formNote');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('fname').value.trim();
            const email = document.getElementById('femail').value.trim();
            const msg = document.getElementById('fmsg').value.trim();
            if (!name || !email || !msg) return;

            const subject = encodeURIComponent(`Portfolio contact from ${name}`);
            const body = encodeURIComponent(`${msg}\n\n— ${name} (${email})`);
            window.location.href = `mailto:krpravinpravin05@gmail.com?subject=${subject}&body=${body}`;

            formNote.textContent = '✓ Opening your mail client...';
            contactForm.reset();
            setTimeout(() => { formNote.textContent = ''; }, 4000);
        });
    }

    /* ---------------- Back to top ---------------- */
    const toTop = document.getElementById('toTop');
    if (toTop) {
        toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));
    }

    /* ---------------- Tab bar smooth-scroll offset already handled via CSS scroll-padding ---------------- */
});