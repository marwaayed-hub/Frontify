document.addEventListener('DOMContentLoaded', () => {
    // Initialize particle system
    const particles = document.querySelectorAll('.particle');
    particles.forEach(particle => {
        setRandomPosition(particle);
    });

    // Add hover effects to lesson cards
    const lessonCards = document.querySelectorAll('.lesson-card');
    lessonCards.forEach(card => {
        card.addEventListener('mouseenter', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
            
            animateParticles();
        });
    });

    // Animate particles on scroll
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        animateParticles();
        scrollTimeout = setTimeout(() => {
            particles.forEach(particle => {
                setRandomPosition(particle);
            });
        }, 150);
    });
});

function setRandomPosition(particle) {
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;
    particle.style.transform = `translate(${x}px, ${y}px)`;
}

function animateParticles() {
    const particles = document.querySelectorAll('.particle');
    particles.forEach(particle => {
        const currentTransform = getComputedStyle(particle).transform;
        particle.style.transform = `${currentTransform} scale(1.2)`;
        setTimeout(() => {
            particle.style.transform = currentTransform;
        }, 300);
    });
}

// Add intersection observer for scroll animations
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.1
});

document.querySelectorAll('.lesson-card').forEach(card => {
    observer.observe(card);
});