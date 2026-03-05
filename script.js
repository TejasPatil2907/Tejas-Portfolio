document.addEventListener('DOMContentLoaded', () => {

    // 1. Reveal Elements on Scroll
    const revealElements = document.querySelectorAll('.reveal');
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function (entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // 2. Parallax Effect
    const parallaxElements = document.querySelectorAll('.parallax');

    window.addEventListener('scroll', () => {
        let scrollY = window.scrollY;

        parallaxElements.forEach(el => {
            let speed = el.getAttribute('data-speed') || 0.2;
            let currentTop = el.parentElement.offsetTop;

            // Only apply parallax if element is partially in viewport
            if (scrollY > currentTop - window.innerHeight && scrollY < currentTop + el.parentElement.offsetHeight) {
                let yPos = (scrollY - currentTop) * speed;
                el.style.transform = `translateY(${yPos}px)`;
            }
        });
    });

    // 3. Removed Horizontal Scroll for Portfolio Gallery
    // Replaced by Bento Grid layout

    // 4. Custom Cursor & Floating Gallery Mouse Parallax Logic
    const cursor = document.querySelector('.custom-cursor');
    const floatItems = document.querySelectorAll('.float-item');

    if (cursor) {
        document.addEventListener('mousemove', (e) => {
            // Cursor update
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';

            // Parallax shift for floating gallery
            const xOffset = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to 1
            const yOffset = (e.clientY / window.innerHeight - 0.5) * 2; // -1 to 1

            floatItems.forEach((item, index) => {
                // Deeper items shift more
                const depth = (index + 1) * 15;
                item.style.transform = `translate(${xOffset * depth}px, ${yOffset * depth}px)`;
            });
        });

        // Add hover effect to interactive elements
        const interactiveElements = document.querySelectorAll('a, button, .grid-item, .gallery-img, .step');

        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('hover');
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('hover');
            });
        });
    }

    // 5. Removed Film Strip Horizontal Scroll Logic
    // Replaced with a simple CSS grid layout instead.

    // 6. Art vs. Tech Toggle Logic
    // 6. Art vs. Tech Toggle Logic
    const workflowToggle = document.getElementById('workflowToggle');
    const comparisonSlider = document.querySelector('.comparison-slider');

    if (workflowToggle && comparisonSlider) {
        workflowToggle.addEventListener('click', () => {
            comparisonSlider.classList.toggle('show-workflow');

            // Toggle button text
            if (comparisonSlider.classList.contains('show-workflow')) {
                workflowToggle.textContent = 'View Tools';
            } else {
                workflowToggle.textContent = 'View Workflow';
            }
        });
    }

    // 7. Reveal Timeline Items on Scroll
    const timelineItems = document.querySelectorAll('.timeline-item');
    const timelineOptions = {
        threshold: 0.5, // Trigger when 50% of the item is visible
        rootMargin: "0px 0px -10% 0px"
    };

    const revealTimeline = new IntersectionObserver(function (entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            } else {
                // Optional: remove class when scrolling out if you want it to trigger again
                // entry.target.classList.remove('active');
            }
        });
    }, timelineOptions);

    timelineItems.forEach(item => {
        revealTimeline.observe(item);
    });

    // Re-attach hover logic for new interactive elements like info-icons
    const additionalInteractives = document.querySelectorAll('.info-icon, .video-audio-toggle');
    if (cursor) {
        additionalInteractives.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('hover');
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('hover');
            });
        });
    }

    // 8. Video Audio Toggle Logic
    const video = document.getElementById('shivshahiVideo');
    const audioBtn = document.getElementById('videoAudioToggle');
    const iconMuted = document.getElementById('icon-muted');
    const iconUnmuted = document.getElementById('icon-unmuted');

    if (video && audioBtn) {
        audioBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();

            if (video.muted) {
                video.muted = false;
                iconMuted.style.display = 'none';
                iconUnmuted.style.display = 'block';
                audioBtn.style.background = 'rgba(229, 57, 53, 0.8)'; // Optional accent color
            } else {
                video.muted = true;
                iconMuted.style.display = 'block';
                iconUnmuted.style.display = 'none';
                audioBtn.style.background = 'rgba(0,0,0,0.6)';
            }
        });
    }

});
