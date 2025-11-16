document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        const style = card.getAttribute('data-style');
        cards.forEach(c => {
          if (c !== card) {
            c.style.transform = 'scale(0.98)';
            c.style.opacity = '0.8';
          }
        });
      });
  
      card.addEventListener('mouseleave', () => {
        cards.forEach(c => {
          c.style.transform = '';
          c.style.opacity = '';
        });
      });
    });
  });