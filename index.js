// Sticky Header
        window.addEventListener('scroll', function() {
            const header = document.querySelector('header');
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
        
        // Mobile Menu Toggle
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('nav-menu');
        
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            if (navMenu.classList.contains('active')) {
                hamburger.innerHTML = '<i class="fas fa-times"></i>';
            } else {
                hamburger.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
        
        // Close mobile menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });
        
        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 100,
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        document.addEventListener('DOMContentLoaded', function() {
            const carousel = document.querySelector('.team-carousel');
            const members = document.querySelectorAll('.team-member');
            const dots = document.querySelectorAll('.carousel-dot');
            const prevBtn = document.querySelector('.prev-btn');
            const nextBtn = document.querySelector('.next-btn');
            
            let currentIndex = 0;
            const memberCount = members.length;
            let membersPerView = 4;
            
            // Adjust members per view based on screen size
            function updateMembersPerView() {
                if (window.innerWidth >= 1200) {
                    membersPerView = 4;
                } else if (window.innerWidth >= 900) {
                    membersPerView = 3;
                } else if (window.innerWidth >= 600) {
                    membersPerView = 2;
                } else {
                    membersPerView = 1;
                }
                updateCarousel();
            }
            
            // Update carousel position
            function updateCarousel() {
                const translateX = -currentIndex * (100 / membersPerView);
                carousel.style.transform = `translateX(${translateX}%)`;
                
                // Update active dot
                dots.forEach((dot, index) => {
                    dot.classList.toggle('active', index === currentIndex);
                });
            }
            
            // Next slide
            function nextSlide() {
                currentIndex = (currentIndex + 1) % Math.ceil(memberCount / membersPerView);
                updateCarousel();
            }
            
            // Previous slide
            function prevSlide() {
                currentIndex = (currentIndex - 1 + Math.ceil(memberCount / membersPerView)) % Math.ceil(memberCount / membersPerView);
                updateCarousel();
            }
            
            // Event listeners
            prevBtn.addEventListener('click', prevSlide);
            nextBtn.addEventListener('click', nextSlide);
            
            dots.forEach((dot, index) => {
                dot.addEventListener('click', () => {
                    currentIndex = index;
                    updateCarousel();
                });
            });
            
            // Auto slide every 4 seconds
            setInterval(nextSlide, 4000);
            
            // Initialize and update on resize
            updateMembersPerView();
            window.addEventListener('resize', updateMembersPerView);
        });
        
        // Product Accordion
        const accordionHeaders = document.querySelectorAll('.accordion-header');
        
        accordionHeaders.forEach(header => {
            header.addEventListener('click', () => {
                const content = header.nextElementSibling;
                const isActive = header.classList.contains('active');
                
                // Close all accordion items
                accordionHeaders.forEach(h => {
                    h.classList.remove('active');
                    h.nextElementSibling.style.maxHeight = null;
                });
                
                // Open clicked item if it was closed
                if (!isActive) {
                    header.classList.add('active');
                    content.style.maxHeight = content.scrollHeight + "px";
                }
            });
        });
        
        // Open first accordion by default
        if (accordionHeaders.length > 0) {
            accordionHeaders[0].click();
        }