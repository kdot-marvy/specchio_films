document.addEventListener('DOMContentLoaded', initHome);

async function initHome() {
  try {
    const response = await fetch('./config.json');
    const config = await response.json();

    renderHero(config.hero);
    renderSections(config.sections);

    initSwipers();
  } catch (error) {
    console.error('Error loading config:', error);
  }
}

function renderHero(hero) {
  const heroContainer = document.getElementById('hero-container');

  heroContainer.innerHTML = `
    <div class="swiper heroSwiper">
      <div class="swiper-wrapper">

        ${hero.slides
          .map(
            slide => `
              <div class="swiper-slide hero-slide">
                <img
                  src="${slide.image}"
                  alt="${slide.title}"
                  class="hero-image"
                >

                <div class="hero-overlay">
                  <h1>${slide.title}</h1>
                  <p>${slide.subtitle}</p>
                </div>
              </div>
            `
          )
          .join('')}

      </div>

      <div class="swiper-pagination"></div>

      <div class="swiper-button-prev"></div>
      <div class="swiper-button-next"></div>
    </div>
  `;
}

function renderSections(sections) {
  const sectionsContainer = document.getElementById('sections-container');

  sectionsContainer.innerHTML = `
    <div class="swiper pageSwiper">
      <div class="swiper-wrapper">

        <section class="swiper-slide section development-section">
          <div class="content">
            <h2>${sections.development.title}</h2>
            <p>${sections.development.description}</p>
          </div>
        </section>

        <section class="swiper-slide section services-section">
          <div class="content">
            <h2>${sections.services.title}</h2>
            <p>${sections.services.description}</p>
          </div>
        </section>

        <section class="swiper-slide section about-section">
          <div class="content">
            <h2>${sections.about.title}</h2>
            <p>${sections.about.description}</p>
          </div>
        </section>

        <section class="swiper-slide section contact-section">
          <div class="content">
            <h2>${sections.contact.title}</h2>
            <p>${sections.contact.description}</p>
          </div>
        </section>

      </div>
    </div>
  `;
}

function initSwipers() {

  new Swiper('.heroSwiper', {
    loop: true,

    autoplay: {
      delay: 5000,
      disableOnInteraction: false
    },

    pagination: {
      el: '.heroSwiper .swiper-pagination',
      clickable: true
    },

    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev'
    }
  });

  new Swiper('.pageSwiper', {
    direction: 'vertical',

    mousewheel: true,

    speed: 800
  });
}