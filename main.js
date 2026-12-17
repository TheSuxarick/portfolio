document.addEventListener('DOMContentLoaded', function () {
    // =========================================================
    // STATE & DOM REFERENCES
    // =========================================================
    const htmlEl = document.documentElement;
    const projectContainer = document.getElementById('projectCardsContainer');
    const searchInputEn = document.getElementById('projectSearch');
    const searchInputRu = document.getElementById('projectSearchRu');
    const clearButton = document.getElementById('clearSearch');
    const searchInfo = document.getElementById('searchInfo');
    const noResultsElement = document.getElementById('noResults');
    const archiveToggleWrap = document.getElementById('archiveToggleWrap');
    const archiveToggleBtn = document.getElementById('archiveToggleBtn');
    const filterPills = document.querySelectorAll('.filter-pill');
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const langToggle = document.getElementById('langToggle');
    const langText = langToggle ? langToggle.querySelector('.lang-text') : null;
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const toastEl = document.getElementById('toast');
    const feedbackToggle = document.getElementById('feedbackToggle');
    const feedbackBody = document.getElementById('feedbackBody');

    let currentLang = localStorage.getItem('preferredLanguage') || 'en';
    let currentTheme = localStorage.getItem('preferredTheme') || 'dark';
    let activeFilter = 'all';
    let showArchive = false;
    let projectCards = [];
    let toastTimer = null;

    // =========================================================
    // CUSTOM GOOGLE SHEETS ANALYTICS (PRESERVED)
    // =========================================================
    const ANALYTICS_URL = ['https', '://script.google.com/macros/s/AKfycbwYuMFiIcMYotbATQVOp1Gc1dUgtNnrw6rLlSsVF04NXw8mMXhibR3UYAotxOnX3YBilA/exec'].join('');
    let sessionStartTime = Date.now();
    let pageStartTime = Date.now();

    function getUserId() {
        let userId = localStorage.getItem('portfolioUserId');
        if (!userId) {
            userId = 'user_' + Date.now() + '_' + Math.random().toString(36).slice(2, 11);
            localStorage.setItem('portfolioUserId', userId);
        }
        return userId;
    }

    function getSessionId() {
        let sessionId = sessionStorage.getItem('portfolioSessionId');
        if (!sessionId) {
            sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).slice(2, 11);
            sessionStorage.setItem('portfolioSessionId', sessionId);
        }
        return sessionId;
    }

    function getAlmatyTime() {
        const now = new Date();
        const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
        const almatyTime = new Date(utc + (5 * 3600000));
        return almatyTime.toISOString().replace('T', ' ').slice(0, 19) + ' (UTC+5)';
    }

    function getEssentialDeviceInfo() {
        return {
            devicePlatform: navigator.platform || 'unknown',
            deviceType: /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ? 'Mobile' : 'Desktop',
            screenSize: screen.width + 'x' + screen.height,
            browserLanguage: navigator.language,
            referrer: document.referrer || 'direct'
        };
    }

    function trackEvent(eventType, eventData = {}) {
        const deviceInfo = getEssentialDeviceInfo();
        const data = {
            timestamp: getAlmatyTime(),
            userId: getUserId(),
            sessionId: getSessionId(),
            eventType: eventType,
            currentLanguage: currentLang,
            devicePlatform: deviceInfo.devicePlatform,
            deviceType: deviceInfo.deviceType,
            screenSize: deviceInfo.screenSize,
            browserLanguage: deviceInfo.browserLanguage,
            referrer: deviceInfo.referrer,
            timeOnPageSeconds: Math.round((Date.now() - pageStartTime) / 1000),
            totalSessionSeconds: Math.round((Date.now() - sessionStartTime) / 1000),
            ...eventData
        };

        fetch(ANALYTICS_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        }).catch(() => {});
    }

    window.trackEvent = trackEvent;

    // =========================================================
    // TOAST NOTIFICATION
    // =========================================================
    function showToast(message) {
        if (!toastEl) return;
        toastEl.textContent = message;
        toastEl.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toastEl.classList.remove('show');
        }, 2400);
    }

    // =========================================================
    // THEME TOGGLE (DARK DEFAULT / LIGHT PAPER & INK)
    // =========================================================
    function applyTheme(theme) {
        currentTheme = theme === 'light' ? 'light' : 'dark';
        htmlEl.setAttribute('data-theme', currentTheme);
        if (themeIcon) {
            themeIcon.className = currentTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        }
        localStorage.setItem('preferredTheme', currentTheme);
    }

    applyTheme(currentTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
            applyTheme(nextTheme);
            trackEvent('theme_switch', { theme: nextTheme });
        });
    }

    // =========================================================
    // LANGUAGE SWITCHER
    // =========================================================
    function getCurrentSearchInput() {
        return currentLang === 'en' ? searchInputEn : searchInputRu;
    }

    function syncFeedbackIframes() {
        if (!feedbackBody || feedbackBody.style.display === 'none') return;
        feedbackBody.querySelectorAll('iframe.survey-iframe').forEach((iframe) => {
            const isActiveLang = iframe.classList.contains('lang-' + currentLang);
            iframe.style.display = isActiveLang ? 'block' : 'none';
            if (isActiveLang && !iframe.getAttribute('src') && iframe.dataset.src) {
                iframe.setAttribute('src', iframe.dataset.src);
            }
        });
    }

    function applyLanguage(lang, rerenderProjects = true) {
        currentLang = lang === 'ru' ? 'ru' : 'en';
        htmlEl.setAttribute('lang', currentLang);
        if (langText) langText.textContent = currentLang.toUpperCase();

        document.querySelectorAll('.lang-en').forEach((el) => {
            if (!el.closest('.project-card')) {
                el.style.display = currentLang === 'en' ? '' : 'none';
            }
        });
        document.querySelectorAll('.lang-ru').forEach((el) => {
            if (!el.closest('.project-card')) {
                el.style.display = currentLang === 'ru' ? '' : 'none';
            }
        });

        if (rerenderProjects && typeof projectsData !== 'undefined' && projectContainer) {
            renderProjects(projectsData, currentLang, projectContainer);
            setupLightboxHandlers();
            setupProjectTracking();
        }

        const activeInput = getCurrentSearchInput();
        const otherInput = currentLang === 'en' ? searchInputRu : searchInputEn;
        if (otherInput && activeInput && otherInput.value && !activeInput.value) {
            activeInput.value = otherInput.value;
        }
        if (otherInput) otherInput.value = '';

        updateArchiveButtonLabel();
        applyProjectFilters();
        syncFeedbackIframes();
        localStorage.setItem('preferredLanguage', currentLang);
    }

    if (langToggle) {
        langToggle.addEventListener('click', () => {
            const prevLang = currentLang;
            const nextLang = currentLang === 'en' ? 'ru' : 'en';
            applyLanguage(nextLang, true);
            trackEvent('language_switch', { fromLanguage: prevLang, toLanguage: nextLang });
        });
    }

    // =========================================================
    // MOBILE NAVIGATION
    // =========================================================
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = navLinks.classList.toggle('active');
            hamburger.innerHTML = isOpen ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
        });

        document.addEventListener('click', (e) => {
            if (navLinks.classList.contains('active') && !navLinks.contains(e.target) && !hamburger.contains(e.target)) {
                navLinks.classList.remove('active');
                hamburger.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });

        navLinks.querySelectorAll('a[href^="#"]').forEach((link) => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });
    }

    // =========================================================
    // COPY EMAIL / PHONE BUTTONS
    // =========================================================
    document.querySelectorAll('.copy-email-btn').forEach((btn) => {
        btn.addEventListener('click', async () => {
            const value = btn.dataset.copy;
            if (!value) return;
            try {
                await navigator.clipboard.writeText(value);
                const msg = currentLang === 'en' ? `Copied: ${value}` : `Скопировано: ${value}`;
                showToast(msg);
                trackEvent('contact_copy', {
                    contactType: value.includes('@') ? 'email' : 'phone',
                    contactValue: value
                });
            } catch {
                showToast(value);
            }
        });
    });

    // =========================================================
    // PROJECTS: FILTERING, SEARCH, HIGHLIGHTING & ARCHIVE TOGGLE
    // =========================================================
    function escapeRegex(str) {
        return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    function removeHighlights() {
        document.querySelectorAll('.highlight').forEach((el) => {
            const parent = el.parentNode;
            if (!parent) return;
            parent.replaceChild(document.createTextNode(el.textContent), el);
            parent.normalize();
        });
    }

    function highlightText(element, term) {
        if (!element || !term || term.length < 2) return;
        const text = element.textContent;
        const regex = new RegExp(`(${escapeRegex(term)})`, 'gi');
        if (regex.test(text)) {
            element.innerHTML = text.replace(regex, '<span class="highlight">$1</span>');
        }
    }

    function updateArchiveButtonLabel() {
        if (!archiveToggleBtn) return;
        const archiveCount = typeof projectsData !== 'undefined'
            ? projectsData.filter((p) => !p.featured).length
            : 8;
        const enSpan = archiveToggleBtn.querySelector('.lang-en');
        const ruSpan = archiveToggleBtn.querySelector('.lang-ru');
        const icon = archiveToggleBtn.querySelector('i');

        if (showArchive) {
            if (enSpan) enSpan.textContent = 'Hide archive projects';
            if (ruSpan) ruSpan.textContent = 'Скрыть учебные и пет-проекты';
            if (icon) icon.className = 'fas fa-chevron-up';
        } else {
            if (enSpan) enSpan.textContent = `Show ${archiveCount} more university & exploratory projects`;
            if (ruSpan) ruSpan.textContent = `Показать ещё ${archiveCount} учебных и пет-проектов`;
            if (icon) icon.className = 'fas fa-chevron-down';
        }
    }

    function updateSearchInfo(searchTerm, visibleCount, totalCount, isFiltered) {
        if (!searchInfo) return;
        const infoEn = searchInfo.querySelector('.lang-en');
        const infoRu = searchInfo.querySelector('.lang-ru');
        if (!infoEn || !infoRu) return;

        if (!searchTerm && activeFilter === 'all' && !showArchive) {
            infoEn.textContent = `Showing ${visibleCount} featured projects (${totalCount} total)`;
            infoRu.textContent = `Показано ${visibleCount} ключевых проектов (всего ${totalCount})`;
        } else if (visibleCount === 0) {
            infoEn.textContent = searchTerm
                ? `No projects found for "${searchTerm}"`
                : 'No projects in this category';
            infoRu.textContent = searchTerm
                ? `Не найдено проектов по запросу «${searchTerm}»`
                : 'Нет проектов в этой категории';
        } else if (isFiltered) {
            infoEn.textContent = `Showing ${visibleCount} of ${totalCount} projects`;
            infoRu.textContent = `Показано ${visibleCount} из ${totalCount} проектов`;
        } else {
            infoEn.textContent = `Showing all ${visibleCount} projects`;
            infoRu.textContent = `Показаны все ${visibleCount} проектов`;
        }
    }

    function applyProjectFilters() {
        projectCards = Array.from(document.querySelectorAll('.project-card'));
        const activeInput = getCurrentSearchInput();
        const searchTerm = activeInput ? activeInput.value.toLowerCase().trim() : '';

        removeHighlights();

        if (clearButton) {
            clearButton.style.display = searchTerm ? 'flex' : 'none';
        }

        const isSearchingOrFiltering = searchTerm.length > 0 || activeFilter !== 'all';
        let visibleCount = 0;

        projectCards.forEach((card) => {
            const category = card.dataset.category || 'all';
            const isFeatured = card.dataset.featured === 'true';

            const matchesCategory = activeFilter === 'all' || category === activeFilter;
            const allowedByArchive = isSearchingOrFiltering || showArchive || isFeatured;

            let matchesSearch = true;
            if (searchTerm) {
                const titleEl = card.querySelector('.project-title');
                const descEl = card.querySelector('.project-description');
                const techEls = card.querySelectorAll('.tech-tag');

                const titleText = titleEl ? titleEl.textContent.toLowerCase() : '';
                const descText = descEl ? descEl.textContent.toLowerCase() : '';
                const techTexts = Array.from(techEls).map((t) => t.textContent.toLowerCase());

                matchesSearch = titleText.includes(searchTerm) ||
                    descText.includes(searchTerm) ||
                    techTexts.some((t) => t.includes(searchTerm));

                if (matchesSearch && matchesCategory && searchTerm.length >= 2) {
                    if (titleEl && titleText.includes(searchTerm)) highlightText(titleEl, searchTerm);
                    if (descEl && descText.includes(searchTerm)) highlightText(descEl, searchTerm);
                    techEls.forEach((tEl) => {
                        if (tEl.textContent.toLowerCase().includes(searchTerm)) {
                            highlightText(tEl, searchTerm);
                        }
                    });
                }
            }

            const shouldShow = matchesCategory && allowedByArchive && matchesSearch;
            card.classList.toggle('hidden', !shouldShow);
            if (shouldShow) visibleCount++;
        });

        if (archiveToggleWrap) {
            archiveToggleWrap.style.display = isSearchingOrFiltering ? 'none' : 'block';
        }

        if (noResultsElement) {
            noResultsElement.style.display = visibleCount === 0 ? 'block' : 'none';
        }

        updateSearchInfo(searchTerm, visibleCount, projectCards.length, isSearchingOrFiltering);
    }

    filterPills.forEach((pill) => {
        pill.addEventListener('click', () => {
            filterPills.forEach((p) => p.classList.remove('active'));
            pill.classList.add('active');
            activeFilter = pill.dataset.filter || 'all';
            applyProjectFilters();
            trackEvent('filter_select', { filter: activeFilter });
        });
    });

    if (archiveToggleBtn) {
        archiveToggleBtn.addEventListener('click', () => {
            showArchive = !showArchive;
            updateArchiveButtonLabel();
            applyProjectFilters();
            trackEvent('archive_toggle', { expanded: showArchive });
        });
    }

    let searchTrackTimer = null;
    function handleSearchInput() {
        applyProjectFilters();
        clearTimeout(searchTrackTimer);
        searchTrackTimer = setTimeout(() => {
            const input = getCurrentSearchInput();
            const term = input ? input.value.trim() : '';
            if (term.length > 0) {
                const visible = document.querySelectorAll('.project-card:not(.hidden)').length;
                trackEvent('search_performed', {
                    searchTerm: term,
                    resultsFound: visible,
                    language: currentLang
                });
            }
        }, 1200);
    }

    function clearSearch() {
        const input = getCurrentSearchInput();
        if (input) {
            input.value = '';
            input.focus();
        }
        applyProjectFilters();
        trackEvent('search_clear');
    }

    [searchInputEn, searchInputRu].forEach((input) => {
        if (!input) return;
        input.addEventListener('input', handleSearchInput);
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') clearSearch();
        });
    });

    if (clearButton) {
        clearButton.addEventListener('click', clearSearch);
    }

    // =========================================================
    // COLLAPSIBLE FEEDBACK DRAWER (LAZY-LOADED GOOGLE FORM)
    // =========================================================
    if (feedbackToggle && feedbackBody) {
        feedbackToggle.addEventListener('click', () => {
            const isOpen = feedbackToggle.getAttribute('aria-expanded') === 'true';
            feedbackToggle.setAttribute('aria-expanded', String(!isOpen));
            feedbackBody.style.display = isOpen ? 'none' : 'block';
            if (!isOpen) {
                syncFeedbackIframes();
                trackEvent('feedback_open', { language: currentLang });
            }
        });
    }

    // =========================================================
    // LIGHTBOX MODAL
    // =========================================================
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    const lightboxCounter = document.getElementById('lightboxCounter');

    let lbImages = [];
    let lbIndex = 0;
    let lbTitle = '';

    function updateLightboxImage(idx) {
        if (idx < 0 || idx >= lbImages.length) return;
        lbIndex = idx;
        const imgData = lbImages[idx];
        lightboxImage.src = imgData.src;
        lightboxImage.alt = imgData.alt;
        lightboxImage.style.display = 'block';

        if (lbImages.length > 1) {
            lightboxCounter.textContent = `${lbIndex + 1} / ${lbImages.length}`;
            lightboxCounter.style.display = 'block';
            lightboxPrev.style.display = lbIndex > 0 ? 'flex' : 'none';
            lightboxNext.style.display = lbIndex < lbImages.length - 1 ? 'flex' : 'none';
        } else {
            lightboxCounter.style.display = 'none';
            lightboxPrev.style.display = 'none';
            lightboxNext.style.display = 'none';
        }

        trackEvent('image_lightbox_view', {
            imageName: imgData.src.split('/').pop(),
            imageIndex: lbIndex + 1,
            totalImages: lbImages.length,
            projectTitle: lbTitle,
            language: currentLang
        });
    }

    function openLightbox(images, startIndex, projectTitle) {
        if (!lightbox) return;
        lbImages = images;
        lbIndex = startIndex;
        lbTitle = projectTitle;
        lightboxTitle.textContent = projectTitle;
        document.body.style.overflow = 'hidden';
        lightbox.setAttribute('aria-hidden', 'false');
        lightbox.style.display = 'flex';
        requestAnimationFrame(() => {
            lightbox.classList.add('active');
            updateLightboxImage(lbIndex);
        });
        trackEvent('image_lightbox_open', {
            projectTitle: projectTitle,
            totalImages: images.length,
            language: currentLang
        });
    }

    function closeLightbox() {
        if (!lightbox || !lightbox.classList.contains('active')) return;
        lightbox.classList.remove('active');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        setTimeout(() => {
            lightbox.style.display = 'none';
            lightboxImage.src = '';
            lightboxImage.style.display = 'none';
        }, 250);
        trackEvent('image_lightbox_close');
    }

    function setupLightboxHandlers() {
        document.querySelectorAll('.project-card').forEach((card) => {
            const titleEl = card.querySelector('.project-title');
            const projectTitle = titleEl ? titleEl.textContent.trim() : '';
            const imgs = Array.from(card.querySelectorAll('.project-media img'));
            const projectImages = imgs.map((img) => ({ src: img.src, alt: img.alt }));

            imgs.forEach((img, index) => {
                img.addEventListener('click', (e) => {
                    e.stopPropagation();
                    openLightbox(projectImages, index, projectTitle);
                });
            });
        });
    }

    if (lightboxClose) lightboxClose.addEventListener('click', (e) => { e.stopPropagation(); closeLightbox(); });
    if (lightboxPrev) lightboxPrev.addEventListener('click', (e) => { e.stopPropagation(); updateLightboxImage(lbIndex - 1); });
    if (lightboxNext) lightboxNext.addEventListener('click', (e) => { e.stopPropagation(); updateLightboxImage(lbIndex + 1); });
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });
    }
    document.addEventListener('keydown', (e) => {
        if (lightbox && lightbox.classList.contains('active')) {
            if (e.key === 'Escape') closeLightbox();
            else if (e.key === 'ArrowLeft') updateLightboxImage(lbIndex - 1);
            else if (e.key === 'ArrowRight') updateLightboxImage(lbIndex + 1);
        }
    });

    // =========================================================
    // PROJECT IMPRESSION & CLICK TRACKING
    // =========================================================
    function setupProjectTracking() {
        document.querySelectorAll('.project-card').forEach((card, index) => {
            const titleEl = card.querySelector('.project-title');
            if (!titleEl) return;
            const projectTitle = titleEl.textContent.trim();

            if ('IntersectionObserver' in window) {
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            trackEvent('project_view', {
                                projectTitle: projectTitle,
                                projectIndex: index + 1,
                                language: currentLang
                            });
                            observer.unobserve(entry.target);
                        }
                    });
                }, { threshold: 0.55 });
                observer.observe(card);
            }

            card.addEventListener('click', (e) => {
                if (!e.target.closest('a, button, audio, video, iframe')) {
                    trackEvent('project_click', {
                        projectTitle: projectTitle,
                        projectIndex: index + 1,
                        language: currentLang
                    });
                }
            });
        });
    }

    // =========================================================
    // GLOBAL CLICK, COPY, VISIBILITY & SCROLL TRACKING
    // =========================================================
    document.addEventListener('click', (e) => {
        const target = e.target.closest('a, button');
        if (!target) return;

        const href = target.getAttribute('href') || '';
        const buttonText = target.textContent.trim().slice(0, 60);

        if (href.includes('linkedin.com')) {
            trackEvent('social_click', { socialPlatform: 'linkedin', buttonText });
        } else if (href.includes('instagram.com')) {
            trackEvent('social_click', { socialPlatform: 'instagram', buttonText });
        } else if (href.includes('t.me')) {
            trackEvent('social_click', { socialPlatform: 'telegram', buttonText });
        } else if (href.includes('github.com')) {
            trackEvent('social_click', { socialPlatform: 'github', buttonText });
        } else if (href.includes('orcid.org')) {
            trackEvent('social_click', { socialPlatform: 'orcid', buttonText });
        } else if (href.includes('.pdf')) {
            trackEvent('cv_download', {
                language: currentLang,
                filename: href.split('/').pop(),
                buttonText
            });
        } else if (href.includes('cv.html')) {
            trackEvent('cv_view', { language: currentLang });
        } else if (href.includes('canva.com')) {
            trackEvent('presentation_click', { buttonText, language: currentLang });
        } else if (href.startsWith('#') && href.length > 1) {
            trackEvent('navigation_click', { section: href.slice(1), buttonText });
        }
    });

    document.addEventListener('copy', () => {
        const selection = window.getSelection().toString();
        if (selection.includes('arsen801777@gmail.com')) {
            trackEvent('contact_copy', { contactType: 'email', contactValue: 'arsen801777@gmail.com' });
        } else if (selection.includes('+7 707 446 6793')) {
            trackEvent('contact_copy', { contactType: 'phone', contactValue: '+7 707 446 6793' });
        }
    });

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            trackEvent('page_blur', {
                timeBeforeBlurSeconds: Math.round((Date.now() - pageStartTime) / 1000)
            });
        } else {
            pageStartTime = Date.now();
            trackEvent('page_focus');
        }
    });

    window.addEventListener('beforeunload', () => {
        trackEvent('session_end', {
            totalSessionTimeSeconds: Math.round((Date.now() - sessionStartTime) / 1000),
            finalTimeOnPageSeconds: Math.round((Date.now() - pageStartTime) / 1000)
        });
    });

    let maxScrollDepth = 0;
    const trackedMilestones = new Set();
    window.addEventListener('scroll', () => {
        const scrollable = document.body.scrollHeight - window.innerHeight;
        if (scrollable <= 0) return;
        const depth = Math.round((window.scrollY / scrollable) * 100);
        if (depth > maxScrollDepth) {
            maxScrollDepth = depth;
            [25, 50, 75, 100].forEach((m) => {
                if (maxScrollDepth >= m && !trackedMilestones.has(m)) {
                    trackedMilestones.add(m);
                    trackEvent('scroll_milestone', { scrollDepth: m });
                }
            });
        }
    }, { passive: true });

    // =========================================================
    // INITIALIZATION
    // =========================================================
    applyLanguage(currentLang, true);

    setTimeout(() => {
        trackEvent('page_load', {
            totalProjects: typeof projectsData !== 'undefined' ? projectsData.length : 0,
            loadTimeMs: Math.round(performance.now())
        });
    }, 150);
});
