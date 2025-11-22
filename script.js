// script.js

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Scroll Reveal Animation
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1 
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    const scrollElements = document.querySelectorAll('.scroll-reveal');
    scrollElements.forEach(el => observer.observe(el));

    // 2. Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // 3. Text Rotator (New Feature)
    // script.js - Update Section 3

    // 3. Text Rotator (Typing Entry + Fade Exit)
    const textElement = document.getElementById("changing-text");
    
    if (textElement) {
        const roles = JSON.parse(textElement.getAttribute('data-roles') || '[]');
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        
        const typeSpeed = 70;    // Speed when typing forward
        const deleteSpeed = 20;   // Speed when backspacing (faster)
        const pauseTime = 2000;   // How long to wait before backspacing

        function typeWriter() {
            const currentRole = roles[roleIndex];
            
            if (isDeleting) {
                // BACKSPACING LOGIC
                textElement.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
                
                // Stop deleting when empty
                if (charIndex === 0) {
                    isDeleting = false;
                    roleIndex = (roleIndex + 1) % roles.length; // Move to next word
                    setTimeout(typeWriter, 500); // Small pause before typing new word
                } else {
                    setTimeout(typeWriter, deleteSpeed);
                }
                
            } else {
                // TYPING LOGIC
                textElement.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
                
                // Stop typing when full word is displayed
                if (charIndex === currentRole.length) {
                    isDeleting = true;
                    setTimeout(typeWriter, pauseTime); // Wait before starting to delete
                } else {
                    setTimeout(typeWriter, typeSpeed);
                }
            }
        }

        // Start the loop
        if (roles.length > 0) {
            typeWriter();
        }
    }
});