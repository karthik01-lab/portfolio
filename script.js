document.addEventListener('DOMContentLoaded', function() {
    // Advanced Tech Loading Screen
    const loadingScreen = document.getElementById('loading-screen');
    const loadingStatus = document.querySelector('.loading-status');
    
    // Prevent scrolling during loading
    document.body.style.overflow = 'hidden';
    
    // Loading status messages
    const statusMessages = [
        'Initializing Systems...',
        'Loading Neural Networks...',
        'Compiling React Components...',
        'Connecting to Database...',
        'Optimizing Performance...',
        'System Ready!'
    ];
    
    let currentStatusIndex = 0;
    
    // Update loading status with typing effect
    const updateStatus = () => {
        if (currentStatusIndex < statusMessages.length) {
            const message = statusMessages[currentStatusIndex];
            if (loadingStatus) {
                loadingStatus.textContent = message;
            }
            currentStatusIndex++;
            
            // Random delay between status updates
            setTimeout(updateStatus, 600 + Math.random() * 400);
        } else {
            // Hide loading screen after all messages
            setTimeout(() => {
                loadingScreen.style.transform = 'scale(1.05)';
                loadingScreen.classList.add('hidden');
                document.body.style.overflow = 'auto';
                
                // Trigger main content animations
                setTimeout(() => {
                    document.body.classList.add('loaded');
                }, 400);
            }, 500);
        }
    };
    
    // Start status updates after initial delay
    setTimeout(updateStatus, 1200);
    
    // CV Download Functionality
    const downloadBtn = document.getElementById('downloadCV');
    const btnText = downloadBtn.querySelector('.btn-text');
    
    downloadBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Add downloading state
        downloadBtn.classList.add('downloading');
        btnText.textContent = 'Downloading...';
        
        // Create CV content
        const cvContent = generateCVContent();
        
        // Simulate download process
        setTimeout(() => {
            downloadCV(cvContent);
            
            // Reset button after download
            setTimeout(() => {
                downloadBtn.classList.remove('downloading');
                btnText.textContent = 'Download CV';
            }, 1000);
        }, 2000);
    });
    
    function generateCVContent() {
        return `
GUDURU KARTHIK
Full Stack Developer

Email: Gudurukarthik023@gmail.com
Phone: +91 9441592624

EDUCATION
Bachelor of Technology (B.Tech) in Information Technology
DVR & Dr HS MIC College of Technology | CGPA: 8.2 | 2023-2027

SKILLS
Languages: JavaScript, Python
Frontend: React.js, HTML5, Bootstrap
Backend: PHP, Node.js, RESTful APIs, Authentication
Databases: MongoDB, MySQL
Tools: Git, GitHub, Docker, VS Code, Xampp, SEO

PROJECTS

AlgoVPN - Decentralized VPN Service
Technologies: React.js, Vite, Motoko, Internet Computer Protocol, Smart Contracts
• Engineered AlgoVPN, a decentralized, privacy-focused VPN service built on the Algorand blockchain
• Developed Algorand Smart Contracts (ASC1) to facilitate micropayments and bandwidth tracking
• Implemented end-to-end encrypted communication tunnels with dynamic peer selection
• Delivered a lightweight cross-platform client with React.js and Electron
• Integrated a decentralized reputation system and node health metrics

Aptosino - Decentralized Casino
Technologies: React.js, Vite, Three.js, Tailwind CSS, Recharts
• Developed Aptosino, a decentralized casino application on the Aptos blockchain
• Featured provably fair games (slots, roulette, blackjack) with on-chain randomness
• Wrote Move smart contracts to handle game logic, wager settlement, and randomness generation
• Implemented instant token-based payouts with anti-cheating mechanisms

University Event Management Website
Technologies: HTML, CSS, JavaScript, Bootstrap
• Designed a responsive and mobile-friendly UI ensuring smooth user experience across all devices
• Implemented event registration forms, participant tracking, and automated email confirmations
• Integrated an admin dashboard for event organizers to manage registrations and monitor data
• Deployed the website with optimized performance and SEO

CERTIFICATIONS
• Full Stack Web Development - Udemy, 2025
• Blockchain Development Basic Fundamentals - Rise in, 2025
        `.trim();
    }
    
    function downloadCV(content) {
        const blob = new Blob([content], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Guduru_Karthik_CV.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        
        // Show success notification
        showNotification('CV Downloaded Successfully! 🎉');
    }
    
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: var(--gradient-primary);
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            font-weight: 500;
            z-index: 10000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            box-shadow: var(--shadow);
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Animate out and remove
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    // Enhanced Theme Toggle
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    const icon = themeToggle.querySelector('i');

    // Check for saved theme
    const currentTheme = localStorage.getItem('theme') || 'dark';
    
    if (currentTheme === 'light') {
        body.setAttribute('data-theme', 'light');
        icon.className = 'fas fa-sun';
    }

    themeToggle.addEventListener('click', function() {
        const currentTheme = body.getAttribute('data-theme');
        
        if (currentTheme === 'light') {
            body.removeAttribute('data-theme');
            icon.className = 'fas fa-moon';
            localStorage.setItem('theme', 'dark');
        } else {
            body.setAttribute('data-theme', 'light');
            icon.className = 'fas fa-sun';
            localStorage.setItem('theme', 'light');
        }
    });

    // Enhanced Mobile Navigation with touch optimization
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', function(e) {
        e.preventDefault();
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        if (navMenu.classList.contains('active')) {
            body.style.overflow = 'hidden';
        } else {
            body.style.overflow = 'auto';
        }
        
        // Animate hamburger
        const bars = hamburger.querySelectorAll('.bar');
        bars.forEach((bar, index) => {
            if (hamburger.classList.contains('active')) {
                bar.style.transform = index === 0 ? 'rotate(45deg) translate(5px, 5px)' :
                                    index === 1 ? 'opacity(0)' :
                                    'rotate(-45deg) translate(7px, -6px)';
            } else {
                bar.style.transform = 'none';
                bar.style.opacity = '1';
            }
        });
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            body.style.overflow = 'auto';
            
            // Reset hamburger animation
            const bars = hamburger.querySelectorAll('.bar');
            bars.forEach(bar => {
                bar.style.transform = 'none';
                bar.style.opacity = '1';
            });
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            if (navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                body.style.overflow = 'auto';
                
                // Reset hamburger animation
                const bars = hamburger.querySelectorAll('.bar');
                bars.forEach(bar => {
                    bar.style.transform = 'none';
                    bar.style.opacity = '1';
                });
            }
        }
    });

    // Handle orientation change
    window.addEventListener('orientationchange', function() {
        // Close menu on orientation change
        if (navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            body.style.overflow = 'auto';
        }
        
        // Recalculate viewport height
        setTimeout(() => {
            const vh = window.innerHeight * 0.01;
            document.documentElement.style.setProperty('--vh', `${vh}px`);
        }, 500);
    });

    // Enhanced Scroll Animations with Stagger
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Stagger animations for project cards
                if (entry.target.classList.contains('projects')) {
                    const projectCards = entry.target.querySelectorAll('.project-card');
                    projectCards.forEach((card, index) => {
                        setTimeout(() => {
                            card.style.animationPlayState = 'running';
                        }, index * 100);
                    });
                }
                
                // Stagger animations for connect items
                if (entry.target.classList.contains('connect')) {
                    const connectItems = entry.target.querySelectorAll('.connect-item');
                    connectItems.forEach((item, index) => {
                        setTimeout(() => {
                            item.style.animationPlayState = 'running';
                        }, index * 100);
                    });
                }
                
                if (entry.target.classList.contains('skills')) {
                    setTimeout(animateSkillLevels, 200);
                }
            }
        });
    }, observerOptions);

    // Observe sections for animations with better performance
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(section);
    });

    // Animate skill levels
    function animateSkillLevels() {
        const skillLevels = document.querySelectorAll('.skill-level');
        skillLevels.forEach(skill => {
            const level = skill.getAttribute('data-level');
            skill.style.setProperty('--level', level);
        });
    }

    // Enhanced Active Navigation Link with throttling
    let scrollTicking = false;
    
    function updateActiveNav() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        let current = '';
        const navHeight = document.querySelector('.navbar').offsetHeight + 50;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - navHeight;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
        
        scrollTicking = false;
    }

    window.addEventListener('scroll', () => {
        if (!scrollTicking) {
            requestAnimationFrame(updateActiveNav);
            scrollTicking = true;
        }
    });

    // Add active class styles
    const style = document.createElement('style');
    style.textContent = `
        .nav-link.active {
            color: var(--primary) !important;
        }
        .nav-link.active::after {
            width: 100% !important;
        }
    `;
    document.head.appendChild(style);

    // Add subtle hover animations to navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Enhanced typing animation with cursor blink
    const typingText = document.querySelector('.typing-text');
    const cursor = document.querySelector('.cursor');
    const roles = [
        'Full Stack Developer',
        'Blockchain Developer', 
        'React.js Developer',
        'Node.js Developer',
        'Problem Solver'
    ];
    
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function typeEffect() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typingText.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingText.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }
        
        let typeSpeed = 100;
        
        if (isDeleting) {
            typeSpeed /= 2;
        }
        
        if (!isDeleting && charIndex === currentRole.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex++;
            if (roleIndex === roles.length) {
                roleIndex = 0;
            }
        }
        
        setTimeout(typeEffect, typeSpeed);
    }
    
    typeEffect();

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Enhanced Navbar Background on Scroll - Fix scroll performance
    let ticking = false;
    
    function updateNavbar() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        ticking = false;
    }

    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(updateNavbar);
            ticking = true;
        }
    });

    // Add smooth page transitions
    window.addEventListener('beforeunload', function() {
        document.body.style.opacity = '0';
        document.body.style.transform = 'scale(0.98)';
    });

    // Mobile-specific optimizations
    function initMobileOptimizations() {
        // Set viewport height for mobile browsers
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
        
        // Optimize scrolling performance on mobile
        let ticking = false;
        function optimizeScroll() {
            if (!ticking) {
                requestAnimationFrame(() => {
                    updateActiveNav();
                    updateNavbar();
                    ticking = false;
                });
                ticking = true;
            }
        }
        
        // Use passive listeners for better performance
        window.addEventListener('scroll', optimizeScroll, { passive: true });
        window.addEventListener('resize', () => {
            const vh = window.innerHeight * 0.01;
            document.documentElement.style.setProperty('--vh', `${vh}px`);
        }, { passive: true });
        
        // Preload critical resources
        const criticalImages = document.querySelectorAll('img[loading="lazy"]');
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src || img.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                });
            });
            
            criticalImages.forEach(img => imageObserver.observe(img));
        }
        
        // Add touch feedback for interactive elements
        const interactiveElements = document.querySelectorAll('.btn-primary, .btn-secondary, .social-link, .connect-btn, .project-link');
        interactiveElements.forEach(element => {
            element.addEventListener('touchstart', function() {
                this.style.transform = 'scale(0.95)';
            }, { passive: true });
            
            element.addEventListener('touchend', function() {
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);
            }, { passive: true });
        });
        
        // Optimize font loading
        if ('fonts' in document) {
            document.fonts.ready.then(() => {
                document.body.classList.add('fonts-loaded');
            });
        }
    }
    
    // Initialize mobile optimizations
    if (window.innerWidth <= 768) {
        initMobileOptimizations();
    }
});
