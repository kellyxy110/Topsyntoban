/**
 * TOPSYNTOBAN VENTURE - MAIN JAVASCRIPT
 * CEO: Tope Oyedele
 *
 * This file contains all interactive functionality for the website including:
 * - Mobile menu toggle
 * - Carousels (weekly models, testimonials)
 * - Product card generation
 * - Smooth scrolling
 * - Header scroll effects
 * - Dynamic content loading
 */

// ==========================================
// INITIALIZATION
// ==========================================

$(document).ready(function() {
    // Initialize all components
    initMobileMenu();
    initHeader();
    initHero();
    initWeeklyCarousel();
    initTestimonialsCarousel();
    loadFeaturedProducts();
    loadWeeklyFeaturedProducts();
    initSmoothScroll();
});

// ==========================================
// MOBILE MENU
// ==========================================

function initMobileMenu() {
    const $menuToggle = $('#mobile-menu-toggle');
    const $nav = $('#nav-menu');
    const $body = $('body');

    $menuToggle.on('click', function() {
        $(this).toggleClass('active');
        $nav.toggleClass('active');
        $body.toggleClass('menu-open');
    });

    // Close menu when clicking outside
    $(document).on('click', function(e) {
        if (!$(e.target).closest('.header-content').length && $nav.hasClass('active')) {
            $menuToggle.removeClass('active');
            $nav.removeClass('active');
            $body.removeClass('menu-open');
        }
    });

    // Close menu when clicking nav links
    $('.nav-link').on('click', function() {
        if (window.innerWidth <= 768) {
            $menuToggle.removeClass('active');
            $nav.removeClass('active');
            $body.removeClass('menu-open');
        }
    });
}

// ==========================================
// HEADER SCROLL EFFECTS
// ==========================================

function initHeader() {
    const $header = $('.header');
    let lastScroll = 0;

    $(window).on('scroll', function() {
        const currentScroll = $(this).scrollTop();

        // Add shadow when scrolled
        if (currentScroll > 50) {
            $header.addClass('scrolled');
        } else {
            $header.removeClass('scrolled');
        }

        lastScroll = currentScroll;
    });

    // Active nav link based on scroll position
    const sections = $('section[id]');
    $(window).on('scroll', function() {
        const scrollPos = $(window).scrollTop() + 100;

        sections.each(function() {
            const $section = $(this);
            const sectionTop = $section.offset().top;
            const sectionHeight = $section.outerHeight();
            const sectionId = $section.attr('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                $('.nav-link').removeClass('active');
                $(`.nav-link[href*="${sectionId}"]`).addClass('active');
            }
        });
    });
}

// ==========================================
// HERO ANIMATIONS
// ==========================================

function initHero() {
    // Scroll indicator smooth scroll
    $('.scroll-indicator').on('click', function() {
        $('html, body').animate({
            scrollTop: $('.weekly-models-showcase').offset().top - 80
        }, 800);
    });
}

// ==========================================
// SMOOTH SCROLLING
// ==========================================

function initSmoothScroll() {
    $('a[href*="#"]').not('[href="#"]').not('[href="#0"]').on('click', function(e) {
        if (this.hash !== '') {
            const hash = this.hash;
            const $target = $(hash);

            if ($target.length) {
                e.preventDefault();

                $('html, body').animate({
                    scrollTop: $target.offset().top - 80
                }, 800);
            }
        }
    });
}

// ==========================================
// WEEKLY MODELS CAROUSEL
// ==========================================

function initWeeklyCarousel() {
    let currentSlide = 0;
    const $slides = $('.carousel-slide');
    const $indicators = $('.carousel-indicators .indicator');
    const totalSlides = $slides.length;
    let autoPlayInterval;

    // Show specific slide
    function showSlide(index) {
        if (index >= totalSlides) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = totalSlides - 1;
        } else {
            currentSlide = index;
        }

        $slides.removeClass('active');
        $indicators.removeClass('active');

        $slides.eq(currentSlide).addClass('active');
        $indicators.eq(currentSlide).addClass('active');
    }

    // Next slide
    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    // Previous slide
    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    // Auto play
    function startAutoPlay() {
        autoPlayInterval = setInterval(nextSlide, 5000);
    }

    function stopAutoPlay() {
        clearInterval(autoPlayInterval);
    }

    // Event listeners
    $('#carousel-next').on('click', function() {
        nextSlide();
        stopAutoPlay();
        startAutoPlay();
    });

    $('#carousel-prev').on('click', function() {
        prevSlide();
        stopAutoPlay();
        startAutoPlay();
    });

    $indicators.on('click', function() {
        const index = $(this).data('slide');
        showSlide(index);
        stopAutoPlay();
        startAutoPlay();
    });

    // Pause on hover
    $('.model-carousel').on('mouseenter', stopAutoPlay);
    $('.model-carousel').on('mouseleave', startAutoPlay);

    // Start auto play
    startAutoPlay();
}

// ==========================================
// TESTIMONIALS CAROUSEL
// ==========================================

function initTestimonialsCarousel() {
    let currentTestimonial = 0;
    const $slides = $('.testimonial-slide');
    const $indicators = $('.testimonial-indicators .indicator');
    const totalSlides = $slides.length;
    let autoPlayInterval;

    // Show specific testimonial
    function showTestimonial(index) {
        if (index >= totalSlides) {
            currentTestimonial = 0;
        } else if (index < 0) {
            currentTestimonial = totalSlides - 1;
        } else {
            currentTestimonial = index;
        }

        $slides.removeClass('active');
        $indicators.removeClass('active');

        $slides.eq(currentTestimonial).addClass('active');
        $indicators.eq(currentTestimonial).addClass('active');
    }

    // Next testimonial
    function nextTestimonial() {
        showTestimonial(currentTestimonial + 1);
    }

    // Previous testimonial
    function prevTestimonial() {
        showTestimonial(currentTestimonial - 1);
    }

    // Auto play
    function startAutoPlay() {
        autoPlayInterval = setInterval(nextTestimonial, 6000);
    }

    function stopAutoPlay() {
        clearInterval(autoPlayInterval);
    }

    // Event listeners
    $('#testimonial-next').on('click', function() {
        nextTestimonial();
        stopAutoPlay();
        startAutoPlay();
    });

    $('#testimonial-prev').on('click', function() {
        prevTestimonial();
        stopAutoPlay();
        startAutoPlay();
    });

    $indicators.on('click', function() {
        const index = $(this).data('testimonial');
        showTestimonial(index);
        stopAutoPlay();
        startAutoPlay();
    });

    // Pause on hover
    $('.testimonials-carousel').on('mouseenter', stopAutoPlay);
    $('.testimonials-carousel').on('mouseleave', startAutoPlay);

    // Start auto play
    startAutoPlay();
}

// ==========================================
// PRODUCT DISPLAY
// ==========================================

/**
 * Generate product card HTML
 */
function generateProductCard(product, isFeatured = false) {
    const featuredClass = isFeatured ? 'featured' : '';
    const featuredBadge = isFeatured ? '<div class="product-badge">FEATURED</div>' : '';

    return `
        <div class="product-card ${featuredClass}">
            ${featuredBadge}
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-overlay">
                    <button class="btn-quick-view" onclick="viewProduct(${product.id})">
                        <i class="fas fa-eye"></i> Quick View
                    </button>
                </div>
            </div>
            <div class="product-info">
                <p class="product-category">${formatCategoryName(product.category)}</p>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    ${generateStarRating(product.rating)}
                    <span>(${product.reviews})</span>
                </div>
                <p class="product-price">${formatPrice(product.price)}</p>
                <button class="btn btn-add-cart" onclick="addToCart(${product.id})">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
            </div>
        </div>
    `;
}

/**
 * Load featured products on homepage
 */
function loadFeaturedProducts() {
    const featured = getFeaturedProducts().slice(0, 8);
    const $container = $('#featured-products');

    if ($container.length && featured.length > 0) {
        const html = featured.map(product => generateProductCard(product, false)).join('');
        $container.html(html);
    }
}

/**
 * Load weekly featured products
 */
function loadWeeklyFeaturedProducts() {
    const weeklyFeatured = getWeeklyFeaturedProducts();
    const $container = $('#weekly-featured-products');

    if ($container.length && weeklyFeatured.length > 0) {
        const html = weeklyFeatured.map(product => generateProductCard(product, true)).join('');
        $container.html(html);
    }
}

/**
 * View product details (redirect to product page)
 */
function viewProduct(productId) {
    window.location.href = `product-detail.html?id=${productId}`;
}

/**
 * Format category name for display
 */
function formatCategoryName(category) {
    const names = {
        'perfumes': 'Perfumes',
        'cosmetics': 'Cosmetics',
        'undies': 'Undies',
        'vests': 'Vests',
        'round-necks': 'Round Necks',
        'lingeries': 'Lingeries',
        'tights': 'Tights',
        'leggings': 'Leggings'
    };
    return names[category] || category;
}

// ==========================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ==========================================

// Animate elements on scroll into view
if ('IntersectionObserver' in window) {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements
    $(window).on('load', function() {
        $('.section-header, .product-card, .category-card, .feature-box').each(function() {
            observer.observe(this);
        });
    });
}

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

/**
 * Debounce function for performance optimization
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Throttle function for scroll events
 */
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ==========================================
// PREVENT BODY SCROLL WHEN MENU OPEN
// ==========================================

$(document).ready(function() {
    const style = document.createElement('style');
    style.textContent = `
        body.menu-open {
            overflow: hidden;
        }

        .animate-in {
            animation: fadeInUp 0.6s ease-out forwards;
        }

        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
});

// ==========================================
// LAZY LOADING IMAGES (OPTIONAL)
// ==========================================

if ('loading' in HTMLImageElement.prototype) {
    // Browser supports lazy loading
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src || img.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lozad.js/1.16.0/lozad.min.js';
    document.body.appendChild(script);

    script.onload = function() {
        const observer = lozad();
        observer.observe();
    };
}
