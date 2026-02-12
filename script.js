document.addEventListener('DOMContentLoaded', () => {

    // Navbar Active Link Highlighting
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // Animated Counters
    const counters = document.querySelectorAll('.counter-value');
    const speed = 200; // The lower the slower

    const animateCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-count');
                const count = +counter.innerText;
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 20);
                } else {
                    counter.innerText = target + '+';
                }
            };
            updateCount();
        });
    };

    // Intersection Observer for Counters
    let counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    if (document.querySelector('.counter-value')) {
        counterObserver.observe(document.querySelector('.counter-value').closest('.row') || document.querySelector('.counter-value'));
    }

    // Lightbox Logic
    const galleryImages = document.querySelectorAll('.portfolio-item img');
    if (galleryImages.length > 0) {
        const lightbox = document.createElement('div');
        lightbox.id = 'lightbox';
        document.body.appendChild(lightbox);

        lightbox.style.cssText = `
            position: fixed;
            z-index: 1000;
            top: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.9);
            display: none;
            align-items: center;
            justify-content: center;
            cursor: zoom-out;
        `;

        const lightboxImg = document.createElement('img');
        lightbox.appendChild(lightboxImg);

        lightboxImg.style.cssText = `
            max-width: 90%;
            max-height: 90%;
            border: 5px solid #fff;
            border-radius: 5px;
            box-shadow: 0 0 20px rgba(0,0,0,0.5);
        `;

        galleryImages.forEach(image => {
            image.addEventListener('click', e => {
                lightbox.style.display = 'flex';
                lightboxImg.src = image.src;
            });
        });

        lightbox.addEventListener('click', e => {
            if (e.target !== lightboxImg) {
                lightbox.style.display = 'none';
            }
        });
    }

    // Scroll To Top Button
    const scrollBtn = document.createElement('button');
    scrollBtn.id = 'scroll-top';
    scrollBtn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
    document.body.appendChild(scrollBtn);

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollBtn.style.display = 'flex';
        } else {
            scrollBtn.style.display = 'none';
        }
    });

    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Form Validation (Bootstrap Styles)
    const forms = document.querySelectorAll('.needs-validation');
    Array.from(forms).forEach(form => {
        form.addEventListener('submit', event => {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            } else {
                event.preventDefault(); // Prevent actual submission for demo
                alert('Thank you! Your booking request has been sent. We will contact you shortly.');
                form.reset();
                form.classList.remove('was-validated');
            }
            form.classList.add('was-validated');
        }, false);
    });

    // Initialize AOS
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100
        });
    }

    // Wedding Countdown Timer
    const countdown = document.getElementById('countdown');
    if (countdown) {
        const weddingDate = new Date();
        weddingDate.setDate(weddingDate.getDate() + 150); // Set date 150 days from now

        const updateCountdown = () => {
            const now = new Date().getTime();
            const distance = weddingDate - now;

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            if (document.getElementById('days')) document.getElementById('days').innerText = days < 10 ? '0' + days : days;
            if (document.getElementById('hours')) document.getElementById('hours').innerText = hours < 10 ? '0' + hours : hours;
            if (document.getElementById('minutes')) document.getElementById('minutes').innerText = minutes < 10 ? '0' + minutes : minutes;
            if (document.getElementById('seconds')) document.getElementById('seconds').innerText = seconds < 10 ? '0' + seconds : seconds;

            if (distance < 0) {
                clearInterval(interval);
                countdown.innerHTML = '<h3 class="text-primary">The Big Day is Here!</h3>';
            }
        };

        const interval = setInterval(updateCountdown, 1000);
        updateCountdown();
    }

});

// Package Selection Helper
window.selectPackage = function (packageName) {
    const packageInput = document.getElementById('modalPackage');
    if (packageInput) {
        packageInput.value = packageName;
    }
};

// Floating Hearts Animation
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '<i class="fa-solid fa-heart"></i>';
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 2 + 3 + "s";
    heart.style.opacity = Math.random();
    heart.style.fontSize = Math.random() * 20 + 10 + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

// Generate hearts occasionally
// setInterval(createHeart, 300); // Too many hearts can be distracting. Let's make it subtle or only on certain actions.
// Let's add it to the Hero Section background or triggered by button clicks.
// For now, let's just run it every 2 seconds for a subtle effect or maybe just 5 hearts on load.

// Let's make it interactive. Click anywhere to create a heart?
document.addEventListener('click', (e) => {
    // Check if click is not on a link or button to avoid interference?
    // Actually, a subtle burst on click is nice.
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '<i class="fa-solid fa-heart"></i>';
    heart.style.left = e.clientX + 'px';
    heart.style.top = e.clientY + 'px'; // Need to adjust CSS for this to work as 'fixed' positioning handles viewport.
    // If 'fixed', top/left works relative to viewport.

    // Let's stick to the bottom-up floating for general ambience.
    // We will start a small interval.
});

// Start floating hearts logic
setInterval(createHeart, 1000);
