(function() {
    const root = document.documentElement;
    const nav = document.querySelector('.nav');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileQuery = window.matchMedia('(max-width: 768px)');

    function isOpen() {
        return nav.classList.contains('active');
    }

    function setMenuOpen(open) {
        hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
        hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
        nav.classList.toggle('active', open);
        root.classList.toggle('nav-open', open);
    }

    hamburger.addEventListener('click', () => {
        setMenuOpen(!isOpen());
    });

    navLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            if (!isOpen()) {
                return;
            }

            const href = link.getAttribute('href');
            const target = href && href.startsWith('#') ? document.querySelector(href) : null;

            setMenuOpen(false);

            if (target) {
                event.preventDefault();
                const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
                target.scrollIntoView({ behavior: behavior, block: 'start' });
                history.pushState(null, '', href);
            }
        });
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && isOpen()) {
            setMenuOpen(false);
            hamburger.focus();
        }
    });

    mobileQuery.addEventListener('change', (event) => {
        if (!event.matches && isOpen()) {
            setMenuOpen(false);
        }
    });

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!reduceMotion && 'IntersectionObserver' in window) {
        const revealItems = document.querySelectorAll([
            'main > section:not(#hero) > h2',
            '.service',
            '.collaboration-lede',
            '.collaboration-mode',
            '.collaboration-note',
            '.tech-group',
            '.project-card',
            '.reviews .card',
            '.community-inner',
            '.contact-section > *'
        ].join(', '));

        const observer = new IntersectionObserver((entries) => {
            entries
                .filter((entry) => entry.isIntersecting)
                .forEach((entry, index) => {
                    entry.target.style.setProperty('--reveal-delay', `${index * 0.08}s`);
                    entry.target.classList.add('is-in');
                    observer.unobserve(entry.target);
                });
        }, {
            rootMargin: '0px 0px -8% 0px'
        });

        root.classList.add('js-reveal');
        revealItems.forEach((item) => {
            item.classList.add('reveal');
            observer.observe(item);
        });
    }
})();
