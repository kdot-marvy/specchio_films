let pageSwiper;

document.addEventListener('DOMContentLoaded', init);

async function init() {
    try {

        const response = await fetch('../config.json');
        const config = await response.json();

        renderNavigation(config, 'home');
        renderPage(config);

        initSwipers();

    } catch (error) {
        console.error('Failed to load config:', error);
    }
}

function renderPage(config) {

    const heroSlides = config.hero.slides
        .map(slide => `
            <div class="swiper-slide">
                <img src="../${slide.image}" alt="">
            </div>
        `)
        .join('');

    const films = config.projects.filter(
        project => project.section === 'films'
    );

    const developmentProjects = config.projects.filter(
        project => project.section === 'development'
    );

    document.getElementById('page-container').innerHTML = `

        <div class="swiper pageSwiper">

            <div class="swiper-wrapper">

                <!-- HERO -->
                <section class="swiper-slide">

                    <div class="swiper heroSwiper">

                        <div class="swiper-wrapper">
                            ${heroSlides}
                        </div>
                        <div class="swiper-pagination"
                    </div>

                </section>

                <!-- FILMS -->
                ${renderProjectSection(
                    'Films',
                    'films',
                    films
                )}

                <!-- DEVELOPMENT -->
                ${renderProjectSection(
                    'In Development',
                    'development',
                    developmentProjects
                )}

                                <!-- CONTACT -->
                ${renderContactSection(config)}


            </div>

        </div>

    `;
}

function initSwipers() {
    const navLinks = document.querySelectorAll('.nav-menu a[data-slide]');
    const sectionIds = ['hero', 'films', 'development', 'contact'];

    // Helper to move the .active class to the right menu item
    function setActiveNav(index) {
        navLinks.forEach(link => {
            link.classList.toggle('active', Number(link.dataset.slide) === index);
        });
    }

    // 1. Hero Carousel
    new Swiper('.heroSwiper', {
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false
        },
        pagination: {
            el: '.heroSwiper .swiper-pagination',
            clickable: true
        }
    });

    // 2. Responsive Page Swiper (Desktop Only)
    const mobileBreakpoint = window.matchMedia('(max-width: 768px)');

    function handlePageSwiper(e) {
        if (e.matches) {
            if (pageSwiper) {
                pageSwiper.destroy(true, true);
                pageSwiper = null;
            }
        } else {
            if (!pageSwiper) {
                pageSwiper = new Swiper('.pageSwiper', {
                    direction: 'vertical',
                    mousewheel: true,
                    speed: 1000,
                    on: {
                        // Automatically updates active link on mousewheel scroll
                        slideChange(swiper) {
                            setActiveNav(swiper.activeIndex);
                        }
                    }
                });
            }
        }
    }

    handlePageSwiper(mobileBreakpoint);
    mobileBreakpoint.addEventListener('change', handlePageSwiper);

    // 3. Navigation Clicks
    navLinks.forEach(link => {
        link.addEventListener('click', event => {
            event.preventDefault();
            const slideIndex = Number(link.dataset.slide);
            setActiveNav(slideIndex);

            if (pageSwiper) {
                pageSwiper.slideTo(slideIndex);
            } else {
                const targetSection = document.getElementById(sectionIds[slideIndex]);
                if (targetSection) {
                    targetSection.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    // 4. Mobile Scroll Tracking (updates active link as user scrolls down)
    window.addEventListener('scroll', () => {
        if (pageSwiper) return; // Desktop uses Swiper's slideChange instead

        const scrollPosition = window.scrollY + 180; // Offset for fixed header
        sectionIds.forEach((id, index) => {
            const section = document.getElementById(id);
            if (section) {
                const top = section.offsetTop;
                const height = section.offsetHeight;
                if (scrollPosition >= top && scrollPosition < top + height) {
                    setActiveNav(index);
                }
            }
        });
    }, { passive: true });

    // 5. Initial URL Hash (e.g., arriving at ./#films)
    const anchor = window.location.hash.replace('#', '');
    if (anchor) {
        const targetIndex = sectionIds.indexOf(anchor);
        if (targetIndex !== -1) {
            setActiveNav(targetIndex);
            if (pageSwiper) {
                pageSwiper.slideTo(targetIndex, 0);
            } else {
                const targetSection = document.getElementById(anchor);
                if (targetSection) {
                    targetSection.scrollIntoView();
                }
            }
        }
    }
}


function renderProjectSection(
    title,
    id,
    projects
) {

    const content = projects
        .map(project => `
            <a
                class="development-item"
                href="./project.html?id=${project.slug}"
            >

                <div class="project-image">

                    <img
                        src="../${project.image}"
                        alt="${project.title}"
                    >

                </div>

                <div class="project-info">

                    <h3>${project.title}</h3>

                    ${project.type
                        ? `<p>${project.type}</p>`
                        : ''
                    }

                </div>

            </a>
        `)
        .join('');

    return `
        <div
            class="swiper-slide"
            id="${id}"
        >

            <div class="section">

                <div class="section-header">
                    <h2>${title}</h2>
                </div>

                <div class="development-grid">
                    ${content}
                </div>

            </div>

        </div>
    `;
}

function renderContactSection(config) {
    const year = new Date().getFullYear();
    // Legge i dati da config.json se presenti, altrimenti usa i valori di default
    const contact = config.contact || {};
    const bio = contact.description || 
        'Specchio Films is an independent production company dedicated to author-driven cinema, international co-productions, and bold visual storytelling.';
    const email = contact.email || 'info@specchiofilms.com';
    const location = contact.location || 'London';

    return `
        <div class="swiper-slide" id="contact">
            <div class="section contact-section">
                <div class="section-header">
                    <h2>About Us</h2>
                </div>

                <div class="contact-grid">
                    <div class="contact-bio">
                        <p>${bio}</p>
                    </div>

                    <div class="contact-details">
                        <div class="contact-block">
                            <span class="contact-label">General Inquiries</span>
                            <a href="mailto:${email}" class="contact-link">${email}</a>
                        </div>

                        <div class="contact-block">
                            <span class="contact-label">Base</span>
                            <p>${location}</p>
                        </div>

                        <div class="contact-block">
                            <span class="contact-label">Social</span>
                            <div class="contact-socials">
                                <a href="${contact.instagram || '#'}" target="_blank" rel="noopener">Instagram</a>
                            </div>
                        </div>
                    </div>
                </div>

                <footer class="contact-bottom">
                    <span>&copy; ${year} Specchio Films</span>
                    <span>All rights reserved</span>
                </footer>
            </div>
        </div>
    `;
}