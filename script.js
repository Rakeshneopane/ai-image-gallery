document.addEventListener('DOMContentLoaded', () => {
    // 20 Nature Photographs Metadata
    const photos = [
        // Landscape (5)
        { id: 1, title: 'Alpine Glow Peak', path: 'assets/landscape_1.png', category: 'landscape' },
        { id: 2, title: 'Sahara Dune Wave', path: 'assets/landscape_2.png', category: 'landscape' },
        { id: 3, title: 'Redwood Sanctuary', path: 'assets/landscape_3.png', category: 'landscape' },
        { id: 4, title: 'Colorado Canyon Fork', path: 'assets/landscape_4.png', category: 'landscape' },
        { id: 5, title: 'Misty Autumn Valley', path: 'assets/landscape_5.png', category: 'landscape' },

        // Water (5)
        { id: 6, title: 'Hidden Forest Fall', path: 'assets/water_1.png', category: 'water' },
        { id: 7, title: 'Sunset Surf Crest', path: 'assets/water_2.png', category: 'water' },
        { id: 8, title: 'Emerald Lake Dock', path: 'assets/water_3.png', category: 'water' },
        { id: 9, title: 'Morning Mirror Pier', path: 'assets/water_4.png', category: 'water' },
        { id: 10, title: 'Stormy Cliffs Spray', path: 'assets/water_5.png', category: 'water' },

        // Atmosphere (5)
        { id: 11, title: 'Aurora Borealis Sky', path: 'assets/atmosphere_1.png', category: 'atmosphere' },
        { id: 12, title: 'Crimson Twilight Clouds', path: 'assets/atmosphere_2.png', category: 'atmosphere' },
        { id: 13, title: 'Milky Way Galaxy', path: 'assets/atmosphere_3.png', category: 'atmosphere' },
        { id: 14, title: 'Misty Rolling Hills', path: 'assets/atmosphere_4.png', category: 'atmosphere' },
        { id: 15, title: 'Double Rainbow Arch', path: 'assets/atmosphere_5.png', category: 'atmosphere' },

        // Macro (5)
        { id: 16, title: 'Morning Dew Drop', path: 'assets/macro_1.png', category: 'macro' },
        { id: 17, title: 'Orchid Petal Detail', path: 'assets/macro_2.png', category: 'macro' },
        { id: 18, title: 'Mossy Bark Pattern', path: 'assets/macro_3.png', category: 'macro' },
        { id: 19, title: 'Golden Leaf Veins', path: 'assets/macro_4.png', category: 'macro' },
        { id: 20, title: 'Ladybug Shell Specimen', path: 'assets/macro_5.png', category: 'macro' }
    ];

    const galleryGrid = document.getElementById('gallery-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    // Lightbox Elements
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title-text');
    const lightboxCounter = document.getElementById('lightbox-counter');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');

    let filteredImages = [...photos];
    let currentImageIndex = 0;

    // Render Gallery Items
    function renderGallery(filter = 'all') {
        galleryGrid.innerHTML = '';
        
        filteredImages = filter === 'all' 
            ? [...photos] 
            : photos.filter(p => p.category === filter);

        filteredImages.forEach((photo, index) => {
            const item = document.createElement('div');
            item.className = 'gallery-item';
            item.setAttribute('tabindex', '0');
            item.setAttribute('role', 'button');
            item.setAttribute('aria-label', `View ${photo.title} (${photo.category})`);

            item.innerHTML = `
                <img src="${photo.path}" alt="${photo.title}" loading="lazy">
                <div class="item-overlay">
                    <span class="item-title">${photo.title}</span>
                    <span class="item-category">${photo.category}</span>
                </div>
            `;

            // Open Lightbox on click
            item.addEventListener('click', () => {
                openLightbox(index);
            });

            // Accessibility: Open Lightbox on Enter key
            item.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    openLightbox(index);
                }
            });

            galleryGrid.appendChild(item);
        });
    }

    // Lightbox Control Functions
    function openLightbox(index) {
        currentImageIndex = index;
        updateLightboxContent();
        lightbox.classList.add('active');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // Prevent page scrolling
        
        // Add smooth opening transition animation
        lightboxImg.classList.add('fade-in');
        setTimeout(() => lightboxImg.classList.remove('fade-in'), 300);
        
        lightboxClose.focus(); // Focus close button for accessibility
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = ''; // Restore page scrolling
        
        // Return focus to the active image card in grid
        const cards = galleryGrid.querySelectorAll('.gallery-item');
        if (cards[currentImageIndex]) {
            cards[currentImageIndex].focus();
        }
    }

    function navigateLightbox(direction) {
        if (filteredImages.length === 0) return;
        
        // Slide / fade out previous image
        lightboxImg.style.opacity = '0';
        
        setTimeout(() => {
            // Infinite loop logic
            currentImageIndex = (currentImageIndex + direction + filteredImages.length) % filteredImages.length;
            updateLightboxContent();
            
            // Fade in new image
            lightboxImg.style.opacity = '1';
            lightboxImg.classList.add('fade-in');
            setTimeout(() => lightboxImg.classList.remove('fade-in'), 300);
        }, 150);
    }

    function updateLightboxContent() {
        const photo = filteredImages[currentImageIndex];
        if (!photo) return;
        
        lightboxImg.src = photo.path;
        lightboxImg.alt = photo.title;
        lightboxTitle.textContent = photo.title;
        lightboxCounter.textContent = `${currentImageIndex + 1} / ${filteredImages.length}`;
    }

    // Keyboard Event Listeners
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;

        if (e.key === 'ArrowRight') {
            navigateLightbox(1);
        } else if (e.key === 'ArrowLeft') {
            navigateLightbox(-1);
        } else if (e.key === 'Escape') {
            closeLightbox();
        }
    });

    // Onscreen Nav Controls
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
    lightboxNext.addEventListener('click', () => navigateLightbox(1));

    // Close lightbox on backdrop click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Category Filter Event Listeners
    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');
            renderGallery(filterValue);
        });
    });

    // Initialize Gallery
    renderGallery();
});
