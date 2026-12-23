/* ============================================================
   Girls in CTF — RE:HACK
   Lightweight interactions: typing hero, scroll reveal, nav state
   ============================================================ */

(function () {
    'use strict';

    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- 1. Hero typing effect ---------- */
    var typedEl = document.getElementById('typed');

    if (typedEl) {
        var phrases = [
            './init --event girls_in_ctf',
            'sudo join --community re:hack',
            'nmap -sV girls-in-ctf.local',
            'flag{h4ck_th3_p4tr14rchy}'
        ];

        if (reduceMotion) {
            typedEl.textContent = phrases[0];
        } else {
            var phraseIndex = 0;
            var charIndex = 0;
            var deleting = false;

            var tick = function () {
                var current = phrases[phraseIndex];

                if (!deleting) {
                    charIndex++;
                    typedEl.textContent = current.slice(0, charIndex);

                    if (charIndex === current.length) {
                        deleting = true;
                        window.setTimeout(tick, 1900);
                        return;
                    }
                    window.setTimeout(tick, 52 + Math.random() * 46);
                } else {
                    charIndex--;
                    typedEl.textContent = current.slice(0, charIndex);

                    if (charIndex === 0) {
                        deleting = false;
                        phraseIndex = (phraseIndex + 1) % phrases.length;
                        window.setTimeout(tick, 380);
                        return;
                    }
                    window.setTimeout(tick, 26);
                }
            };

            window.setTimeout(tick, 700);
        }
    }

    /* ---------- 2. Reveal on scroll ---------- */
    var revealEls = document.querySelectorAll('.reveal');

    if (!('IntersectionObserver' in window) || reduceMotion) {
        revealEls.forEach(function (el) { el.classList.add('in'); });
    } else {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

        revealEls.forEach(function (el) { observer.observe(el); });
    }

    /* ---------- 3. Active nav link (safety net for non-classed pages) ---------- */
    var path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(function (link) {
        var href = link.getAttribute('href');
        if (href === path) link.classList.add('is-active');
    });

    /* ---------- 4. Subtle parallax on terminal (desktop only) ---------- */
    var terminal = document.querySelector('.terminal');

    if (terminal && !reduceMotion && window.matchMedia('(pointer: fine)').matches) {
        window.addEventListener('mousemove', function (e) {
            var x = (e.clientX / window.innerWidth - 0.5) * 8;
            var y = (e.clientY / window.innerHeight - 0.5) * 8;
            terminal.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
        }, { passive: true });
    }
})();