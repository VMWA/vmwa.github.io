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
})();
