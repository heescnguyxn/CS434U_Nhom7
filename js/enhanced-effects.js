// Enhanced UI Effects and Animations
document.addEventListener('DOMContentLoaded', function() {
    initializeEnhancedEffects();
});

function initializeEnhancedEffects() {
    // Add enhanced classes to existing elements
    enhanceExistingElements();
    
    // Initialize scroll animations
    initializeScrollAnimations();
    
    // Add particle background
    createParticleBackground();
    
    // Initialize mouse followers
    initializeMouseFollower();
    
    // Add ripple effects
    addRippleEffects();
    
    // Initialize page transitions
    initializePageTransitions();
    
    console.log('✨ Enhanced effects initialized!');
}

function enhanceExistingElements() {
    // Enhance cards
    const cards = document.querySelectorAll('.stat-card, .modal-content, .table-container');
    cards.forEach(card => {
        card.classList.add('card-enhanced');
    });
    
    // Enhance buttons
    const buttons = document.querySelectorAll('.btn-add, .btn-filter, .btn-refresh');
    buttons.forEach(btn => {
        btn.classList.add('btn-enhanced');
    });
    
    // Enhance tables
    const tables = document.querySelectorAll('.data-table');
    tables.forEach(table => {
        table.classList.add('table-enhanced');
    });
    
    // Add scroll animation class to main content
    const mainContent = document.querySelector('main, .dashboard');
    if (mainContent) {
        mainContent.classList.add('page-transition');
    }
}

function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Add scroll animation to elements
    const elements = document.querySelectorAll('.stat-card, .data-table, .form-group');
    elements.forEach((el, index) => {
        el.classList.add('scroll-animate');
        el.style.animationDelay = `${index * 0.1}s`;
        observer.observe(el);
    });
}

function createParticleBackground() {
    const canvas = document.createElement('canvas');
    canvas.id = 'particle-canvas';
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '-1';
    canvas.style.opacity = '0.1';
    document.body.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    const particleCount = 50;
    
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.radius = Math.random() * 2 + 1;
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            
            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = '#667eea';
            ctx.fill();
        }
    }
    
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

function initializeMouseFollower() {
    const follower = document.createElement('div');
    follower.className = 'mouse-follower';
    follower.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        background: radial-gradient(circle, rgba(103,126,234,0.8) 0%, rgba(118,75,162,0.4) 100%);
        border-radius: 50%;
        pointer-events: none;
        mix-blend-mode: multiply;
        z-index: 9999;
        transition: transform 0.1s ease;
        opacity: 0;
    `;
    document.body.appendChild(follower);
    
    let mouseX = 0, mouseY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        follower.style.left = mouseX - 10 + 'px';
        follower.style.top = mouseY - 10 + 'px';
        follower.style.opacity = '1';
    });
    
    document.addEventListener('mouseleave', () => {
        follower.style.opacity = '0';
    });
}

function addRippleEffects() {
    document.addEventListener('click', function(e) {
        const target = e.target;
        
        if (target.matches('button, .btn-enhanced, .card-enhanced, .stat-card')) {
            createRipple(e, target);
        }
    });
}

function createRipple(event, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: radial-gradient(circle, rgba(255,255,255,0.6) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
        animation: ripple-animation 0.6s linear;
    `;
    
    // Add ripple styles if not already present
    if (!document.querySelector('#ripple-styles')) {
        const style = document.createElement('style');
        style.id = 'ripple-styles';
        style.textContent = `
            @keyframes ripple-animation {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

function initializePageTransitions() {
    // Smooth page transitions
    const links = document.querySelectorAll('a[href]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href && !href.startsWith('#') && !href.startsWith('tel:') && !href.startsWith('mailto:')) {
                e.preventDefault();
                
                document.body.style.opacity = '0.7';
                document.body.style.transform = 'scale(0.95)';
                document.body.style.transition = 'all 0.3s ease';
                
                setTimeout(() => {
                    window.location.href = href;
                }, 300);
            }
        });
    });
}

// Add floating animation to specific elements
function addFloatingAnimation() {
    const floatingElements = document.querySelectorAll('.btn-book, .logo');
    
    floatingElements.forEach(el => {
        el.style.animation = 'floating 3s ease-in-out infinite';
    });
}

// Initialize enhanced notifications
function showEnhancedNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
            <span style="font-size: 20px;">${getNotificationIcon(type)}</span>
            <span>${message}</span>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 10000;
        max-width: 400px;
        animation: slideInFromRight 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideInFromRight 0.3s ease-out reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function getNotificationIcon(type) {
    switch(type) {
        case 'success': return '✅';
        case 'error': return '❌';
        case 'warning': return '⚠️';
        default: return 'ℹ️';
    }
}

// Auto-initialize floating animation after page load
setTimeout(addFloatingAnimation, 1000);

// Export functions for global use
window.enhancedEffects = {
    showNotification: showEnhancedNotification,
    createRipple: createRipple,
    addFloatingAnimation: addFloatingAnimation
};