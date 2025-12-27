// Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const sidebar = document.querySelector('.sidebar');

menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('active');
});

// Close sidebar when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        sidebar.classList.remove('active');
    });
});

// Close sidebar when clicking outside
document.addEventListener('click', (e) => {
    if (!sidebar.contains(e.target) && 
        !menuToggle.contains(e.target)) {
        sidebar.classList.remove('active');
    }
});

// Mood tracking functionality
document.querySelectorAll('.mood-option').forEach(option => {
    option.addEventListener('click', function() {
        // Remove active class from all options
        document.querySelectorAll('.mood-option').forEach(opt => {
            opt.classList.remove('active');
        });
        
        // Add active class to clicked option
        this.classList.add('active');
        
        // Store mood data
        const mood = this.dataset.mood;
        console.log('Mood selected:', mood);
        
        // You can add actual mood logging logic here
    });
});

// Meditation session functionality
document.querySelectorAll('.meditation-option').forEach(option => {
    option.addEventListener('click', function() {
        const sessionType = this.querySelector('span').textContent;
        console.log('Starting meditation session:', sessionType);
        
        // You can add actual meditation session logic here
    });
});

// Chat option functionality
document.querySelectorAll('.chat-option').forEach(option => {
    option.addEventListener('click', function() {
        const chatType = this.querySelector('span').textContent;
        console.log('Opening chat:', chatType);
        
        // You can add actual chat functionality here
    });
});

// Button click animations
document.querySelectorAll('.cta-button, .tool-button, .cta-primary, .cta-secondary').forEach(button => {
    button.addEventListener('click', function(e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple effect styles
const style = document.createElement('style');
style.textContent = `
    .cta-button, .tool-button, .cta-primary, .cta-secondary {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .mood-option.active {
        background: rgba(255, 255, 255, 0.3);
        transform: translateY(-2px);
    }
`;
document.head.appendChild(style);

// Console welcome message
console.log(`
💚 Welcome to Mental Health & Emotional Support - Crux
✨ Your wellness journey starts here
🧘 AI-powered mental health tools
💡 Take care of your mind, body, and soul
`);

// Performance monitoring
window.addEventListener('load', () => {
    const loadTime = performance.now();
    console.log(`⚡ Mental Health page loaded in ${Math.round(loadTime)}ms`);
});






