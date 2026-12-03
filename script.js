const navToggle = document.getElementById('nav-toggle');

document.querySelectorAll('.nav a').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.checked = false;
    });
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        navToggle.checked = false;
    }
});

const revealElements = document.querySelectorAll('.module, .review-card, .price-card');

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                obs.unobserve(entry.target); 
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        el.classList.add('reveal'); 
        observer.observe(el);
    });
}
