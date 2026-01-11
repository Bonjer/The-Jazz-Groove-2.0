/**
 * SPA Router for The Jazz Groove
 * Enables persistent audio playback across page navigations
 */

const CONTENT_PAGES = ['about.html', 'blog.html', 'contact.html', 'devices.html', 'donate.html', 'help.html', 'jazz-tonight.html', 'legends.html'];
const HOME_PAGE = 'index.html';

let initialized = false;

/**
 * Initialize the router
 */
export function init() {
  if (initialized) return;
  initialized = true;

  // Intercept all link clicks
  document.addEventListener('click', handleLinkClick);

  // Handle browser back/forward
  window.addEventListener('popstate', handlePopState);

  // Mark current page in navigation
  updateActiveNavLink();

  console.log('Router initialized');
}

/**
 * Handle link clicks for SPA navigation
 */
function handleLinkClick(e) {
  // Find the closest anchor element
  const link = e.target.closest('a');
  if (!link) return;

  const href = link.getAttribute('href');
  if (!href) return;

  // Only intercept internal navigation links
  if (href.startsWith('http') || href.startsWith('//') || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) {
    return;
  }

  // Check if this is a content page we should handle
  const pageName = href.split('/').pop().split('?')[0];

  if (CONTENT_PAGES.includes(pageName) || pageName === HOME_PAGE || pageName === '' || pageName === '/') {
    e.preventDefault();
    navigate(href);
  }
}

/**
 * Navigate to a new page without full reload
 */
export async function navigate(url, pushState = true) {
  const pageName = url.split('/').pop().split('?')[0] || HOME_PAGE;

  // If navigating to home, just go there (it has the full player)
  if (pageName === HOME_PAGE || pageName === '' || pageName === '/') {
    if (pushState) {
      window.history.pushState({ page: HOME_PAGE }, '', HOME_PAGE);
    }
    // For home page, we need to load the full page (it has the main player)
    window.location.href = HOME_PAGE;
    return;
  }

  try {
    // Show loading state
    document.body.classList.add('page-loading');

    // Fetch the new page
    const response = await fetch(url);
    if (!response.ok) throw new Error('Page not found');

    const html = await response.text();

    // Parse the HTML
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');

    // Extract the page content (everything between nav-header and footer or mini-player)
    const newContent = extractPageContent(doc);
    const pageTitle = doc.querySelector('title')?.textContent || 'The Jazz Groove';

    // Update the current page
    replaceContent(newContent);
    document.title = pageTitle;

    // Update URL
    if (pushState) {
      window.history.pushState({ page: pageName }, '', url);
    }

    // Update active nav link
    updateActiveNavLink();

    // Scroll to top
    window.scrollTo(0, 0);

    // Re-run any page-specific scripts
    initPageScripts(pageName);

  } catch (error) {
    console.error('Navigation error:', error);
    // Fallback to full page load
    window.location.href = url;
  } finally {
    document.body.classList.remove('page-loading');
  }
}

/**
 * Extract the main content from a page document
 */
function extractPageContent(doc) {
  // Try to find the main content area
  const pageContent = doc.querySelector('.page-content');
  const heroSection = doc.querySelector('.hero-carousel, .hero-section');
  const legendsSection = doc.querySelector('.legends-section');

  // Build content HTML
  let html = '';

  if (heroSection) {
    html += heroSection.outerHTML;
  }

  if (pageContent) {
    html += pageContent.outerHTML;
  }

  if (legendsSection && !html.includes('legends-section')) {
    html += legendsSection.outerHTML;
  }

  // If no specific content found, try to extract everything between header and footer
  if (!html) {
    const body = doc.body;
    const header = body.querySelector('.nav-header');
    const footer = body.querySelector('.site-footer');
    const miniPlayer = body.querySelector('.mini-player');

    // Get all elements after header and before footer
    const elements = Array.from(body.querySelectorAll('.app > *'));
    for (const el of elements) {
      if (el === header || el.classList.contains('nav-header')) continue;
      if (el === footer || el.classList.contains('site-footer')) break;
      if (el === miniPlayer || el.classList.contains('mini-player')) continue;
      html += el.outerHTML;
    }
  }

  return html;
}

/**
 * Replace the main content area
 */
function replaceContent(html) {
  // Find or create the dynamic content container
  let contentContainer = document.getElementById('dynamicContent');

  if (!contentContainer) {
    // First time - we need to set up the dynamic content area
    // Hide the original home content and create a container
    const app = document.querySelector('.app');
    const header = app.querySelector('.nav-header');
    const footer = app.querySelector('.site-footer');
    const player = document.getElementById('playerBar');
    const liveAssistance = app.querySelector('.live-assistance');

    // Create container
    contentContainer = document.createElement('div');
    contentContainer.id = 'dynamicContent';
    contentContainer.className = 'dynamic-content';

    // Find where to insert (after header)
    if (header && header.nextElementSibling) {
      header.parentNode.insertBefore(contentContainer, header.nextElementSibling);
    } else {
      app.insertBefore(contentContainer, footer);
    }

    // Move original content into a "home-content" wrapper
    const homeElements = [];
    let current = header?.nextElementSibling;
    while (current && current !== contentContainer && current !== footer && current !== liveAssistance && current !== player) {
      homeElements.push(current);
      current = current.nextElementSibling;
    }

    const homeWrapper = document.createElement('div');
    homeWrapper.id = 'homeContent';
    homeWrapper.className = 'home-content';
    homeElements.forEach(el => homeWrapper.appendChild(el));
    contentContainer.appendChild(homeWrapper);
  }

  // Hide home content, show dynamic content
  const homeContent = document.getElementById('homeContent');
  if (homeContent) {
    homeContent.style.display = 'none';
  }

  // Update or create page content wrapper
  let pageWrapper = document.getElementById('pageContent');
  if (!pageWrapper) {
    pageWrapper = document.createElement('div');
    pageWrapper.id = 'pageContent';
    pageWrapper.className = 'page-wrapper';
    contentContainer.appendChild(pageWrapper);
  }

  pageWrapper.innerHTML = html;
  pageWrapper.style.display = 'block';

  // Add content-page class to body for styling
  document.body.classList.add('content-page');
}

/**
 * Handle browser back/forward buttons
 */
function handlePopState(e) {
  const page = e.state?.page || HOME_PAGE;

  if (page === HOME_PAGE) {
    // Show home content
    showHomeContent();
  } else {
    navigate(page, false);
  }
}

/**
 * Show the original home content
 */
export function showHomeContent() {
  const homeContent = document.getElementById('homeContent');
  const pageContent = document.getElementById('pageContent');

  if (homeContent) {
    homeContent.style.display = 'block';
  }
  if (pageContent) {
    pageContent.style.display = 'none';
  }

  document.body.classList.remove('content-page');
  document.title = 'The Jazz Groove';
  updateActiveNavLink();
}

/**
 * Update active state on navigation links
 */
function updateActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || HOME_PAGE;

  // Remove all active states
  document.querySelectorAll('.nav-link.active, .dropdown-item.active').forEach(el => {
    el.classList.remove('active');
  });

  // Add active to current page link
  document.querySelectorAll(`a[href="${currentPage}"], a[href="./${currentPage}"]`).forEach(el => {
    el.classList.add('active');
  });
}

/**
 * Initialize page-specific scripts after content load
 */
function initPageScripts(pageName) {
  // Re-initialize scroll reveal
  const scrollRevealElements = document.querySelectorAll('.scroll-reveal:not(.revealed)');

  const revealOnScroll = () => {
    scrollRevealElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        el.classList.add('revealed');
      }
    });
  };

  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll();

  // Page-specific initializations
  if (pageName === 'legends.html') {
    initLegendsPage();
  } else if (pageName === 'jazz-tonight.html') {
    initJazzTonightPage();
  }
}

/**
 * Initialize legends page functionality
 */
function initLegendsPage() {
  const filters = document.querySelectorAll('.legend-filter');
  const artistCards = document.querySelectorAll('.artist-card');

  filters.forEach(filter => {
    filter.addEventListener('click', () => {
      filters.forEach(f => f.classList.remove('active'));
      filter.classList.add('active');

      const era = filter.dataset.era;

      artistCards.forEach(card => {
        if (era === 'all' || card.dataset.era.includes(era)) {
          card.style.display = 'block';
          card.style.animation = 'staggerFadeIn 0.5s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/**
 * Initialize Jazz Tonight page functionality
 */
function initJazzTonightPage() {
  const scheduleDays = document.querySelectorAll('.schedule-day');
  const today = new Date().getDay();

  scheduleDays.forEach(day => {
    if (parseInt(day.dataset.day) === today) {
      day.classList.add('today');

      const hour = new Date().getHours();
      const shows = day.querySelectorAll('.schedule-show');
      shows.forEach(show => {
        const startHour = parseInt(show.dataset.startHour);
        const endHour = parseInt(show.dataset.endHour);
        if (hour >= startHour && hour < endHour) {
          show.classList.add('live');
        }
      });
    }
  });
}
