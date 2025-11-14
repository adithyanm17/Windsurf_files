// DOM Elements
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.nav-link');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-links');
const sections = document.querySelectorAll('section');
const scrollDown = document.querySelector('.scroll-down');
const form = document.getElementById('contact-form');

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Update active nav link
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
});

// Close mobile menu when clicking a nav link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Scroll reveal animation
const revealElements = () => {
    const elements = document.querySelectorAll('.exhibitor-card, .innovation-card, .timeline-item, .form-group, .info-item');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (elementPosition < screenPosition) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
};

// Initialize elements with animation
window.addEventListener('load', () => {
    // Add initial styles for animation
    document.querySelectorAll('.exhibitor-card, .innovation-card, .timeline-item, .form-group, .info-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    });
    
    // Initial reveal check
    revealElements();
    
    // Load data
    loadExhibitors();
    loadInnovations();
    loadSchedule();
    
    // Initialize particles
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: { value: 80, density: { enable: true, value_area: 800 } },
                color: { value: '#6c63ff' },
                shape: { type: 'circle' },
                opacity: {
                    value: 0.5,
                    random: true,
                    anim: { enable: true, speed: 1, opacity_min: 0.1, sync: false }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: { enable: true, speed: 2, size_min: 0.1, sync: false }
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#6c63ff',
                    opacity: 0.2,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 1,
                    direction: 'none',
                    random: false,
                    straight: false,
                    out_mode: 'out',
                    bounce: false,
                    attract: { enable: false, rotateX: 600, rotateY: 1200 }
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: { enable: true, mode: 'grab' },
                    onclick: { enable: true, mode: 'push' },
                    resize: true
                },
                modes: {
                    grab: { distance: 140, line_linked: { opacity: 0.5 } },
                    push: { particles_nb: 4 }
                }
            },
            retina_detect: true
        });
    }
});

// Scroll event for reveal animation
window.addEventListener('scroll', revealElements);

// Form submission
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        // Show loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        
        // Simulate form submission (replace with actual form submission)
        setTimeout(() => {
            // Show success message
            const successMessage = document.createElement('div');
            successMessage.className = 'success-message';
            successMessage.innerHTML = '<i class="fas fa-check-circle"></i> Message sent successfully!';
            form.appendChild(successMessage);
            
            // Reset form
            form.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Remove success message after 5 seconds
            setTimeout(() => {
                successMessage.remove();
            }, 5000);
        }, 1500);
    });
}

// Load exhibitors data
function loadExhibitors() {
    const exhibitors = [
        {
            name: 'TechNova',
            category: 'Electronics',
            description: 'Pioneering the future of consumer electronics with innovative designs.',
            image: 'https://source.unsplash.com/random/400x300/?tech,electronics'
        },
        {
            name: 'SoftCircle',
            category: 'Software',
            description: 'Creating cutting-edge software solutions for modern businesses.',
            image: 'https://source.unsplash.com/random/400x300/?software,code'
        },
        {
            name: 'FutureLabs',
            category: 'AI & Robotics',
            description: 'Advancing artificial intelligence and robotics for a smarter tomorrow.',
            image: 'https://source.unsplash.com/random/400x300/?robot,ai'
        },
        {
            name: 'GreenTech',
            category: 'Sustainability',
            description: 'Sustainable technology solutions for a greener planet.',
            image: 'https://source.unsplash.com/random/400x300/?sustainability,green'
        },
        {
            name: 'DataSphere',
            category: 'Big Data',
            description: 'Transforming data into actionable insights for businesses worldwide.',
            image: 'https://source.unsplash.com/random/400x300/?data,analytics'
        },
        {
            name: 'CloudNova',
            category: 'Cloud Computing',
            description: 'Scalable cloud solutions for enterprises of all sizes.',
            image: 'https://source.unsplash.com/random/400x300/?cloud,server'
        }
    ];
    
    const exhibitorsGrid = document.querySelector('.exhibitors-grid');
    
    if (exhibitorsGrid) {
        exhibitorsGrid.innerHTML = exhibitors.map(exhibitor => `
            <div class="exhibitor-card">
                <img src="${exhibitor.image}" alt="${exhibitor.name}" class="exhibitor-img">
                <div class="exhibitor-info">
                    <h3 class="exhibitor-name">${exhibitor.name}</h3>
                    <span class="exhibitor-category">${exhibitor.category}</span>
                    <p class="exhibitor-desc">${exhibitor.description}</p>
                    <a href="#" class="btn btn-secondary">Learn More</a>
                </div>
            </div>
        `).join('');
    }
}

// Load innovations data
function loadInnovations() {
    const innovations = [
        {
            title: 'Neural Interface',
            company: 'NeuroTech',
            description: 'Direct brain-computer interface for seamless human-machine interaction.',
            image: 'https://source.unsplash.com/random/400x300/?brain,technology'
        },
        {
            title: 'Quantum Processor',
            company: 'Qubit Labs',
            description: 'Next-generation quantum computing processor with unprecedented speed.',
            image: 'https://source.unsplash.com/random/400x300/?quantum,computer'
        },
        {
            title: 'Smart Home AI',
            company: 'HomeMind',
            description: 'Intelligent home automation system that learns and adapts to your lifestyle.',
            image: 'https://source.unsplash.com/random/400x300/?smart,home'
        }
    ];
    
    const innovationsGrid = document.querySelector('.innovations-grid');
    
    if (innovationsGrid) {
        innovationsGrid.innerHTML = innovations.map(innovation => `
            <div class="innovation-card">
                <img src="${innovation.image}" alt="${innovation.title}" class="innovation-img">
                <div class="innovation-info">
                    <h3 class="innovation-title">${innovation.title}</h3>
                    <span class="innovation-company">by ${innovation.company}</span>
                    <p class="innovation-desc">${innovation.description}</p>
                    <a href="#" class="btn btn-primary">View Demo</a>
                </div>
            </div>
        `).join('');
    }
}

// Load schedule data
function loadSchedule() {
    const schedule = [
        {
            time: '09:00 AM',
            title: 'Registration & Welcome Coffee',
            speaker: 'Event Team',
            description: 'Check-in and network with fellow attendees over coffee and light refreshments.'
        },
        {
            time: '10:00 AM',
            title: 'Opening Keynote: The Future of Technology',
            speaker: 'Dr. Sarah Chen',
            description: 'Exploring the latest trends and innovations shaping our technological future.'
        },
        {
            time: '11:30 AM',
            title: 'Panel: AI in Everyday Life',
            speaker: 'Various Experts',
            description: 'Discussion on how artificial intelligence is transforming our daily experiences.'
        },
        {
            time: '01:00 PM',
            title: 'Networking Lunch',
            speaker: 'All Attendees',
            description: 'Enjoy a delicious lunch while connecting with industry professionals.'
        },
        {
            time: '02:30 PM',
            title: 'Workshop: Building with Blockchain',
            speaker: 'Alex Johnson',
            description: 'Hands-on session on developing decentralized applications.'
        },
        {
            time: '04:00 PM',
            title: 'Closing Remarks',
            speaker: 'Event Team',
            description: 'Wrap-up and key takeaways from the event.'
        }
    ];
    
    const timeline = document.querySelector('.timeline');
    
    if (timeline) {
        timeline.innerHTML = schedule.map((item, index) => `
            <div class="timeline-item ${index % 2 === 0 ? 'left' : 'right'}">
                <div class="timeline-content">
                    <span class="timeline-time">${item.time}</span>
                    <h3 class="timeline-title">${item.title}</h3>
                    <span class="timeline-speaker">${item.speaker}</span>
                    <p class="timeline-desc">${item.description}</p>
                </div>
            </div>
        `).join('');
    }
}

// Add animation to buttons on hover
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('mouseenter', (e) => {
        const x = e.pageX - button.getBoundingClientRect().left;
        const y = e.pageY - button.getBoundingClientRect().top;
        
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;
        
        button.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 1000);
    });
});

// Add animation to form inputs
const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');
formInputs.forEach(input => {
    input.addEventListener('focus', () => {
        input.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', () => {
        if (!input.value) {
            input.parentElement.classList.remove('focused');
        }
    });
    
    // Check if input has value on page load
    if (input.value) {
        input.parentElement.classList.add('focused');
    }
});

// Add smooth scroll to anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Add animation to timeline items on scroll
const timelineItems = document.querySelectorAll('.timeline-item');
const timeline = document.querySelector('.timeline');

if (timeline) {
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }
        });
    }, { threshold: 0.1 });
    
    timelineItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = index % 2 === 0 ? 'translateX(-50px)' : 'translateX(50px)';
        item.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        timelineObserver.observe(item);
    });
}

// Add animation to cards on scroll
const cards = document.querySelectorAll('.exhibitor-card, .innovation-card, .info-item');

if (cards.length > 0) {
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    cards.forEach(card => {
        cardObserver.observe(card);
    });
}

// Add loading animation for images
document.querySelectorAll('img').forEach(img => {
    img.style.transition = 'opacity 0.3s ease-in-out';
    
    if (img.complete) {
        img.style.opacity = '1';
    } else {
        img.style.opacity = '0';
        img.addEventListener('load', () => {
            img.style.opacity = '1';
        });
    }
});
