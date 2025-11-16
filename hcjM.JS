document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        const tech = card.getAttribute('data-tech');
        cards.forEach(c => {
          if (c !== card) {
            c.style.transform = 'scale(0.98)';
            c.style.opacity = '0.7';
          }
        });
      });
  
      card.addEventListener('mouseleave', () => {
        cards.forEach(c => {
          c.style.transform = '';
          c.style.opacity = '';
        });
      });
  
      card.addEventListener('click', () => {
        const tech = card.getAttribute('data-tech');
        card.style.transform = 'scale(0.95)';
        setTimeout(() => {
          card.style.transform = '';
        }, 150);
      });
    });
  
    // Prevent default behavior for the "Go back" link
    document.querySelector('.back-link').addEventListener('click', (e) => {
      e.preventDefault();
    });
  });