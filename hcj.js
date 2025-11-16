document.addEventListener('DOMContentLoaded', () => {
    // Animation des cartes
    const cards = document.querySelectorAll('.card');
    
    const animateCard = (card, scale, translateY, rotateX, rotateY) => {
        card.style.transform = `scale(${scale}) translateY(${translateY}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        card.style.transition = 'transform 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
    };

    cards.forEach((card, index) => {
        // Animation initiale
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
            card.style.transition = 'all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        }, 100 + (index * 200));

        // Effet 3D au survol
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            animateCard(card, 1.05, -8, rotateX, rotateY);
        });

        card.addEventListener('mouseleave', () => {
            animateCard(card, 1, 0, 0, 0);
        });

        // Animation au clic
        card.addEventListener('click', () => {
            card.style.transform = 'scale(0.95) translateY(0)';
            
            setTimeout(() => {
                const tech = card.getAttribute('data-tech');
                if (tech) {
                    window.location.href = `${tech}.html`;
                }
            }, 200);
        });
    });

    // Animation du titre
    const title = document.querySelector('h1');
    const subtitle = document.querySelector('.subtitle');

    if (title && subtitle) {
        [title, subtitle].forEach((element, index) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(-20px)';
            
            setTimeout(() => {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
                element.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            }, 300 + (index * 200));
        });
    }

    // Animation des liens de navigation
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach((link, index) => {
        link.style.opacity = '0';
        link.style.transform = 'translateY(-10px)';
        
        setTimeout(() => {
            link.style.opacity = '1';
            link.style.transform = 'translateY(0)';
            link.style.transition = 'all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        }, 500 + (index * 100));
    });
});