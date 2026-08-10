// ============================================================================
// COUNTDOWN TIMER
// ============================================================================

function initCountdown() {
    // CUSTOMIZE THIS: Change to your friend's birthday
    // Format: new Date('YYYY-MM-DD')
    const birthdayDate = new Date('2025-12-25').getTime(); // Change this to the actual birthday

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = birthdayDate - now;

        if (distance < 0) {
            document.getElementById('days').textContent = '00';
            document.getElementById('hours').textContent = '00';
            document.getElementById('minutes').textContent = '00';
            document.getElementById('seconds').textContent = '00';
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// ============================================================================
// MESSAGE CARD FLIP
// ============================================================================

function initMessageCard() {
    const card = document.getElementById('messageCard');
    let isFlipped = false;

    card.addEventListener('click', function () {
        isFlipped = !isFlipped;
        card.classList.toggle('flipped');
    });

    // Also add keyboard support (spacebar)
    document.addEventListener('keydown', function (e) {
        if (e.code === 'Space' && card === document.activeElement) {
            e.preventDefault();
            isFlipped = !isFlipped;
            card.classList.toggle('flipped');
        }
    });
}

// ============================================================================
// PHOTO CAROUSEL
// ============================================================================

function initCarousel() {
    let currentIndex = 0;
    const items = document.querySelectorAll('.carousel-item');
    const indicators = document.querySelectorAll('.indicator');

    function showSlide(index) {
        items.forEach((item) => item.classList.remove('active'));
        indicators.forEach((indicator) => indicator.classList.remove('active'));

        items[index].classList.add('active');
        indicators[index].classList.add('active');
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % items.length;
        showSlide(currentIndex);
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + items.length) % items.length;
        showSlide(currentIndex);
    }

    document.getElementById('nextBtn').addEventListener('click', nextSlide);
    document.getElementById('prevBtn').addEventListener('click', prevSlide);

    // Add indicator click functionality
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            currentIndex = index;
            showSlide(currentIndex);
        });
    });

    // Auto-advance carousel every 5 seconds
    setInterval(nextSlide, 5000);

    // Initialize first slide
    showSlide(0);
}

// ============================================================================
// MUSIC TOGGLE
// ============================================================================

function initMusicToggle() {
    const musicToggle = document.getElementById('musicToggle');
    const backgroundMusic = document.getElementById('backgroundMusic');

    // Check if music was previously playing
    const isMusicPlaying = localStorage.getItem('musicPlaying') === 'true';

    if (isMusicPlaying) {
        backgroundMusic.play().catch(() => {
            // Autoplay might be blocked, that's okay
        });
        musicToggle.classList.add('active');
    }

    musicToggle.addEventListener('click', function () {
        if (backgroundMusic.paused) {
            backgroundMusic.play().catch((error) => {
                console.log('Audio playback failed:', error);
                // Show user-friendly message
                alert('Audio playback is restricted. Please enable audio in your browser settings.');
            });
            musicToggle.classList.add('active');
            localStorage.setItem('musicPlaying', 'true');
        } else {
            backgroundMusic.pause();
            musicToggle.classList.remove('active');
            localStorage.setItem('musicPlaying', 'false');
        }
    });
}

// ============================================================================
// SCROLL ANIMATIONS
// ============================================================================

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px',
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.animation = `fadeInUp 1s ease forwards`;
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe sections for scroll animations
    document.querySelectorAll('section').forEach((section) => {
        observer.observe(section);
    });
}

// ============================================================================
// PARALLAX BACKGROUND
// ============================================================================

function initParallax() {
    const orbs = document.querySelectorAll('.floating-orb');

    window.addEventListener('mousemove', function (e) {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;

        orbs.forEach((orb, index) => {
            const strength = (index + 1) * 10;
            orb.style.transform = `translate(${mouseX * strength}px, ${mouseY * strength}px)`;
        });
    });
}

// ============================================================================
// INITIALIZATION
// ============================================================================

document.addEventListener('DOMContentLoaded', function () {
    initCountdown();
    initMessageCard();
    initCarousel();
    initMusicToggle();
    initScrollAnimations();
    initParallax();

    console.log('🎉 Birthday website initialized!');
});