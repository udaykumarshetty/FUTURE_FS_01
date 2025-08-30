document.addEventListener('DOMContentLoaded', function () {
            const sections = document.querySelectorAll('.page-section');
            const navLinks = document.querySelectorAll('.nav-link');
            const mobileNavLinks = document.querySelectorAll('.nav-link-mobile');
            const mobileMenuButton = document.getElementById('mobile-menu-button');
            const mobileMenu = document.getElementById('mobile-menu');

            // --- Page Navigation Logic ---
            function showPage(pageId) {
                sections.forEach(section => {
                    if (section.id === pageId) {
                        section.style.display = 'block';
                    } else {
                        section.style.display = 'none';
                    }
                });

                // Update active state for desktop nav
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.dataset.page === pageId);
                });
            }

            // Event listeners for desktop navigation
            navLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    const pageId = e.target.dataset.page;
                    showPage(pageId);
                    window.history.pushState(null, '', #${pageId});
                });
            });

            // Event listeners for mobile navigation
            mobileNavLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    const pageId = e.target.dataset.page;
                    showPage(pageId);
                    mobileMenu.classList.add('hidden'); // Hide menu after click
                    window.history.pushState(null, '', #${pageId});
                });
            });
            
            // --- Mobile Menu Toggle ---
            mobileMenuButton.addEventListener('click', () => {
                mobileMenu.classList.toggle('hidden');
            });

            // --- Initial Page Load ---
            // Show page based on URL hash or default to 'home'
            const initialPage = window.location.hash.substring(1) || 'home';
            showPage(initialPage);

            // --- Typing Effect for Home Page ---
            const typingElement = document.getElementById('typing-effect');
            const words = ["Full Stack Developer", "UI/UX Enthusiast", "Problem Solver", "Creative Thinker"];
            let wordIndex = 0;
            let charIndex = 0;
            let isDeleting = false;

            function type() {
                const currentWord = words[wordIndex];
                
                if (isDeleting) {
                    typingElement.textContent = currentWord.substring(0, charIndex - 1);
                    charIndex--;
                } else {
                    typingElement.textContent = currentWord.substring(0, charIndex + 1);
                    charIndex++;
                }

                if (!isDeleting && charIndex === currentWord.length) {
                    // Pause at end of word
                    setTimeout(() => isDeleting = true, 2000);
                } else if (isDeleting && charIndex === 0) {
                    isDeleting = false;
                    wordIndex = (wordIndex + 1) % words.length;
                }

                const typeSpeed = isDeleting ? 75 : 150;
                setTimeout(type, typeSpeed);
            }
            
            type();
        });