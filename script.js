// ===========================
// SCROLL ANIMATIONS (Intersection Observer)
// ===========================
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.animate-on-scroll');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, parseInt(delay));
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animateElements.forEach(el => observer.observe(el));

    // ===========================
    // MUTE TOGGLE
    // ===========================
    const muteToggle = document.getElementById('muteToggle');
    const heroVideo = document.getElementById('heroVideo');
    const iconMuted = muteToggle?.querySelector('.icon-muted');
    const iconUnmuted = muteToggle?.querySelector('.icon-unmuted');

    if (muteToggle && heroVideo) {
        muteToggle.addEventListener('click', () => {
            heroVideo.muted = !heroVideo.muted;
            if (heroVideo.muted) {
                iconMuted.style.display = 'block';
                iconUnmuted.style.display = 'none';
            } else {
                iconMuted.style.display = 'none';
                iconUnmuted.style.display = 'block';
            }
        });
    }

    // ===========================
    // FAQ ACCORDION
    // ===========================
    const faqTriggers = document.querySelectorAll('.faq-trigger');

    faqTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const faqItem = trigger.closest('.faq-item');
            const isActive = faqItem.classList.contains('active');

            // Close all others
            document.querySelectorAll('.faq-item.active').forEach(item => {
                item.classList.remove('active');
                item.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
            });

            // Toggle current
            if (!isActive) {
                faqItem.classList.add('active');
                trigger.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // ===========================
    // SCROLL INDICATOR CLICK
    // ===========================
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            const socialProof = document.getElementById('social-proof');
            if (socialProof) {
                socialProof.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // ===========================
    // PARALLAX SUBTLE EFFECT ON HERO
    // ===========================
    const heroSection = document.querySelector('.hero-section');
    const heroContent = document.querySelector('.hero-content');

    if (heroSection && heroContent) {
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            const heroHeight = heroSection.offsetHeight;
            
            if (scrollY < heroHeight) {
                const progress = scrollY / heroHeight;
                heroContent.style.transform = `translateY(${scrollY * 0.3}px)`;
                heroContent.style.opacity = 1 - progress * 1.5;
            }
        }, { passive: true });
    }

    // ===========================
    // SMOOTH REVEAL FOR VIDEO FALLBACK
    // ===========================
    const video = document.getElementById('heroVideo');
    if (video) {
        video.addEventListener('canplay', () => {
            video.style.opacity = '1';
        });
        // If no video source, keep fallback gradient visible
        video.addEventListener('error', () => {
            video.style.display = 'none';
        });
    }
});
