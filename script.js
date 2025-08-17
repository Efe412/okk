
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

    // News slider functionality (hidden but functional)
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
    if (nextBtn) nextBtn.addEventListener('click', nextNews);
    if (prevBtn) prevBtn.addEventListener('click', prevNews);

    // Auto-advance news every 4 seconds
    setInterval(nextNews, 4000);

    // Smooth scrolling for navigation links
    document.querySelectorAll('.menu-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            document.querySelectorAll('.menu-link').forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Scroll to corresponding section if exists
            const target = this.getAttribute('href');
            const targetSection = document.querySelector(target);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Floating button functionality
    const floatingButton = document.querySelector('.terfi-button');
    if (floatingButton) {
        floatingButton.addEventListener('click', function() {
            const terfiSection = document.getElementById('terfi-section');
            if (terfiSection) {
                terfiSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }

    // Title animation - Letter by letter deletion and recreation
    const titleElement = document.getElementById('page-title');
    const originalTitle = 'Özel Kuvvetler Komutanlığı';
    let currentTitle = originalTitle;
    let isDeleting = false;
    let letterIndex = 0;

    function animateTitle() {
        if (isDeleting) {
            // Delete letters one by one
            if (letterIndex > 1) { // Keep at least "Ö"
                currentTitle = originalTitle.substring(0, letterIndex - 1);
                titleElement.textContent = currentTitle;
                letterIndex--;
                setTimeout(animateTitle, 1000); // 1 second between each letter deletion
            } else {
                // Start adding letters back
                isDeleting = false;
                letterIndex = 1;
                setTimeout(animateTitle, 1000);
            }
        } else {
            // Add letters one by one
            if (letterIndex < originalTitle.length) {
                letterIndex++;
                currentTitle = originalTitle.substring(0, letterIndex);
                titleElement.textContent = currentTitle;
                setTimeout(animateTitle, 1000); // 1 second between each letter addition
            } else {
                // Start deleting again after full title is shown
                isDeleting = true;
                letterIndex = originalTitle.length;
                setTimeout(animateTitle, 3000); // Wait 3 seconds before starting to delete
            }
        }
    }

    // Start title animation after intro
    setTimeout(() => {
        animateTitle();
    }, 4000);

    // Chroma system - keyboard listener
    let chromaInput = '';
    document.addEventListener('keydown', function(e) {
        chromaInput += e.key.toLowerCase();
        
        // Keep only last 6 characters
        if (chromaInput.length > 6) {
            chromaInput = chromaInput.slice(-6);
        }
        
        if (chromaInput === 'chroma') {
            window.open('admin.html', '_blank');
            chromaInput = '';
        }
    });

    // Add parallax effect to background
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallax = scrolled * 0.2;
        const bannerContent = document.querySelector('.banner-content');
        if (bannerContent) {
            bannerContent.style.transform = `translateY(${parallax}px)`;
        }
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
    document.querySelectorAll('.terfi-content, .btf-logo-section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(section);
    });

    console.log('BTF Özel Kuvvetler Komutanlığı sitesi yüklendi.');
});
