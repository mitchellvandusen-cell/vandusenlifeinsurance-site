/* ==========================================================================
   Van Dusen Life Insurance — Shared JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

    // =========================================================================
    // 1. Navbar Scroll Effect
    // =========================================================================
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // =========================================================================
    // 2. Active Nav Link Highlighting
    // =========================================================================
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.navbar .nav-link');
    navLinks.forEach(function (link) {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
        // Handle dropdown parent active state
        if (link.closest('.dropdown')) {
            const dropdownItems = link.closest('.dropdown').querySelectorAll('.dropdown-item');
            dropdownItems.forEach(function (item) {
                if (item.getAttribute('href') === currentPage) {
                    link.closest('.dropdown').querySelector('.nav-link').classList.add('active');
                }
            });
        }
    });

    // Also check dropdown items for active state
    const dropdownItems = document.querySelectorAll('.dropdown-item');
    dropdownItems.forEach(function (item) {
        if (item.getAttribute('href') === currentPage) {
            const parentDropdown = item.closest('.dropdown');
            if (parentDropdown) {
                parentDropdown.querySelector('.nav-link').classList.add('active');
            }
        }
    });

    // =========================================================================
    // 3. Scroll Reveal Animations
    // =========================================================================
    function reveal() {
        var elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
        for (var i = 0; i < elements.length; i++) {
            var windowHeight = window.innerHeight;
            var elementTop = elements[i].getBoundingClientRect().top;
            if (elementTop < windowHeight - 100) {
                elements[i].classList.add('active');
            }
        }
    }
    window.addEventListener('scroll', reveal);
    reveal();

    // =========================================================================
    // 4. Back to Top Button
    // =========================================================================
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 400) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });
        backToTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // =========================================================================
    // 5. Stat Counter Animation
    // =========================================================================
    const statNumbers = document.querySelectorAll('.stat-number[data-target]');
    let statsAnimated = false;

    function animateStats() {
        if (statsAnimated) return;
        const statsSection = document.querySelector('.stats-section');
        if (!statsSection) return;

        var rect = statsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            statsAnimated = true;
            statNumbers.forEach(function (stat) {
                var target = parseInt(stat.getAttribute('data-target'));
                var suffix = stat.getAttribute('data-suffix') || '';
                var prefix = stat.getAttribute('data-prefix') || '';
                var duration = 2000;
                var start = 0;
                var startTime = null;

                function animate(timestamp) {
                    if (!startTime) startTime = timestamp;
                    var progress = Math.min((timestamp - startTime) / duration, 1);
                    // Ease out
                    var eased = 1 - Math.pow(1 - progress, 3);
                    var current = Math.floor(eased * target);
                    stat.textContent = prefix + current.toLocaleString() + suffix;
                    if (progress < 1) {
                        requestAnimationFrame(animate);
                    }
                }

                requestAnimationFrame(animate);
            });
        }
    }
    window.addEventListener('scroll', animateStats);
    animateStats();

    // =========================================================================
    // 6. Testimonial Review System (reviews page)
    // =========================================================================
    const reviewForm = document.getElementById('reviewForm');
    const container = document.getElementById('reviews-container');
    const reviewModalEl = document.getElementById('reviewModal');

    if (reviewForm && container && reviewModalEl) {
        var reviewModal = new bootstrap.Modal(reviewModalEl);
        var scrollInterval;

        function checkAndEnableCycling() {
            var cards = container.querySelectorAll('.testimonial-card');
            if (cards.length >= 5) {
                container.classList.add('cycling-mode');
                var notice = document.getElementById('cycle-notice');
                if (notice) notice.style.display = 'block';

                if (!scrollInterval) {
                    scrollInterval = setInterval(function () {
                        container.scrollLeft += 1;
                        if (container.scrollLeft >= (container.scrollWidth - container.clientWidth)) {
                            container.scrollLeft = 0;
                        }
                    }, 20);

                    container.addEventListener('mouseenter', function () {
                        clearInterval(scrollInterval);
                        scrollInterval = null;
                    });
                    container.addEventListener('mouseleave', function () {
                        scrollInterval = setInterval(function () {
                            container.scrollLeft += 1;
                            if (container.scrollLeft >= (container.scrollWidth - container.clientWidth)) {
                                container.scrollLeft = 0;
                            }
                        }, 20);
                    });
                }
            }
        }

        reviewForm.addEventListener('submit', function (e) {
            e.preventDefault();

            var name = document.getElementById('reviewName').value;
            var loc = document.getElementById('reviewLocation').value;
            var comment = document.getElementById('reviewComment').value;

            var rating = 0;
            var stars = document.getElementsByName('rating');
            for (var i = 0; i < stars.length; i++) {
                if (stars[i].checked) rating = parseInt(stars[i].value);
            }

            if (rating === 5) {
                var newCard = document.createElement('div');
                newCard.className = 'testimonial-card reveal active';
                newCard.innerHTML =
                    '<div class="star-rating"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></div>' +
                    '<p class="text-light fst-italic">"' + comment + '"</p>' +
                    '<div class="mt-4"><h6 class="text-white mb-0">' + name + '</h6><small class="text-muted">' + loc + '</small></div>';
                container.appendChild(newCard);
                alert('Thank you! Your 5-star review has been posted live.');
                checkAndEnableCycling();
            } else {
                alert('Thank you for your feedback! We have received your submission.');
            }

            reviewForm.reset();
            reviewModal.hide();
        });

        checkAndEnableCycling();
    }

    // =========================================================================
    // 7. Contact Form Handler
    // =========================================================================
    var contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            var btn = contactForm.querySelector('button[type="submit"]');
            var originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin me-2"></i>Sending...';
            btn.disabled = true;

            setTimeout(function () {
                btn.innerHTML = '<i class="fa-solid fa-check me-2"></i>Message Sent!';
                btn.classList.remove('btn-primary');
                btn.classList.add('btn-success');

                setTimeout(function () {
                    contactForm.reset();
                    btn.innerHTML = originalText;
                    btn.disabled = false;
                    btn.classList.remove('btn-success');
                    btn.classList.add('btn-primary');
                }, 3000);
            }, 1500);
        });
    }

    // =========================================================================
    // 8. Smooth Scroll for Anchor Links
    // =========================================================================
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var targetId = this.getAttribute('href');
            if (targetId === '#') return;
            var target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                var offset = 80;
                var targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top: targetPosition, behavior: 'smooth' });
            }
        });
    });

});
