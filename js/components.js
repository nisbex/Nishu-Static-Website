/* =========================================================
   Nishu Gurung — Shared Web Components & Site Configuration
   Contains: SITE_CONFIG, <site-navbar>, <site-footer>
   ========================================================= */

/**
 * Add your verified GitHub and LinkedIn profile URLs below.
 * Leave as empty strings ('') to keep those links hidden everywhere.
 */
const SITE_CONFIG = {
    name: 'Nishu Gurung',
    shortName: 'Nishu',
    email: 'grgnishu11@gmail.com',
    phoneDisplay: '+977-9703605057',
    phoneHref: '+9779703605057',
    location: 'Pokhara, Nepal',
    locationFull: 'Pokhara-16, Deep, Nepal',
    website: 'https://nishugurung.com.np/',
    github: '',   // e.g. 'https://github.com/your-username'
    linkedin: ''  // e.g. 'https://www.linkedin.com/in/your-profile'
};

const ICONS = {
    menu: `<svg viewBox="0 0 24 24" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>`,
    close: `<svg viewBox="0 0 24 24" aria-hidden="true"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>`,
    fileText: `<svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
    mail: `<svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22 7 12 13 2 7"/></svg>`,
    phone: `<svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    mapPin: `<svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    github: `<svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>`,
    linkedin: `<svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`
};

function isValidUrl(url) {
    return typeof url === 'string' && /^https?:\/\//i.test(url.trim());
}

function getSocialButtonsHtml(className) {
    const links = [];
    if (isValidUrl(SITE_CONFIG.github)) {
        links.push(
            `<a href="${SITE_CONFIG.github}" class="${className}" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">${ICONS.github}${className.includes('link') ? '<span>GitHub</span>' : ''}</a>`
        );
    }
    if (isValidUrl(SITE_CONFIG.linkedin)) {
        links.push(
            `<a href="${SITE_CONFIG.linkedin}" class="${className}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">${ICONS.linkedin}${className.includes('link') ? '<span>LinkedIn</span>' : ''}</a>`
        );
    }
    return links.join('');
}

function getCurrentPageFile() {
    const raw = window.location.pathname.split('/').pop() || 'index.html';
    if (!raw || raw === '/') return 'index.html';
    return raw.includes('.') ? raw : `${raw}.html`;
}

class SiteNavbar extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <a href="#main-content" class="skip-link">Skip to main content</a>
            <header class="navbar">
                <div class="container nav-container">
                    <a href="index.html" class="logo" aria-label="${SITE_CONFIG.name} — Home">
                        <span class="logo-mark" aria-hidden="true">NG</span>
                        <span>${SITE_CONFIG.shortName}</span>
                    </a>

                    <button
                        type="button"
                        class="menu-toggle"
                        aria-label="Open navigation menu"
                        aria-expanded="false"
                        aria-controls="primary-navigation"
                    >
                        ${ICONS.menu}
                    </button>

                    <nav aria-label="Main navigation">
                        <ul class="nav-links" id="primary-navigation">
                            <li><a href="index.html">Home</a></li>
                            <li><a href="about.html">About</a></li>
                            <li><a href="skills.html">Skills</a></li>
                            <li><a href="projects.html">Projects</a></li>
                            <li><a href="contact.html">Contact</a></li>
                            <li class="nav-resume-item">
                                <a href="resume.html" class="nav-resume-btn">
                                    ${ICONS.fileText}
                                    <span>Resume</span>
                                </a>
                            </li>
                        </ul>
                    </nav>
                </div>
            </header>
        `;

        const toggle = this.querySelector('.menu-toggle');
        const menu = this.querySelector('.nav-links');

        const setMenuOpen = (open) => {
            menu.classList.toggle('active', open);
            toggle.setAttribute('aria-expanded', String(open));
            toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
            toggle.innerHTML = open ? ICONS.close : ICONS.menu;
        };

        toggle.addEventListener('click', () => {
            setMenuOpen(!menu.classList.contains('active'));
        });

        this.querySelectorAll('.nav-links a').forEach((link) => {
            link.addEventListener('click', () => setMenuOpen(false));
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && menu.classList.contains('active')) {
                setMenuOpen(false);
                toggle.focus();
            }
        });

        document.addEventListener('click', (event) => {
            if (!this.contains(event.target) && menu.classList.contains('active')) {
                setMenuOpen(false);
            }
        });

        // Highlight active page link
        const currentFile = getCurrentPageFile();
        this.querySelectorAll('.nav-links a').forEach((item) => {
            if (item.getAttribute('href') === currentFile) {
                item.classList.add('active-link');
                item.setAttribute('aria-current', 'page');
            }
        });
    }
}

class SiteFooter extends HTMLElement {
    connectedCallback() {
        const year = new Date().getFullYear();
        const socials = getSocialButtonsHtml('social-btn');

        this.innerHTML = `
            <footer class="footer" role="contentinfo">
                <div class="container">
                    <div class="footer-grid">
                        <div class="footer-brand">
                            <a href="index.html" class="logo">
                                <span class="logo-mark" aria-hidden="true">NG</span>
                                <span>${SITE_CONFIG.name}</span>
                            </a>
                            <p>
                                Third-year BSc (Hons) Computing student at Informatics College Pokhara,
                                focused on frontend development, UI/UX design and quality assurance.
                            </p>
                            ${socials ? `<div class="social-row">${socials}</div>` : ''}
                        </div>

                        <div class="footer-col">
                            <h4>Navigation</h4>
                            <ul class="footer-links">
                                <li><a href="index.html">Home</a></li>
                                <li><a href="about.html">About</a></li>
                                <li><a href="skills.html">Skills</a></li>
                                <li><a href="projects.html">Projects</a></li>
                                <li><a href="contact.html">Contact</a></li>
                                <li><a href="resume.html">Resume</a></li>
                            </ul>
                        </div>

                        <div class="footer-col">
                            <h4>Contact</h4>
                            <ul class="footer-links">
                                <li>
                                    <a href="mailto:${SITE_CONFIG.email}">
                                        ${ICONS.mail}
                                        <span>${SITE_CONFIG.email}</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="tel:${SITE_CONFIG.phoneHref}">
                                        ${ICONS.phone}
                                        <span>${SITE_CONFIG.phoneDisplay}</span>
                                    </a>
                                </li>
                                <li>
                                    <span class="footer-location">
                                        ${ICONS.mapPin}
                                        <span>${SITE_CONFIG.location}</span>
                                    </span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div class="footer-bottom">
                    <div class="container">
                        <p>&copy; ${year} ${SITE_CONFIG.name}. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        `;
    }
}

// Hydrate any optional social containers on individual pages (e.g., Hero, Contact)
function populatePageSocials() {
    const heroSocials = document.getElementById('hero-socials');
    if (heroSocials) {
        heroSocials.innerHTML = getSocialButtonsHtml('hero-social-link');
    }

    const contactSocials = document.getElementById('contact-socials');
    if (contactSocials) {
        contactSocials.innerHTML = getSocialButtonsHtml('hero-social-link');
    }
}

customElements.define('site-navbar', SiteNavbar);
customElements.define('site-footer', SiteFooter);

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', populatePageSocials);
} else {
    populatePageSocials();
}
