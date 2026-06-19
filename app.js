/**
 * Dharshan J - Portfolio Application Script
 * Built with Vanilla JavaScript, focusing on performance, responsiveness, and security.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize systems
    initScrollProgress();
    initStickyHeader();
    initMobileNav();
    initTypewriter();
    initCanvasParticles();
    initIntersectionObserver();
    initProjectModals();
    initContactForm();
});

/* ==========================================================================
   SCROLL PROGRESS INDICATOR
   ========================================================================== */
function initScrollProgress() {
    const progressBar = document.getElementById('scroll-progress');
    if (!progressBar) return;

    window.addEventListener('scroll', () => {
        const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
        progressBar.style.width = scrolled + '%';
    });
}

/* ==========================================================================
   STICKY HEADER & NAV ACTIVE INDICATORS
   ========================================================================== */
function initStickyHeader() {
    const header = document.getElementById('site-header');
    if (!header) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

/* ==========================================================================
   MOBILE NAVIGATION MENU
   ========================================================================== */
function initMobileNav() {
    const toggleBtn = document.getElementById('mobile-nav-toggle');
    const overlay = document.getElementById('mobile-menu-overlay');
    const links = document.querySelectorAll('.mobile-nav-link, .cta-mobile-btn');

    if (!toggleBtn || !overlay) return;

    function toggleMenu() {
        const isOpen = overlay.classList.contains('open');
        if (isOpen) {
            overlay.classList.remove('open');
            toggleBtn.classList.remove('open');
            document.body.style.overflow = '';
        } else {
            overlay.classList.add('open');
            toggleBtn.classList.add('open');
            document.body.style.overflow = 'hidden';
        }
    }

    toggleBtn.addEventListener('click', toggleMenu);

    links.forEach(link => {
        link.addEventListener('click', () => {
            overlay.classList.remove('open');
            toggleBtn.classList.remove('open');
            document.body.style.overflow = '';
        });
    });
}

/* ==========================================================================
   TYPEWRITER EFFECT
   ========================================================================== */
function initTypewriter() {
    const textElement = document.getElementById('typewriter-text');
    if (!textElement) return;

    const words = [
        "Python Developer",
        "Full-Stack Developer",
        "AI & Data Science Enthusiast"
    ];
    
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            textElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            textElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && charIndex === currentWord.length) {
            // Pause at the end of the word
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // Pause before typing next word
        }

        setTimeout(type, typingSpeed);
    }

    // Start the typewriter loop
    setTimeout(type, 1000);
}

/* ==========================================================================
   LIGHTWEIGHT PARTICLE CANVAS BACKGROUND
   ========================================================================== */
function initCanvasParticles() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particlesArray = [];
    let animationFrameId;

    // Mouse coordinates tracking
    const mouse = {
        x: null,
        y: null,
        radius: 100
    };

    window.addEventListener('mousemove', (event) => {
        mouse.x = event.x;
        mouse.y = event.y;
    });

    window.addEventListener('mouseout', () => {
        mouse.x = null;
        mouse.y = null;
    });

    function setCanvasSize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initParticles();
    }

    class Particle {
        constructor(x, y, directionX, directionY, size, color) {
            this.x = x;
            this.y = y;
            this.directionX = directionX;
            this.directionY = directionY;
            this.size = size;
            this.color = color;
        }

        // Draw individual particle
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
            ctx.fillStyle = this.color;
            ctx.fill();
        }

        // Update particle positions
        update() {
            // Check canvas boundaries
            if (this.x > canvas.width || this.x < 0) {
                this.directionX = -this.directionX;
            }
            if (this.y > canvas.height || this.y < 0) {
                this.directionY = -this.directionY;
            }

            // Mouse interact (subtle push away)
            if (mouse.x !== null && mouse.y !== null) {
                let dx = this.x - mouse.x;
                let dy = this.y - mouse.y;
                let distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < mouse.radius + this.size) {
                    if (mouse.x < this.x && this.x < canvas.width - this.size * 10) {
                        this.x += 2;
                    }
                    if (mouse.x > this.x && this.x > this.size * 10) {
                        this.x -= 2;
                    }
                    if (mouse.y < this.y && this.y < canvas.height - this.size * 10) {
                        this.y += 2;
                    }
                    if (mouse.y > this.y && this.y > this.size * 10) {
                        this.y -= 2;
                    }
                }
            }

            // Standard movement
            this.x += this.directionX;
            this.y += this.directionY;
            
            this.draw();
        }
    }

    function initParticles() {
        particlesArray = [];
        // Adaptive particle count based on screen width
        const numberOfParticles = Math.min(Math.floor((canvas.width * canvas.height) / 22000), 75);
        
        for (let i = 0; i < numberOfParticles; i++) {
            let size = (Math.random() * 2.5) + 1;
            let x = (Math.random() * ((canvas.width - size * 2) - (size * 2)) + size * 2);
            let y = (Math.random() * ((canvas.height - size * 2) - (size * 2)) + size * 2);
            let directionX = (Math.random() * 0.4) - 0.2;
            let directionY = (Math.random() * 0.4) - 0.2;
            
            // Subtle glowing green colors
            const colors = [
                'rgba(16, 185, 129, 0.25)',  // Emerald Green
                'rgba(52, 211, 153, 0.25)',  // Mint
                'rgba(5, 150, 105, 0.15)'    // Deep Forest Green
            ];
            let color = colors[Math.floor(Math.random() * colors.length)];

            particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
        }
    }

    // Connect particles when close
    function connect() {
        let opacityValue = 1;
        for (let a = 0; a < particlesArray.length; a++) {
            // Interactive connection from particles to the mouse cursor
            if (mouse.x !== null && mouse.y !== null) {
                let dxMouse = particlesArray[a].x - mouse.x;
                let dyMouse = particlesArray[a].y - mouse.y;
                let distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);
                if (distMouse < 150) {
                    let op = 1 - (distMouse / 150);
                    ctx.strokeStyle = `rgba(52, 211, 153, ${op * 0.22})`;
                    ctx.lineWidth = 1.2;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.stroke();
                }
            }

            for (let b = a; b < particlesArray.length; b++) {
                let dx = particlesArray[a].x - particlesArray[b].x;
                let dy = particlesArray[a].y - particlesArray[b].y;
                let distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 110) {
                    opacityValue = 1 - (distance / 110);
                    ctx.strokeStyle = `rgba(16, 185, 129, ${opacityValue * 0.08})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                    ctx.stroke();
                }
            }
        }
    }

    // Animation Loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
        }
        connect();
        animationFrameId = requestAnimationFrame(animate);
    }

    window.addEventListener('resize', () => {
        cancelAnimationFrame(animationFrameId);
        setCanvasSize();
        animate();
    });

    setCanvasSize();
    animate();
}



/* ==========================================================================
   SCROLL INTERSECTION OBSERVER FOR TRANSITIONS
   ========================================================================== */
function initIntersectionObserver() {
    const items = document.querySelectorAll('.animate-on-scroll');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    if (items.length === 0) return;

    // Fade-in sections on scroll
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                scrollObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    items.forEach(item => {
        scrollObserver.observe(item);
    });

    // Active Navigation Link on Scroll
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        threshold: 0.5,
        rootMargin: '-80px 0px -50% 0px'
    });

    sections.forEach(sec => {
        sectionObserver.observe(sec);
    });
}

/* ==========================================================================
   PROJECT QUICK VIEW MODALS (SECURE DOM INJECTIONS ONLY)
   ========================================================================== */
function initProjectModals() {
    const modal = document.getElementById('project-modal');
    const modalClose = document.getElementById('modal-close');
    const container = document.getElementById('modal-content-container');
    const triggers = document.querySelectorAll('.project-btn-quickview');

    if (!modal || !modalClose || !container) return;

    // Database of project content details
    const projectsData = {
        riderhub: {
            title: "RiderHub",
            subtitle: "Travel Guide Mobile Web Application",
            description: "Developed a mobile-responsive travel guide web application using Python and Node.js, enabling users to explore destinations, manage trip plans, and access travel information seamlessly. It incorporates client-side coordinate rendering, device alignment adjustments, and responsive visual segments.",
            features: [
                "Itinerary management tracking and updates",
                "User account registration and custom profile pages",
                "Cross-device mobile rendering framework compatibility",
                "Trip coordinate mapping and location guidelines"
            ],
            github: "https://github.com",
            live: "https://rider-hub-6rgn.vercel.app"
        },
        diseasedetection: {
            title: "Pulmo AI - Multi-Disease Detection System",
            subtitle: "Deep Learning Medical Diagnosis",
            description: "Developed a deep learning-based disease detection system using chest X-ray images for automated medical diagnosis. Applied image preprocessing techniques and trained Convolutional Neural Network (CNN) models to improve accuracy. The workflow was evaluated on metric ratios including accuracy, precision, and recall.",
            features: [
                "Convolutional Neural Network model structures built with TensorFlow",
                "Image loaders and transformations configured via OpenCV",
                "Analytical metric evaluation (precision, recall, F1-scores)",
                "Robust data manipulation pipelines using NumPy and Pandas"
            ],
            github: "https://github.com",
            live: "https://pulmo-ai-puce.vercel.app"
        },
        inventory: {
            title: "Smart Inventory System",
            subtitle: "Full-Stack Resource Manager",
            description: "Built a web-based inventory management application for managing product inventory and supplier information with an intuitive user interface. Built with an emphasis on schema integrity, data validation checks, and seamless visual components for inventory updates.",
            features: [
                "Product stock balance logs and dynamic low-stock notifications",
                "Supplier relations database schemas and interaction panels",
                "Full-stack CRUD endpoints with secure SQLite backend integrations",
                "Visual charts for inventory asset valuation summaries"
            ],
            github: "https://github.com",
            live: "https://render.com"
        }
    };

    function openModal(projectId) {
        const data = projectsData[projectId];
        if (!data) return;

        // Clear existing modal contents safely
        container.replaceChildren();

        // Create structure using secure document.createElement (strictly no innerHTML)
        const titleEl = document.createElement('h3');
        titleEl.className = 'modal-title';
        titleEl.textContent = data.title;

        const subEl = document.createElement('h4');
        subEl.className = 'modal-subtitle';
        subEl.textContent = data.subtitle;

        const descEl = document.createElement('p');
        descEl.className = 'modal-desc';
        descEl.textContent = data.description;

        const featuresTitle = document.createElement('h5');
        featuresTitle.className = 'modal-features-title';
        featuresTitle.textContent = "Key Technical Features:";

        const listEl = document.createElement('ul');
        listEl.className = 'modal-features-list';
        data.features.forEach(feat => {
            const li = document.createElement('li');
            li.textContent = feat;
            listEl.appendChild(li);
        });

        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'modal-actions';

        // GitHub Button
        const gitBtn = document.createElement('a');
        gitBtn.className = 'btn btn-primary';
        gitBtn.href = data.github;
        gitBtn.target = '_blank';
        gitBtn.rel = 'noopener noreferrer';
        gitBtn.textContent = 'View Code';

        // Add standard inline SVG to the button safely via DOMParser
        const gitSvgStr = '<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>';
        const parsedGitSvg = new DOMParser().parseFromString(gitSvgStr, 'image/svg+xml').documentElement;
        gitBtn.appendChild(parsedGitSvg);

        // Live Demo Button
        const liveBtn = document.createElement('a');
        liveBtn.className = 'btn btn-secondary';
        liveBtn.href = data.live;
        liveBtn.target = '_blank';
        liveBtn.rel = 'noopener noreferrer';
        liveBtn.textContent = 'Live Demo';

        const liveSvgStr = '<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>';
        const parsedLiveSvg = new DOMParser().parseFromString(liveSvgStr, 'image/svg+xml').documentElement;
        liveBtn.appendChild(parsedLiveSvg);

        actionsDiv.appendChild(gitBtn);
        actionsDiv.appendChild(liveBtn);

        // Append everything to the main content container
        container.appendChild(titleEl);
        container.appendChild(subEl);
        container.appendChild(descEl);
        container.appendChild(featuresTitle);
        container.appendChild(listEl);
        container.appendChild(actionsDiv);

        // Open modal
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    // Attach trigger clicks
    triggers.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.project-card');
            if (card) {
                const projectId = card.getAttribute('data-project-id');
                openModal(projectId);
            }
        });
    });

    // Close buttons
    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Escape Key closing
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) {
            closeModal();
        }
    });
}

/* ==========================================================================
   SECURE CONTACT FORM WITH CLIENT-SIDE VALIDATION & TOAST
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById('portfolio-contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameInput = document.getElementById('contact-name');
        const emailInput = document.getElementById('contact-email');
        const msgInput = document.getElementById('contact-message');

        const nameErr = document.getElementById('name-error');
        const emailErr = document.getElementById('email-error');
        const msgErr = document.getElementById('message-error');

        // Reset states
        let isValid = true;
        
        nameInput.classList.remove('error');
        emailInput.classList.remove('error');
        msgInput.classList.remove('error');
        
        nameErr.textContent = '';
        emailErr.textContent = '';
        msgErr.textContent = '';

        // Validation - Name
        if (!nameInput.value.trim()) {
            nameInput.classList.add('error');
            nameErr.textContent = 'Please enter your name.';
            isValid = false;
        }

        // Validation - Email (Standard safe email regex)
        const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailInput.value.trim()) {
            emailInput.classList.add('error');
            emailErr.textContent = 'Please enter your email.';
            isValid = false;
        } else if (!emailPattern.test(emailInput.value.trim())) {
            emailInput.classList.add('error');
            emailErr.textContent = 'Please enter a valid email address.';
            isValid = false;
        }

        // Validation - Message
        if (!msgInput.value.trim()) {
            msgInput.classList.add('error');
            msgErr.textContent = 'Please enter a message.';
            isValid = false;
        }

        if (isValid) {
            const submitButton = form.querySelector('.btn-submit');
            const originalBtnText = submitButton.querySelector('span').textContent;
            submitButton.disabled = true;
            submitButton.querySelector('span').textContent = 'Sending...';

            fetch("https://formsubmit.co/ajax/jpdharshansst@gmail.com", {
                method: "POST",
                headers: { 
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    name: nameInput.value.trim(),
                    email: emailInput.value.trim(),
                    message: msgInput.value.trim()
                })
            })
            .then(response => response.json())
            .then(data => {
                submitButton.disabled = false;
                submitButton.querySelector('span').textContent = originalBtnText;
                showToast('Thank you! Your message has been sent successfully.', 'success');
                form.reset();
            })
            .catch(error => {
                submitButton.disabled = false;
                submitButton.querySelector('span').textContent = originalBtnText;
                showToast('Oops! There was a problem sending your message.', 'error');
            });
        } else {
            showToast('Please fix the errors in the form before submitting.', 'error');
        }
    });
}

/* ==========================================================================
   TOAST NOTIFICATION GENERATOR
   ========================================================================== */
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    // Create toast
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    // Add descriptive text
    toast.textContent = message;

    // Add close delay
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'toast-out 0.4s ease forwards';
        // Remove from DOM after slide out animation completes
        setTimeout(() => {
            toast.remove();
        }, 400);
    }, 4000);
}

// Add CSS keyframe style dynamically to handle toast exit animation securely
(() => {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes toast-out {
            to {
                transform: translateY(-20px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
})();
