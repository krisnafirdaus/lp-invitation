// DOM Elements
const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImage');
const closeBtn = document.getElementsByClassName('close')[0];
const galleryImages = document.querySelectorAll('.gallery-image');
const scrollToTopBtn = document.getElementById('scrollToTop');
const darkModeToggle = document.getElementById('darkModeToggle');
const body = document.body;

// Image Modal Functionality
function openModal(imageSrc, imageAlt) {
    modal.classList.add('active');
    modalImg.src = imageSrc;
    modalImg.alt = imageAlt;
}

function closeModal() {
    modal.classList.remove('active');
}

// Add click event listeners to gallery images
galleryImages.forEach(img => {
    img.addEventListener('click', function() {
        const fullSrc = this.dataset.full || this.src;
        const alt = this.alt;
        openModal(fullSrc, alt);
    });
});

// Close modal when X is clicked
closeBtn.addEventListener('click', closeModal);

// Close modal when clicking outside the image
modal.addEventListener('click', function(e) {
    if (e.target === modal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

// Scroll to Top Button Functionality
function toggleScrollButton() {
    if (window.pageYOffset > 200) {
        scrollToTopBtn.classList.add('show');
    } else {
        scrollToTopBtn.classList.remove('show');
    }
}

// Show/hide scroll button on scroll
window.addEventListener('scroll', toggleScrollButton);

// Scroll to top when button is clicked
scrollToTopBtn.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Dark Mode Toggle (Extra Credit)
function initDarkMode() {
    // Check for saved dark mode preference
    if (localStorage.getItem('darkMode') === 'enabled') {
        body.classList.add('dark-mode');
    }
}

function toggleDarkMode() {
    body.classList.toggle('dark-mode');
    
    // Save preference
    if (body.classList.contains('dark-mode')) {
        localStorage.setItem('darkMode', 'enabled');
    } else {
        localStorage.setItem('darkMode', 'disabled');
    }
}

// Initialize dark mode on page load
initDarkMode();

// Add dark mode toggle event listener
darkModeToggle.addEventListener('click', toggleDarkMode);

// Add entrance animations on scroll (Intersection Observer)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.6s ease-out forwards';
        }
    });
}, observerOptions);

// Observe gallery items for animation
document.querySelectorAll('.gallery-item').forEach(item => {
    observer.observe(item);
});

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// Log initialization for debugging
console.log('Script loaded successfully!');
console.log('Gallery images found:', galleryImages.length);
console.log('Modal element:', modal ? 'Found' : 'Not found');
console.log('Scroll button:', scrollToTopBtn ? 'Found' : 'Not found');
