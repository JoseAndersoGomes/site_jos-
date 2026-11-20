/* Meu Mundo NBA — interações do site editorial */
(function () {
    'use strict';

    document.documentElement.classList.add('js');

    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* Cabeçalho: fundo sólido ao rolar ------------------------------------- */
    var header = document.querySelector('[data-header]');

    function updateHeader() {
        if (!header || header.classList.contains('site-header--solid')) return;
        header.classList.toggle('is-scrolled', window.scrollY > 32);
    }

    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });

    /* Menu mobile ----------------------------------------------------------- */
    var toggle = document.querySelector('[data-menu-toggle]');
    var nav = document.getElementById('siteNav');

    function closeMenu() {
        if (!toggle || !nav) return;
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Abrir menu');
        nav.classList.remove('is-open');
        document.body.classList.remove('menu-open');
    }

    if (toggle && nav) {
        toggle.addEventListener('click', function () {
            var isOpen = toggle.getAttribute('aria-expanded') === 'true';
            if (isOpen) {
                closeMenu();
            } else {
                toggle.setAttribute('aria-expanded', 'true');
                toggle.setAttribute('aria-label', 'Fechar menu');
                nav.classList.add('is-open');
                document.body.classList.add('menu-open');
            }
        });

        nav.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', closeMenu);
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape') closeMenu();
        });

        window.addEventListener('resize', function () {
            if (window.innerWidth > 960) closeMenu();
        });
    }

    /* Revelação ao rolar ---------------------------------------------------- */
    var revealItems = document.querySelectorAll('[data-reveal]');

    if (revealItems.length) {
        revealItems.forEach(function (item) {
            var delay = item.getAttribute('data-delay');
            if (delay) item.style.transitionDelay = delay + 'ms';
        });

        if (reduceMotion || !('IntersectionObserver' in window)) {
            revealItems.forEach(function (item) {
                item.classList.add('is-visible');
            });
        } else {
            var revealObserver = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add('is-visible');
                    revealObserver.unobserve(entry.target);
                });
            }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

            revealItems.forEach(function (item) {
                revealObserver.observe(item);
            });
        }
    }

    /* Contadores ------------------------------------------------------------ */
    var counters = document.querySelectorAll('[data-count]');

    function animateCounter(element) {
        var target = parseInt(element.getAttribute('data-count'), 10);
        var suffix = element.getAttribute('data-suffix') || '';
        var plain = element.hasAttribute('data-plain');
        var duration = 1400;
        var start = null;

        function frame(timestamp) {
            if (!start) start = timestamp;
            var progress = Math.min((timestamp - start) / duration, 1);
            var eased = 1 - Math.pow(1 - progress, 3);
            var value = Math.round(target * eased);
            element.textContent = (plain ? String(value) : value.toLocaleString('pt-BR')) + suffix;

            if (progress < 1) {
                window.requestAnimationFrame(frame);
            }
        }

        window.requestAnimationFrame(frame);
    }

    if (counters.length) {
        if (reduceMotion || !('IntersectionObserver' in window)) {
            counters.forEach(function (counter) {
                var target = parseInt(counter.getAttribute('data-count'), 10);
                var suffix = counter.getAttribute('data-suffix') || '';
                counter.textContent = (counter.hasAttribute('data-plain') ? String(target) : target.toLocaleString('pt-BR')) + suffix;
            });
        } else {
            var counterObserver = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;
                    animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                });
            }, { threshold: 0.45 });

            counters.forEach(function (counter) {
                counterObserver.observe(counter);
            });
        }
    }
})();
