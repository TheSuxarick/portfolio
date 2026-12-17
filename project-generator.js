// Project Generator and Carousel Manager

function getYouTubeId(url) {
    const shortsMatch = url.match(/(?:youtube\.com\/shorts\/|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    if (shortsMatch) return shortsMatch[1];
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
}

function generateMetricsBanner(metrics, currentLang, ndaNote) {
    if (!metrics || metrics.length === 0) return '';
    const items = metrics.map(m => {
        const label = currentLang === 'en' ? m.labelEn : m.labelRu;
        return `
            <div class="metric-cell">
                <span class="metric-val">${m.value}</span>
                <span class="metric-lbl">${label}</span>
            </div>
        `;
    }).join('');
    const noteHTML = ndaNote ? `<div class="metrics-nda-bar"><i class="fas fa-shield-halved"></i><span>${ndaNote}</span></div>` : '';
    return `
        <div class="project-media metrics-panel">
            ${noteHTML}
            <div class="metrics-grid">${items}</div>
        </div>
    `;
}

function generateAudioBlock(items, currentLang) {
    return items.map(item => {
        const label = currentLang === 'en' ? (item.label || 'Audio') : (item.labelRu || item.label || 'Audio');
        const audioType = item.src.endsWith('.wav') ? 'audio/wav' : 'audio/mpeg';
        return `
            <div class="audio-player-wrapper">
                <div class="audio-label">${label}</div>
                <audio controls preload="metadata">
                    <source src="${item.src}" type="${audioType}">
                </audio>
            </div>
        `;
    }).join('');
}

function generateMediaItem(item, currentLang) {
    if (item.type === 'image') {
        const alt = currentLang === 'en' ? (item.altEn || item.alt || '') : (item.altRu || item.alt || '');
        return `<img src="${item.src}" alt="${alt}" loading="lazy">`;
    }
    if (item.type === 'video') {
        return `<video controls preload="metadata"><source src="${item.src}" type="video/mp4"></video>`;
    }
    if (item.type === 'youtube') {
        const videoId = getYouTubeId(item.url);
        const title = currentLang === 'en' ? (item.titleEn || 'Watch Video') : (item.titleRu || 'Смотреть видео');
        if (videoId) {
            return `<iframe src="https://www.youtube.com/embed/${videoId}" title="${title}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe>`;
        }
        return `<a href="${item.url}" target="_blank" rel="noopener noreferrer" class="video-fallback-link">${title}</a>`;
    }
    if (item.type === 'audio') {
        return generateAudioBlock([item], currentLang);
    }
    return '';
}

function generateCarousel(mediaItems, projectId, currentLang, metrics, ndaNote) {
    if (!mediaItems || mediaItems.length === 0) {
        return generateMetricsBanner(metrics, currentLang, ndaNote);
    }

    const allAudio = mediaItems.every(item => item.type === 'audio');
    if (allAudio) {
        if (mediaItems.length <= 2) {
            return `<div class="project-media audio-comparison">${generateAudioBlock(mediaItems, currentLang)}</div>`;
        }
        const pages = [];
        for (let i = 0; i < mediaItems.length; i += 2) {
            const pageItems = mediaItems.slice(i, i + 2);
            pages.push(`<div class="carousel-item audio-slide" data-index="${i / 2}">${generateAudioBlock(pageItems, currentLang)}</div>`);
        }
        const indicators = pages.map((_, i) =>
            `<button class="carousel-indicator ${i === 0 ? 'active' : ''}" data-index="${i}" aria-label="Slide ${i + 1}"></button>`
        ).join('');
        return `
            <div class="project-media audio-media">
                <div class="project-carousel audio-carousel" data-project-id="${projectId}">
                    <button class="carousel-controls carousel-prev" aria-label="Previous slide"><i class="fas fa-chevron-left"></i></button>
                    <button class="carousel-controls carousel-next" aria-label="Next slide"><i class="fas fa-chevron-right"></i></button>
                    <div class="carousel-container">${pages.join('')}</div>
                    <div class="carousel-indicators">${indicators}</div>
                </div>
            </div>
        `;
    }

    if (mediaItems.length === 1) {
        return `
            <div class="project-media">
                <div class="project-carousel single-item">
                    <div class="carousel-container">
                        <div class="carousel-item">${generateMediaItem(mediaItems[0], currentLang)}</div>
                    </div>
                </div>
            </div>
        `;
    }

    const carouselItems = mediaItems.map((item, idx) =>
        `<div class="carousel-item" data-index="${idx}">${generateMediaItem(item, currentLang)}</div>`
    ).join('');
    const indicators = mediaItems.map((_, idx) =>
        `<button class="carousel-indicator ${idx === 0 ? 'active' : ''}" data-index="${idx}" aria-label="Slide ${idx + 1}"></button>`
    ).join('');

    return `
        <div class="project-media">
            <div class="project-carousel" data-project-id="${projectId}">
                <button class="carousel-controls carousel-prev" aria-label="Previous slide"><i class="fas fa-chevron-left"></i></button>
                <button class="carousel-controls carousel-next" aria-label="Next slide"><i class="fas fa-chevron-right"></i></button>
                <div class="carousel-container">${carouselItems}</div>
                <div class="carousel-indicators">${indicators}</div>
                <div class="carousel-badge">1 / ${mediaItems.length}</div>
            </div>
        </div>
    `;
}

function generateProjectCard(project, currentLang) {
    const ndaNote = currentLang === 'en' ? (project.ndaNoteEn || '') : (project.ndaNoteRu || '');
    const mediaHTML = generateCarousel(project.media || [], project.id, currentLang, project.metrics, ndaNote);
    const badge = currentLang === 'en' ? (project.badgeEn || '') : (project.badgeRu || '');
    const title = currentLang === 'en' ? project.titleEn : project.titleRu;
    const description = currentLang === 'en' ? project.descEn : project.descRu;

    const techStackHTML = (project.tech || []).map(tech =>
        `<span class="tech-tag">${tech}</span>`
    ).join('');

    const iconMap = {
        github: 'fab fa-github',
        youtube: 'fab fa-youtube',
        instagram: 'fab fa-instagram',
        demo: 'fas fa-arrow-up-right-from-square',
        presentation: 'fas fa-display',
        documentation: 'fas fa-book-open'
    };

    const linksHTML = (project.links || []).map(link => {
        const icon = iconMap[link.type] || 'fas fa-link';
        const text = currentLang === 'en' ? (link.textEn || link.type) : (link.textRu || link.type);
        const isExternal = !link.url.startsWith('#');
        return `<a href="${link.url}" class="project-link-btn" ${isExternal ? 'target="_blank" rel="noopener noreferrer"' : ''}><i class="${icon}"></i> ${text}</a>`;
    }).join('');

    const hasMedia = project.media && project.media.length > 0;

    return `
        <article class="project-card ${hasMedia ? '' : 'compact-card'}" data-project-id="${project.id}" data-category="${project.category || 'all'}" data-featured="${project.featured ? 'true' : 'false'}">
            ${mediaHTML}
            <div class="project-content">
                ${badge ? `<div class="project-badge">${badge}</div>` : ''}
                <h3 class="project-title lang-${currentLang}">${title}</h3>
                <p class="project-description lang-${currentLang}">${description}</p>
                <div class="tech-stack">${techStackHTML}</div>
                ${linksHTML ? `<div class="project-links">${linksHTML}</div>` : ''}
            </div>
        </article>
    `;
}

function initCarousel(carouselElement) {
    const container = carouselElement.querySelector('.carousel-container');
    const items = carouselElement.querySelectorAll('.carousel-item');
    const prevBtn = carouselElement.querySelector('.carousel-prev');
    const nextBtn = carouselElement.querySelector('.carousel-next');
    const indicators = carouselElement.querySelectorAll('.carousel-indicator');
    const badge = carouselElement.querySelector('.carousel-badge');

    if (items.length <= 1) return;
    let currentIndex = 0;

    function updateCarousel() {
        container.style.transform = `translateX(-${currentIndex * 100}%)`;
        indicators.forEach((ind, idx) => ind.classList.toggle('active', idx === currentIndex));
        if (badge) badge.textContent = `${currentIndex + 1} / ${items.length}`;
    }

    function nextSlide(e) {
        if (e) e.stopPropagation();
        currentIndex = (currentIndex + 1) % items.length;
        updateCarousel();
    }

    function prevSlide(e) {
        if (e) e.stopPropagation();
        currentIndex = (currentIndex - 1 + items.length) % items.length;
        updateCarousel();
    }

    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    indicators.forEach((ind, idx) => {
        ind.addEventListener('click', (e) => {
            e.stopPropagation();
            currentIndex = idx;
            updateCarousel();
        });
    });

    let touchStartX = 0;
    carouselElement.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    carouselElement.addEventListener('touchend', (e) => {
        const diff = touchStartX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 45) {
            if (diff > 0) nextSlide();
            else prevSlide();
        }
    }, { passive: true });
}

function renderProjects(projects, currentLang, featuredContainer, archiveContainer) {
    const featured = projects.filter(p => p.featured);
    const archive = projects.filter(p => !p.featured);

    if (featuredContainer && !archiveContainer) {
        const ordered = [...featured, ...archive];
        featuredContainer.innerHTML = ordered.map(p => generateProjectCard(p, currentLang)).join('');
        featuredContainer.querySelectorAll('.project-carousel:not(.single-item)').forEach(initCarousel);
        return;
    }

    if (featuredContainer) {
        featuredContainer.innerHTML = featured.map(p => generateProjectCard(p, currentLang)).join('');
        featuredContainer.querySelectorAll('.project-carousel:not(.single-item)').forEach(initCarousel);
    }
    if (archiveContainer) {
        archiveContainer.innerHTML = archive.map(p => generateProjectCard(p, currentLang)).join('');
        archiveContainer.querySelectorAll('.project-carousel:not(.single-item)').forEach(initCarousel);
    }
}
