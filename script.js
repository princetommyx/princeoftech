document.addEventListener('DOMContentLoaded', () => {
    // Enable scroll-reveal animations only once JS is active
    document.body.classList.add('js-ready');

    // 1. Top Scroll Progress Bar
    const scrollProgress = document.getElementById('scrollProgress');
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        if (scrollProgress) {
            scrollProgress.style.width = `${percent}%`;
        }

        // 9. Formspree AJAX Submission (Keeps visitor on your portfolio)
        const formStatusNote = document.querySelector('.inbox-note');
        if (enquiryForm) {
            enquiryForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                const submitBtn = enquiryForm.querySelector('.btn-submit');
                const originalBtnText = submitBtn.textContent;

                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;

                try {
                    const response = await fetch(enquiryForm.action, {
                        method: 'POST',
                        body: new FormData(enquiryForm),
                        headers: { Accept: 'application/json' },
                    });

                    if (response.ok) {
                        enquiryForm.reset();
                        submitBtn.textContent = 'Sent ✓';
                        if (formStatusNote) {
                            formStatusNote.textContent = 'Message received! Prince will reply within 24 hours.';
                            formStatusNote.style.color = '#10B981';
                        }
                        setTimeout(() => {
                            submitBtn.textContent = originalBtnText;
                            submitBtn.disabled = false;
                        }, 4000);
                    } else {
                        throw new Error('Submission failed');
                    }
                } catch (error) {
                    submitBtn.textContent = originalBtnText;
                    submitBtn.disabled = false;
                    if (formStatusNote) {
                        formStatusNote.textContent = 'Something went wrong. Please message on WhatsApp (054 309 3025).';
                        formStatusNote.style.color = '#F87171';
                    }
                }
            });
        }
    });

    // 2. Spring Scroll Reveal Observer
    const revealElements = document.querySelectorAll('.reveal-up');
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1, rootMargin: '0px 0px -20px 0px' }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    // 3. 3D Card Tilt & Radial Spotlight Sheen
    const tiltCards = document.querySelectorAll('.tilt-card');
    tiltCards.forEach((card) => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -4;
            const rotateY = ((x - centerX) / centerX) * 4;

            card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        });
    });

    // 4. Magnetic Buttons
    const magneticBtns = document.querySelectorAll('.magnetic');
    magneticBtns.forEach((btn) => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.22}px, ${y * 0.22}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0px, 0px)';
        });
    });

    // 5. Smooth Custom Cursor Follower (Desktop)
    const cursor = document.getElementById('cursorFollower');
    if (cursor && window.matchMedia('(pointer: fine)').matches) {
        let mouseX = 0, mouseY = 0;
        let curX = 0, curY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursor.style.opacity = '1';
        });

        const animateCursor = () => {
            curX += (mouseX - curX) * 0.16;
            curY += (mouseY - curY) * 0.16;
            cursor.style.left = `${curX}px`;
            cursor.style.top = `${curY}px`;
            requestAnimationFrame(animateCursor);
        };
        animateCursor();

        const interactiveTargets = document.querySelectorAll('a, button, .spec-card, .milestone-card');
        interactiveTargets.forEach((el) => {
            el.addEventListener('mouseenter', () => cursor.classList.add('active'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
        });
    }

    // 6. Services Accordion Interaction
    const accordionItems = document.querySelectorAll('.accordion-item');
    accordionItems.forEach((item) => {
        const trigger = item.querySelector('.accordion-trigger');
        const content = item.querySelector('.accordion-content');

        trigger.addEventListener('click', () => {
            const isOpen = item.classList.contains('active');

            accordionItems.forEach((otherItem) => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.accordion-content').style.maxHeight = null;
            });

            if (!isOpen) {
                item.classList.add('active');
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });

    // 7. Pill Selectors (Location & Tier)
    const pillGroups = document.querySelectorAll('.pill-group');
    pillGroups.forEach((group) => {
        const targetInput = document.getElementById(group.dataset.target);
        const buttons = group.querySelectorAll('.pill-btn');

        buttons.forEach((btn) => {
            btn.addEventListener('click', () => {
                buttons.forEach((b) => b.classList.remove('active'));
                btn.classList.add('active');
                if (targetInput) {
                    targetInput.value = btn.dataset.value;
                }
            });
        });
    });

    // 8. "Book a call" vs "Send a message" Mode Toggle
    const toggleBtns = document.querySelectorAll('.toggle-btn');
    const enquiryForm = document.getElementById('enquiryForm');
    const bookCallPanel = document.getElementById('bookCallPanel');

    toggleBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            toggleBtns.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            if (btn.dataset.mode === 'call') {
                enquiryForm.classList.add('hidden');
                bookCallPanel.classList.remove('hidden');
            } else {
                bookCallPanel.classList.add('hidden');
                enquiryForm.classList.remove('hidden');
            }
        });
    });
});