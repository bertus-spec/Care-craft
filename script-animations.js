// Animation script for scroll-based animations and visual enhancements

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Initialize animations on DOM load
document.addEventListener('DOMContentLoaded', function() {
    // Add fade-in class to sections
    const sections = document.querySelectorAll('.section, .hero-section, .testimonials-section, .products-section, .contact-form-container');
    sections.forEach(section => {
        section.classList.add('fade-in-section');
        observer.observe(section);
    });

    // Add floating animation to product cards
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach((card, index) => {
        card.classList.add('floating-card');
        card.style.animationDelay = `${index * 0.2}s`;
    });

    // Add hover effects to donation cards
    const donationCards = document.querySelectorAll('.donation-card');
    donationCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add pulse animation to CTA buttons
    const ctaButtons = document.querySelectorAll('.cta-primary');
    ctaButtons.forEach(button => {
        button.classList.add('pulse-animation');
    });

    // Add gradient background animation
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        heroSection.classList.add('animated-gradient-bg');
    }
});

// Utility function to create floating elements - REMOVED
// function createFloatingElements() {
//     const floatingContainer = document.createElement('div');
//     floatingContainer.className = 'floating-elements';
//     document.body.appendChild(floatingContainer);

//     for (let i = 0; i < 5; i++) {
//         const element = document.createElement('div');
//         element.className = 'floating-element';
//         element.style.left = `${Math.random() * 100}%`;
//         element.style.animationDelay = `${Math.random() * 5}s`;
//         element.style.animationDuration = `${3 + Math.random() * 4}s`;
//         floatingContainer.appendChild(element);
//     }
// }

// Call floating elements creation - REMOVED
// createFloatingElements();
