document.addEventListener('DOMContentLoaded', () => {

/*Scroll Animation*/
    if (window.innerWidth >= 767 && window.jQuery) {
        const $ = jQuery;
        const $window = $(window);
        const $animationElements = $('.animation-element');
        const $animationStory = $('.show-on-scroll');

        function checkInView() {
            const windowHeight = $window.height();
            const windowTop = $window.scrollTop();
            const windowBottom = windowTop + windowHeight;

            $animationElements.each(function () {
                const $el = $(this);
                const elTop = $el.offset().top;
                const elBottom = elTop + $el.outerHeight();

                if (elBottom >= windowTop && elTop <= windowBottom) {
                    $el.addClass('in-view');
                }
            });
        }

        function storyInView() {
            const windowTop = $window.scrollTop();
            const triggerPoint = windowTop + ($window.height() / 4);

            $animationStory.each(function () {
                const $el = $(this);
                if ($el.offset().top <= triggerPoint) {
                    $el.addClass('is-visible');
                }
            });
        }

        $window.on('scroll resize', () => {
            checkInView();
            storyInView();
        });

        $window.trigger('scroll');
    }

/*For Header*/
    const overlay = document.querySelector('.js-overlay');
    const mobileDrawer = document.querySelector('.c-header__mobile-drawer');
    const searchBar = document.querySelector('.js-search-bar');
    const hamburger = document.querySelector('.js-nav-toggle');

    /* SEARCH TOGGLE */
    document.querySelectorAll('.js-search-toggle').forEach(btn => {
        btn.onclick = () => {
            searchBar?.classList.toggle('is-active');
            overlay?.classList.toggle('is-active');
        };
    });

    document.querySelectorAll('.js-nav-toggle').forEach(btn => {
        btn.onclick = () => {
            mobileDrawer?.classList.toggle('is-open');
            hamburger?.classList.toggle('is-active');
            overlay?.classList.toggle('is-active');
        };
    });

    overlay?.addEventListener('click', () => {
        overlay.classList.remove('is-active');
        searchBar?.classList.remove('is-active');
        mobileDrawer?.classList.remove('is-open');
        hamburger?.classList.remove('is-active');
    });

    document.querySelectorAll('.has-submenu').forEach(item => {
        item.addEventListener('click', (e) => {
            if (e.target.closest('.js-submenu-toggle') || e.target.tagName === 'IMG') {
                item.classList.toggle('is-expanded');
            }
        });
    });

/*Product Slider*/
    const sliders = {};

    const sliderOptions = {
        type: 'slide',
        perPage: 4.1,
        perMove: 1,
        padding: { right: '2.4rem' },
        gap: '2rem',
        pagination: false,
        arrows: true,
        speed: 800,        
        easing: 'ease',   
        focus: 0,
        trimSpace: true,
        rewind: false,
        cover: true,
        breakpoints: {
            1024: { perPage: 3.2, gap: '2rem', padding: { right: '1rem' } },
            767: { perPage: 2.1, gap: '1.5rem', padding: { right: '1.2rem' } },
            480: {
                perPage: 1.2,
                gap: '2rem',
                perMove: 1,
                padding: { right: '3.6rem' }
            }
        }
    };

document.querySelectorAll('.splide').forEach(sliderEl => {
    if (!sliderEl.id) return;

    const splide = new Splide(`#${sliderEl.id}`, sliderOptions);

    const parent = sliderEl.closest('.c_carousel__slider');
    const progressBar = parent?.querySelector('.c-product-carousel__progress-bar');
    const arrowsContainer = parent?.querySelector('.c-product-carousel__arrows');

    // Move arrows into the custom container
    const handleArrows = () => {
        const arrows = sliderEl.querySelector('.splide__arrows');
        if (arrows && arrowsContainer) {
            // Only move them if they aren't already there
            if (!arrowsContainer.contains(arrows)) {
                arrowsContainer.innerHTML = ""; 
                arrowsContainer.appendChild(arrows);
            }
        }
    };

    function updateProgress() {
        if (!progressBar) return;
        const perPage = splide.options.perPage;
        const totalSlides = splide.length;
        const endIndex = totalSlides - perPage;
        const current = Math.min(splide.index, endIndex);
        const rate = endIndex > 0 ? current / endIndex : 1;
        progressBar.style.width = `${rate * 100}%`;
    }

    
    splide.on('mounted move updated refresh resize', () => {
        handleArrows();
        updateProgress();
    });

    splide.mount();
    sliders[sliderEl.id] = splide;
});


/*Tab functionality*/
    const tabButtons = document.querySelectorAll('.js-tab');
    const tabPanels = document.querySelectorAll('.js-tab-panel');
    const mobileSelect = document.querySelector('.js-mobile-select');

    function switchTab(targetId) {
        tabButtons.forEach(btn => {
            btn.classList.toggle('is-active', btn.dataset.tab === targetId);
        });

        tabPanels.forEach(panel => {
            const isActive = panel.id === targetId;
            panel.classList.toggle('is-active', isActive);

            if (isActive) {
                setTimeout(() => {
                    const sliderEl = panel.querySelector('.splide');
                    if (sliderEl && sliders[sliderEl.id]) {
                        sliders[sliderEl.id].refresh(); 
                        sliders[sliderEl.id].go(0);    
                    }
                }, 80);
            }
        });
        if (mobileSelect) {
            mobileSelect.value = targetId;
        }
    }

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            switchTab(button.dataset.tab);
        });
    });

    mobileSelect?.addEventListener('change', (e) => {
        switchTab(e.target.value);
    });

/*Image Carousel Slider*/
    var splide = new Splide('.js-image-carousel', {
        type         : 'loop',      
        drag         : true,        
        snap         : true,        
        autoplay     : true,        
        interval     : 3000,        
        speed        : 800,         
        perMove      : 1,           
        perPage      : 6.63,         
        gap          : '20px',
        pagination   : false,
        arrows       : false,
        pauseOnHover : true,        
        pauseOnFocus : true,
        clones       : 10, 
        focus: 0,
        trimSpace: true,
        rewind: false,
        speed: 800,        
        easing: 'ease',             
        dragMinThreshold: {        
            mouse: 0,
            touch: 0,
        },
        breakpoints: {
            1200: { perPage: 5.5 },
            992: { perPage: 4.5 },
            768: { perPage: 4.1, gap: '20px' },
            480: { perPage: 1.72, gap: '20px', } 
        }
    });

    var bar = document.querySelector('.js-slider-progress-bar');
    splide.on('mounted move', function () {

        var end  = splide.length; 
        var rate = Math.min((splide.index + 1) / end, 1);
        
        if (bar) {

            if(splide.index === 0) {
                bar.style.transition = 'none'; 
                bar.style.width = '0%';
                setTimeout(() => { bar.style.transition = 'width 400ms ease'; }, 50);
            } else {
                bar.style.width = String(100 * rate) + '%';
            }
        }
    });

    splide.mount();
   
});

/*Card Slider*/
   const infoSliders = {};

    document.querySelectorAll('.js-info-carousel').forEach(sliderEl => {
        if (!sliderEl) return;

        const splide = new Splide(sliderEl, {
            type: 'slide',
            perPage: 3.6,
            padding: { right: '6.5rem' },
            gap: '2rem',
            perMove: 1,
            arrows: true,
            pagination: false,
            speed: 800,
            easing: 'ease',
            focus: 'left', // ✅ important fix
            trimSpace: true,
            rewind: false,
            autoWidth: false, // ✅ ensure fixed calculation
            dragMinThreshold: {
                mouse: 0,
                touch: 0,
            },
            breakpoints: {
                1920: { perPage: 3.6, padding: { right: '6.5rem' } },
                1440: { perPage: 3.6, padding: { right: '6.5rem' } },
                1280: { perPage: 3.7, padding: { right: '10rem' } },
                1024: { perPage: 3.2, padding: { right: '4rem' } },
                992: { perPage: 3, padding: { right: '4rem' } },
                768: { perPage: 2.5, padding: { right: '2rem' } },
                640: { perPage: 2.1, gap: '2rem', padding: { right: '4rem' } },
                500: { perPage: 1.2, gap: '2rem', padding: { right: '10rem' } },
                380: { perPage: 1.2, gap: '2rem', padding: { right: '0rem' } }
            }
        });

        const parent = sliderEl.closest('.c_carousel__slider') || sliderEl.parentElement;
        const progressBar = parent.querySelector('.c-product-carousel__progress-bar');
        const arrowsContainer = parent.querySelector('.c-product-carousel__arrows');

        const moveArrows = () => {
            const arrows = sliderEl.querySelector('.splide__arrows');
            if (arrows && arrowsContainer && !arrowsContainer.contains(arrows)) {
                arrowsContainer.innerHTML = "";
                arrowsContainer.appendChild(arrows);
            }
        };

        const updateProgress = () => {
            if (!progressBar) return;

            const end = splide.Components.Controller.edgeIndex || 1;
            const rate = Math.min(splide.index / end, 1);

            progressBar.style.width = `${rate * 100}%`;
        };

        splide.on('mounted move updated refresh resized', () => {
            moveArrows();
            updateProgress();
        });

        // ✅ resize fix
        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                splide.refresh();
            }, 150);
        });

        splide.mount();

        if (sliderEl.id) {
            infoSliders[sliderEl.id] = splide;
        }
    });

document.addEventListener('DOMContentLoaded', () => {
    const accordionToggle = document.querySelector('.js-accordion-toggle');
    const accordionParent = document.querySelector('.js-accordion');

    if (accordionToggle) {
        accordionToggle.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            
            this.setAttribute('aria-expanded', !isExpanded);
            accordionParent.classList.toggle('is-open');
            
            const btnText = this.querySelector('span');
            btnText.textContent = isExpanded ? 'Read More' : 'Read Less';
        });
    }
});


function initFeatureSlider() {

    const featureSliderEl = document.querySelector('#feature-slider');
    if (!featureSliderEl) return;

    const featureSplide = new Splide(featureSliderEl, {
        type: 'slide',
        perPage: 2.8,
        perMove: 1,
        gap: '2rem',
        arrows: false,
        pagination: false,
        focus: 0,
        trimSpace: true,
        rewind: false,  
        speed: 800,
        easing: 'ease',
        padding: { right: '3rem' }, 

        breakpoints: {
            768: {
                type: 'slide',
                perPage: 2.8,
                gap: '2rem',
                arrows: true,
                padding: { right: '1rem' }, 
                flickMaxPages: 1
            },
        }
    });

    const progressBar = featureSliderEl.querySelector('.c-product-carousel__progress-bar');
    const arrowsContainer = featureSliderEl.querySelector('.c-product-carousel__arrows');

    function moveArrows() {
        const arrows = featureSliderEl.querySelector('.splide__arrows');

        if (arrows && arrowsContainer && !arrowsContainer.contains(arrows)) {
            arrowsContainer.innerHTML = '';
            arrowsContainer.appendChild(arrows);
        }
    }

    function updateProgress() {
        if (!progressBar) return;

        const perPage = featureSplide.options.perPage;
        const totalSlides = featureSplide.length;

        // last valid index
        const maxIndex = Math.max(0, totalSlides - perPage);

        // prevent overflow / extra slide movement
        const currentIndex = Math.min(featureSplide.index, maxIndex);

        const rate = maxIndex === 0 ? 1 : currentIndex / maxIndex;

        progressBar.style.width = `${rate * 100}%`;
    }

    featureSplide.on('mounted move updated resize', () => {
        moveArrows();
        updateProgress();
    });
    featureSplide.mount();

    featureSplide.on('move', (newIndex) => {
        const perPage = featureSplide.options.perPage;
        const maxIndex = featureSplide.length - perPage;

        if (newIndex > maxIndex) {
            featureSplide.go(maxIndex);
        }
    });

    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            featureSplide.refresh();
        }, 300);
    });
}

initFeatureSlider();
document.addEventListener('DOMContentLoaded', () => {
    const accordionToggles = document.querySelectorAll('.js-footer-toggle');

    accordionToggles.forEach(toggle => {
        toggle.addEventListener('click', function() {

            if (window.innerWidth <= 767) {
                const parentCol = this.closest('.js-footer-accordion');
                
                // Optional: Close other open accordions (comment out if you want multiple open)
                document.querySelectorAll('.js-footer-accordion').forEach(other => {
                    if (other !== parentCol) other.classList.remove('is-active');
                });

                parentCol.classList.toggle('is-active');
            }
        });
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 767) {
            document.querySelectorAll('.js-footer-accordion').forEach(col => {
                col.classList.remove('is-active');
            });
        }
    });
});

/*Sticky Header*/
document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.c-header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('is-sticky');
        } else {
            header.classList.remove('is-sticky');
        }
    };

    window.addEventListener('scroll', handleScroll);
    
    handleScroll();
});

/*Scroll to top button*/
document.addEventListener('DOMContentLoaded', () => {
    const scrollTopBtn = document.querySelector('.js-scroll-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            scrollTopBtn.classList.add('is-visible');
        } else {
            scrollTopBtn.classList.remove('is-visible');
        }
    });
    
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
});

function setupSplideFixes(splide, sliderEl) {

    const parent = sliderEl.closest('.c_carousel__slider');
    const arrowsContainer = parent?.querySelector('.c-product-carousel__arrows');
    const progressBar = parent?.querySelector('.c-product-carousel__progress-bar');
    const moveArrows = () => {
        const arrows = sliderEl.querySelector('.splide__arrows');
        if (!arrows || !arrowsContainer) return;

        if (arrowsContainer.contains(arrows)) return;

        arrowsContainer.innerHTML = '';
        arrowsContainer.appendChild(arrows);
    };

    const updateProgress = () => {
        if (!progressBar) return;

        const perPage = splide.options.perPage;
        const total = splide.length;

        const maxIndex = Math.max(0, total - perPage);
        const current = Math.min(splide.index, maxIndex);

        const rate = maxIndex === 0 ? 1 : current / maxIndex;

        progressBar.style.width = `${rate * 100}%`;
    };

    const safeMove = (fn) => {
        return (...args) => {
            if (splide.state.is('moving')) return; // 🔥 key fix
            fn(...args);
        };
    };

    splide.on('mounted', moveArrows);
    splide.on('updated', moveArrows);
    splide.on('refresh', moveArrows);
    splide.on('resized', moveArrows);

    splide.on('mounted move updated refresh', updateProgress);
    splide.on('mounted', () => {
        const arrows = sliderEl.querySelectorAll('.splide__arrow');

        arrows.forEach(arrow => {
            arrow.addEventListener('click', (e) => {
                if (splide.state.is('moving')) {
                    e.preventDefault();
                    e.stopPropagation();
                    return;
                }
            }, true);
        });
    });
}
