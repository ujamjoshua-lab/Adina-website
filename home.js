// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const closeMenu = document.getElementById('closeMenu');
const mobileMenu = document.getElementById('mobileMenu');
const overlay = document.getElementById('overlay');

if (mobileMenuBtn && closeMenu && mobileMenu && overlay) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    closeMenu.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    overlay.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
}

        (function() {
            // ----- GALLERY DATA (stylish mix) -----
            const galleryItems = [
                { id:1, src:'./Image/adina use3.mp4', category:'meal', title:'Have a taste of the Adina experience, and see for yourself', desc:'#PlacetoEat', span:'tall' },
                { id:2, src:'./Image/adina02.png', category:'people', title:'Our Stir Fry Beef Pasta is the flavor explosion you need', desc:'#AdinaPeriPeri', span:'wide' },
                { id:3, src:'./Image/adina9.png', category:'people', title:'where fast food meets fine aesthetics', desc:'#PlacetoEat', span:'tall' },
                { id:4, src:'./Image/adina6.png', category:'meal', title:'Great Meal', desc:'#Adina', span:'tall' },
                { id:5, src:'./Image/adina.jpeg', category:'meal', title:'Great Meal', desc:'#Adina', span:'short' }
            ];

            const galleryGrid = document.getElementById('galleryGrid');
            const filterBtns = document.querySelectorAll('.filter-btn');
            let currentFilter = 'all';
            let currentItems = []; // for lightbox navigation

            // Render gallery based on filter
            function renderGallery(filter) {
                const filtered = filter === 'all' ? galleryItems : galleryItems.filter(item => item.category === filter);
                currentItems = filtered; // store for lightbox

                if (filtered.length === 0) {
                    galleryGrid.innerHTML = `<div class="no-results">✨ no images in this category ✨</div>`;
                    return;
                }

                let html = '';
                filtered.forEach((item, index) => {
                    let spanClass = '';
                    if (item.span === 'tall') spanClass = 'tall';
                    else if (item.span === 'wide') spanClass = 'wide';
                    else if (item.span === 'span-2') spanClass = 'span-2';

                    const isVideo = item.src.endsWith('.mp4') || item.src.endsWith('.webm') || item.src.endsWith('.mov');
                    const mediaElement = isVideo 
                        ? `<video src="${item.src}" alt="${item.title}" loading="lazy" muted style="width: 100%; height: 100%; object-fit: cover;"></video>`
                        : `<img src="${item.src}" alt="${item.title}" loading="lazy">`;

                    html += `
                        <div class="gallery-item ${spanClass}" data-index="${index}" data-id="${item.id}" data-category="${item.category}" data-is-video="${isVideo}">
                            ${mediaElement}
                            <div class="gallery-overlay">
                                <h4>${item.title}</h4>
                                <p><i class="fas fa-utensils"></i> ${item.desc}</p>
                            </div>
                        </div>
                    `;
                });
                galleryGrid.innerHTML = html;
                attachGalleryClickHandlers();
                attachVideoHoverHandlers();
            }

            // Attach click to each item to open lightbox
            function attachGalleryClickHandlers() {
                document.querySelectorAll('.gallery-item').forEach(item => {
                    item.addEventListener('click', function() {
                        const idx = this.dataset.index;
                        if (idx !== undefined) openLightbox(parseInt(idx));
                    });
                });
            }

            // Attach hover handlers to videos for autoplay
            function attachVideoHoverHandlers() {
                document.querySelectorAll('.gallery-item[data-is-video="true"]').forEach(item => {
                    const video = item.querySelector('video');
                    if (video) {
                        item.addEventListener('mouseenter', () => {
                            video.play();
                        });
                        item.addEventListener('mouseleave', () => {
                            video.pause();
                            video.currentTime = 0;
                        });
                    }
                });
            }

            // Lightbox elements
            const lightbox = document.getElementById('lightbox');
            const lightboxMediaContainer = document.getElementById('lightboxMediaContainer');
            const lightboxCaption = document.getElementById('lightboxCaption');
            const lightboxClose = document.getElementById('lightboxClose');
            const lightboxPrev = document.getElementById('lightboxPrev');
            const lightboxNext = document.getElementById('lightboxNext');
            const lightboxCounter = document.getElementById('lightboxCounter');
            let currentIndex = 0;

            function openLightbox(index) {
                if (!currentItems.length) return;
                currentIndex = index;
                updateLightbox();
                lightbox.classList.add('show');
                document.body.style.overflow = 'hidden';
            }

            function updateLightbox() {
                const item = currentItems[currentIndex];
                const isVideo = item.src.endsWith('.mp4') || item.src.endsWith('.webm') || item.src.endsWith('.mov');
                
                if (isVideo) {
                    lightboxMediaContainer.innerHTML = `<video src="${item.src}" style="max-width: 100%; max-height: 80vh; object-fit: contain;" controls autoplay muted></video>`;
                    currentLightboxVideo = lightboxMediaContainer.querySelector('video');
                } else {
                    lightboxMediaContainer.innerHTML = `<img src="${item.src}" alt="${item.title}" style="max-width: 100%; max-height: 80vh; object-fit: contain;">`;
                    currentLightboxVideo = null;
                }
                
                lightboxCaption.innerHTML = `${item.title} — ${item.desc}`;
                lightboxCounter.innerHTML = `${currentIndex+1} / ${currentItems.length}`;
            }

            function closeLightbox() {
                lightbox.classList.remove('show');
                document.body.style.overflow = '';
            }

            function nextImage() {
                if (currentItems.length === 0) return;
                currentIndex = (currentIndex + 1) % currentItems.length;
                updateLightbox();
            }

            function prevImage() {
                if (currentItems.length === 0) return;
                currentIndex = (currentIndex - 1 + currentItems.length) % currentItems.length;
                updateLightbox();
            }

            // Event listeners for lightbox
            lightboxClose.addEventListener('click', closeLightbox);
            lightboxNext.addEventListener('click', nextImage);
            lightboxPrev.addEventListener('click', prevImage);
            window.addEventListener('keydown', (e) => {
                if (!lightbox.classList.contains('show')) return;
                if (e.key === 'Escape') closeLightbox();
                if (e.key === 'ArrowRight') nextImage();
                if (e.key === 'ArrowLeft') prevImage();
            });

            // Filter buttons
            filterBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    filterBtns.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    currentFilter = btn.dataset.filter;
                    renderGallery(currentFilter);
                });
            });

            // Mobile menu toggle
            const mobileBtn = document.getElementById('mobileMenuBtn');
            const navMenu = document.getElementById('navMenu');
            mobileBtn.addEventListener('click', () => {
                navMenu.classList.toggle('show');
            });

            // Initial render
            renderGallery('all');
        })();

// Sticky Header
const mainHeader = document.querySelector('.main-header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        mainHeader.classList.add('scrolled');
    } else {
        mainHeader.classList.remove('scrolled');
    }
});

// Testimonial Slider
const dots = document.querySelectorAll('.dot');
const testimonials = document.querySelectorAll('.testimonial');
let currentSlide = 0;

function showSlide(n) {
    const slider = document.querySelector('.testimonials-slider');
    if (slider) {
        slider.style.transform = `translateX(-${n * 100}%)`;

        // Remove active class from all dots
        dots.forEach(dot => {
            dot.classList.remove('active');
        });

        // Activate dot
        if (dots[n]) {
            dots[n].classList.add('active');
        }
        currentSlide = n;
    }
}

// Add click event to dots
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        showSlide(index);
    });
});

// Auto slide testimonials
if (testimonials.length > 0) {
    setInterval(() => {
        currentSlide = (currentSlide + 1) % testimonials.length;
        showSlide(currentSlide);
    }, 5000);
}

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
            
            // Close mobile menu if open
            mobileMenu.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
});

// Initialize with first testimonial
if (typeof showSlide === 'function') {
    showSlide(0);
}

// Footer animation on scroll
const footer = document.querySelector('footer');
if (footer) {
    const footerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                footer.style.opacity = '1';
                footer.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    footer.style.opacity = '0';
    footer.style.transform = 'translateY(20px)';
    footer.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    footerObserver.observe(footer);
}