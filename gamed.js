document.addEventListener('DOMContentLoaded', () => {
    // Animated coding background
    const createCodeElement = () => {
        const code = document.createElement('div');
        code.className = 'code-particle';
        code.style.left = Math.random() * 100 + 'vw';
        code.style.animationDuration = (Math.random() * 2 + 3) + 's';
        code.style.opacity = Math.random() * 0.5 + 0.1;
        return code;
    };

    // Node hover animations
    const nodes = document.querySelectorAll('.node');
    nodes.forEach(node => {
        node.addEventListener('mouseenter', () => {
            if (!node.classList.contains('locked')) {
                node.style.transform = 'scale(1.1)';
                node.style.boxShadow = '0 0 20px rgba(255, 158, 205, 0.4)';
            }
        });

        node.addEventListener('mouseleave', () => {
            node.style.transform = 'scale(1)';
            node.style.boxShadow = 'none';
        });
    });

    // Start button pulse animation
    const startButton = document.querySelector('.start-button');
    let pulseInterval;

    const startPulse = () => {
        startButton.style.transform = 'scale(1.05)';
        setTimeout(() => {
            startButton.style.transform = 'scale(1)';
        }, 200);
    };

    startButton.addEventListener('mouseenter', () => {
        pulseInterval = setInterval(startPulse, 1000);
    });

    startButton.addEventListener('mouseleave', () => {
        clearInterval(pulseInterval);
        startButton.style.transform = 'scale(1)';
    });

    // Progress animation
    const progress = document.querySelector('.progress');
    let currentProgress = 0;
    const targetProgress = 0; // Set this based on actual progress

    const animateProgress = () => {
        if (currentProgress < targetProgress) {
            currentProgress++;
            progress.style.width = currentProgress + '%';
            requestAnimationFrame(animateProgress);
        }
    };

    // Start progress animation
    animateProgress();

    // Mascot animation
    const mascot = document.querySelector('.mascot');
    let isHovered = false;

    mascot.addEventListener('mouseenter', () => {
        isHovered = true;
        mascot.style.transform = 'scale(1.1) translateY(-10px)';
    });

    mascot.addEventListener('mouseleave', () => {
        isHovered = false;
        mascot.style.transform = 'scale(1) translateY(0)';
    });

    // Navigation item hover effect
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            if (!item.classList.contains('active')) {
                item.style.transform = 'translateX(10px)';
            }
        });

        item.addEventListener('mouseleave', () => {
            if (!item.classList.contains('active')) {
                item.style.transform = 'translateX(0)';
            }
        });
    });

    // Add smooth scroll behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});