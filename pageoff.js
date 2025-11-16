document.addEventListener('DOMContentLoaded', () => {
    const loadingScreen = document.querySelector('.loading-screen');
    const mainContent = document.querySelector('.main-content');

    // Show loading screen animation
    setTimeout(() => {
        loadingScreen.classList.add('fade-out');
        mainContent.classList.remove('hidden');
        
        // Remove loading screen from DOM after fade out
        setTimeout(() => {
            loadingScreen.remove();
        }, 800); // Increased to match the new transition duration
    }, 2500); // Increased to allow for the letter animations to complete
});document.addEventListener('DOMContentLoaded', () => {
    const loadingScreen = document.querySelector('.loading-screen');
    const mainContent = document.querySelector('.main-content');
    const heroSection = document.querySelector('.hero');

    // Show loading screen animation
    setTimeout(() => {
        loadingScreen.classList.add('fade-out');
        mainContent.classList.remove('hidden');
        
        // Remove loading screen from DOM after fade out
        setTimeout(() => {
            loadingScreen.remove();
        }, 800);
    }, 2500);

    // Add parallax effect to decorative dots
    if (heroSection) {
        window.addEventListener('mousemove', (e) => {
            const dots = document.querySelectorAll('.dot');
            const mouseX = e.clientX / window.innerWidth;
            const mouseY = e.clientY / window.innerHeight;

            dots.forEach((dot, index) => {
                const speed = (index + 1) * 20;
                const x = (mouseX - 0.5) * speed;
                const y = (mouseY - 0.5) * speed;
                
                dot.style.transform = `translate(${x}px, ${y}px)`;
            });
        });

        // Add hover effect to hero section
        heroSection.addEventListener('mouseenter', () => {
            const dots = document.querySelectorAll('.dot');
            dots.forEach(dot => {
                dot.style.animationDuration = '2s';
            });
        });

        heroSection.addEventListener('mouseleave', () => {
            const dots = document.querySelectorAll('.dot');
            dots.forEach(dot => {
                dot.style.animationDuration = '3s';
            });
        });
    }

    // Add button hover animation
    const primaryButton = document.querySelector('.btn-primary');
    if (primaryButton) {
        primaryButton.addEventListener('mousemove', (e) => {
            const rect = primaryButton.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            primaryButton.style.setProperty('--x', `${x}px`);
            primaryButton.style.setProperty('--y', `${y}px`);
        });
    }
});