// JavaScript for interactivity and animations

// Language toggle removed as site is now Arabic-only

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    animateElements.forEach(el => observer.observe(el));
});

// Hero animation
document.addEventListener('DOMContentLoaded', () => {
    const heroText = document.querySelector('.hero h1');
    if (heroText) {
        heroText.style.animation = 'fadeInUp 1s ease-out';
    }
});

// Contact form submission
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const message = document.getElementById('message').value;

        // Construct WhatsApp message
        const whatsappMessage = `Name: ${name}\nPhone: ${phone}\nMessage: ${message}`;

        // Open WhatsApp to 01227078833
        const whatsappLink = `https://wa.me/201227078833?text=${encodeURIComponent(whatsappMessage)}`;
        window.open(whatsappLink, '_blank');

        // Show success message
        alert('WhatsApp opened with your message.');

        // Reset form
        contactForm.reset();
    });
});
