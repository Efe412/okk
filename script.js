
document.addEventListener('DOMContentLoaded', function() {
    // Intro animation control
    const introOverlay = document.getElementById('intro');
    const mainContent = document.getElementById('main-content');
    
    // Hide main content initially
    mainContent.style.opacity = '0';
    
    // Show main content after intro
    setTimeout(() => {
        introOverlay.style.display = 'none';
        mainContent.style.opacity = '1';
        mainContent.style.transition = 'opacity 0.5s ease-in-out';
    }, 3000);

    // News slider functionality
    const newsItems = document.querySelectorAll('.news-item');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentNewsIndex = 0;

    function showNewsItem(index) {
        newsItems.forEach((item, i) => {
            item.classList.remove('active');
            if (i === index) {
                item.classList.add('active');
            }
        });
    }

    function nextNews() {
        currentNewsIndex = (currentNewsIndex + 1) % newsItems.length;
        showNewsItem(currentNewsIndex);
    }

    function prevNews() {
        currentNewsIndex = (currentNewsIndex - 1 + newsItems.length) % newsItems.length;
        showNewsItem(currentNewsIndex);
    }

    // Event listeners for news navigation
    nextBtn.addEventListener('click', nextNews);
    prevBtn.addEventListener('click', prevNews);

    // Auto-advance news every 4 seconds
    setInterval(nextNews, 4000);

    // Smooth scrolling for navigation links
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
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

    // Add parallax effect to background
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallax = scrolled * 0.5;
        document.body.style.backgroundPositionY = parallax + 'px';
    });

    // Add fade-in animation for sections when they come into view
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

    // Observe sections for animation
    document.querySelectorAll('.promotion-section, .news-section, .bottom-section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(section);
    });

    // Add hover effects for images
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        img.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Chroma sistem - klavye dinleyicisi
    let chromaInput = '';
    document.addEventListener('keydown', function(e) {
        chromaInput += e.key.toLowerCase();
        
        // Son 6 karakteri kontrol et
        if (chromaInput.length > 6) {
            chromaInput = chromaInput.slice(-6);
        }
        
        if (chromaInput === 'chroma') {
            window.open('admin.html', '_blank');
            chromaInput = '';
        }
    });

    console.log('BTF Özel Kuvvetler Komutanlığı sitesi yüklendi.');
});
