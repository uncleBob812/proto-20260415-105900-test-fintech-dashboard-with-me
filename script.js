// Interactive JavaScript for proto-20260415-105900-test-fintech-dashboard-with-me
console.log('🚀 Prototype loaded:', 'proto-20260415-105900-test-fintech-dashboard-with-me');
console.log('📝 Prompt:', "Test FinTech dashboard with metrics cards and charts");

document.addEventListener('DOMContentLoaded', function() {
    // Update live time
    function updateLiveTime() {
        const now = new Date();
        const timeString = now.toLocaleString('en-US', {
            timeZone: 'UTC',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            timeZoneName: 'short'
        });
        
        const timeElements = document.querySelectorAll('.meta-item span');
        timeElements.forEach(el => {
            if (el.textContent.includes('UTC')) {
                el.textContent = timeString;
            }
        });
    }
    
    // Update time immediately and every second
    updateLiveTime();
    setInterval(updateLiveTime, 1000);
    
    // Add animation to features on hover
    const features = document.querySelectorAll('.feature');
    features.forEach(feature => {
        feature.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.feature-icon i');
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(10deg)';
                icon.style.transition = 'transform 0.3s ease';
            }
        });
        
        feature.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.feature-icon i');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
    
    // Add click effect to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.7);
                transform: scale(0);
                animation: ripple 0.6s linear;
                width: ${size}px;
                height: ${size}px;
                top: ${y}px;
                left: ${x}px;
                pointer-events: none;
            `;
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Add CSS for ripple effect
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        .btn {
            position: relative;
            overflow: hidden;
        }
    `;
    document.head.appendChild(style);
    
    // Add scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe sections
    document.querySelectorAll('.section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
    
    // Console greeting
    console.log('%c🎉 Prototype Ready!', 'color: #4361ee; font-size: 16px; font-weight: bold;');
    console.log('%c🌐 Live at: ' + 'https://uncleBob812.github.io/proto-20260415-105900-test-fintech-dashboard-with-me/', 'color: #4cc9f0;');
    console.log('%c📁 Source: ' + 'https://github.com/uncleBob812/proto-20260415-105900-test-fintech-dashboard-with-me', 'color: #7209b7;');
    
    // Display welcome message
    setTimeout(() => {
        console.log('💡 Tip: Check the network tab to see GitHub Pages serving your files!');
    }, 2000);
});

// Utility function to copy URL to clipboard
function copyUrlToClipboard() {
    const url = 'https://uncleBob812.github.io/proto-20260415-105900-test-fintech-dashboard-with-me/';
    navigator.clipboard.writeText(url).then(() => {
        alert('URL copied to clipboard!');
    }).catch(err => {
        console.error('Failed to copy URL:', err);
    });
}

// Make function available globally
window.copyUrlToClipboard = copyUrlToClipboard;
