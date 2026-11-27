function renderNavigation(config, activePage) {
    const navContainer = document.getElementById('navigation');

    navContainer.innerHTML = `
        <nav>
            <a href="../" class="nav-logo">
                <img src="../${config.branding.logo}" alt="Specchio Films">
            </a>

            <button class="nav-toggle" aria-label="Toggle Menu" aria-expanded="false">
                <span></span>
                <span></span>
            </button>

            <ul class="nav-menu">
                <li>
                    <a href="../" data-slide="0" class="${activePage === 'home' ? 'active' : ''}">
                        Home
                    </a>
                </li>
                <li>
                    <a href="../#films" data-slide="1">
                        Films
                    </a>
                </li>
                <li>
                    <a href="../#development" data-slide="2">
                        In Development
                    </a>
                </li>
                <li>
                    <a href="../#about" data-slide="3">
                        About Us
                    </a>
                </li>
            </ul>
        </nav>
    `;

    // Logo Click Behavior
    const logoLink = navContainer.querySelector('.nav-logo');
    if (activePage === 'home') {
        logoLink.addEventListener('click', (e) => {
            e.preventDefault(); // Stops browser from navigating to /site/#
            if (typeof pageSwiper !== 'undefined' && pageSwiper) {
                pageSwiper.slideTo(0);
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    }

    // Mobile Menu Logic
    const toggleBtn = navContainer.querySelector('.nav-toggle');
    const navMenu = navContainer.querySelector('.nav-menu');
    const navLinks = navContainer.querySelectorAll('.nav-menu a');

    toggleBtn.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('is-open');
        toggleBtn.classList.toggle('is-open', isOpen);
        toggleBtn.setAttribute('aria-expanded', isOpen);
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('is-open');
            toggleBtn.classList.remove('is-open');
            toggleBtn.setAttribute('aria-expanded', 'false');
        });
    });
}

