/* ============================================================
   DevCraft Studio — Landing Page JavaScript
   Fluid Gradient Edition
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

    /* ---------- Navbar Scroll Effect ---------- */
    const navbar = document.getElementById('navbar');
    const handleNavScroll = () => {
        navbar.classList.toggle('scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', handleNavScroll, { passive: true });
    handleNavScroll();

    /* ---------- Mobile Navigation ---------- */
    const burger = document.getElementById('navBurger');
    const navLinks = document.getElementById('navLinks');

    burger.addEventListener('click', () => {
        burger.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    /* ---------- Scroll Reveal (IntersectionObserver) ---------- */
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.08, rootMargin: '0px 0px -60px 0px' }
    );

    revealElements.forEach(el => revealObserver.observe(el));

    /* ---------- Smooth Scroll for Anchor Links ---------- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    /* ---------- Button Ripple Effect ---------- */
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', function (e) {
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.25);
                width: 0; height: 0;
                left: ${e.offsetX}px;
                top: ${e.offsetY}px;
                transform: translate(-50%, -50%);
                animation: ripple-effect 0.65s ease-out forwards;
                pointer-events: none;
            `;
            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 750);
        });
    });

    // Inject ripple keyframe
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes ripple-effect {
            to { width: 350px; height: 350px; opacity: 0; }
        }
    `;
    document.head.appendChild(rippleStyle);

    /* ---------- Active Nav on Scroll ---------- */
    const sections = document.querySelectorAll('section[id]');
    const navAnchors = document.querySelectorAll('.navbar__links a');

    const highlightNav = () => {
        const scrollY = window.scrollY + 120;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollY >= top && scrollY < top + height) {
                navAnchors.forEach(a => {
                    a.classList.remove('active');
                    if (a.getAttribute('href') === `#${id}`) {
                        a.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', highlightNav, { passive: true });

    /* ---------- Counter Animation for Stats ---------- */
    const statNumbers = document.querySelectorAll('.hero__stat-number');
    let statsAnimated = false;

    const animateCount = (el) => {
        const text = el.textContent;
        const match = text.match(/^([\d,]+)/);
        if (!match) return;

        const target = parseInt(match[1].replace(/,/g, ''));
        const suffix = text.replace(match[1], '');
        const duration = 2200;
        const start = performance.now();

        const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 4);
            const current = Math.floor(eased * target);
            el.textContent = current.toLocaleString() + suffix;
            if (progress < 1) requestAnimationFrame(step);
        };

        requestAnimationFrame(step);
    };

    const statsObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !statsAnimated) {
                    statsAnimated = true;
                    statNumbers.forEach(animateCount);
                    statsObserver.disconnect();
                }
            });
        },
        { threshold: 0.5 }
    );

    const heroStats = document.querySelector('.hero__stats');
    if (heroStats) statsObserver.observe(heroStats);

    /* ---------- Card Glow Follow Cursor ---------- */
    const glowCards = document.querySelectorAll('.service-card, .feature-card, .testimonial-card, .pricing-card');

    glowCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            card.style.setProperty('--mouse-x', x + '%');
            card.style.setProperty('--mouse-y', y + '%');
        });
    });

    /* ---------- 3D Tilt on Service & Pricing Cards ---------- */
    const tiltCards = document.querySelectorAll('.service-card, .pricing-card');

    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -4;
            const rotateY = ((x - centerX) / centerX) * 4;

            card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    /* ---------- Hero Blob Parallax on Mouse Move ---------- */
    const heroOrbs = document.querySelectorAll('.hero__orb');

    window.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;

        heroOrbs.forEach((orb, i) => {
            const speed = (i + 1) * 12;
            orb.style.transform += ` translate(${x * speed}px, ${y * speed}px)`;
        });
    }, { passive: true });

    /* ---------- Parallax Scroll for Blob Backgrounds ---------- */
    const parallaxSections = document.querySelectorAll('.services, .features, .portfolio, .pricing, .testimonials, .cta');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        parallaxSections.forEach(section => {
            const blobs = section.querySelectorAll('::before, ::after');
            const rect = section.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const offset = (rect.top / window.innerHeight) * -30;
                section.style.setProperty('--parallax-offset', `${offset}px`);
            }
        });
    }, { passive: true });

    /* ---------- Magnetic Button Effect ---------- */
    const magneticBtns = document.querySelectorAll('.btn--primary, .btn--outline');

    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px) translateY(-3px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });
});
