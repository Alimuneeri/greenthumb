document.addEventListener('DOMContentLoaded', function() {

    // --- Global Product Data (for Search) ---
    // This assumes Jekyll has made site.data.products available in the HTML somehow.
    // A more robust way for large datasets would be to fetch a JSON file.
    // For now, we'll try to get it from a hidden element or assume it's globally available.
    // We'll embed this data in _layouts/default.html for global access.
    let allProductsData = [];
    try {
        const productsJsonElement = document.getElementById('all-products-data');
        if (productsJsonElement && productsJsonElement.textContent) {
            allProductsData = JSON.parse(productsJsonElement.textContent);
            window.allProductsData = allProductsData; // Make it globally accessible for search/collection pages
        }
    } catch (e) {
        console.error("Error parsing all products data:", e);
    }


    // --- Mobile Menu Toggle ---
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = mobileMenu ? mobileMenu.querySelectorAll('a') : [];

    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });
    }

    // --- Search Overlay Toggle & Functionality ---
    const searchButton = document.getElementById('search-button');
    const searchOverlay = document.getElementById('search-overlay');
    const closeSearchButton = document.getElementById('close-search');
    const searchInputOverlay = document.getElementById('search-input-overlay'); // Get the input field

    if (searchButton && searchOverlay && closeSearchButton && searchInputOverlay) {
        searchButton.addEventListener('click', function() {
            searchOverlay.classList.remove('hidden');
            searchInputOverlay.focus(); // Focus the input when overlay opens
        });

        closeSearchButton.addEventListener('click', function() {
            searchOverlay.classList.add('hidden');
            searchInputOverlay.value = ''; // Clear search input on close
        });

        searchOverlay.addEventListener('click', function(event) {
            if (event.target === searchOverlay) {
                searchOverlay.classList.add('hidden');
                searchInputOverlay.value = ''; // Clear search input on outside click
            }
        });

        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape' && !searchOverlay.classList.contains('hidden')) {
                searchOverlay.classList.add('hidden');
                searchInputOverlay.value = ''; // Clear search input on escape
            }
        });

        // Handle search on Enter key press in the overlay input
        searchInputOverlay.addEventListener('keydown', function(event) {
            if (event.key === 'Enter') {
                const query = searchInputOverlay.value.trim();
                if (query) {
                    window.location.href = `/search/?q=${encodeURIComponent(query)}`; // Redirect to search page
                } else {
                    alert('Please enter a search term.'); // Or show a custom modal
                }
                searchOverlay.classList.add('hidden'); // Close overlay after search
                searchInputOverlay.value = ''; // Clear input
            }
        });
    }

    // --- Product Filtering and Sorting Logic (for Collection Pages) ---
    // This logic remains as it filters and sorts products displayed on the page.
    const filterType = document.getElementById('filter-type');
    const filterFeature = document.getElementById('filter-feature');
    const filterLocation = document.getElementById('filter-location');
    const filterSeason = document.getElementById('filter-season');
    const sortBy = document.getElementById('sort-by');
    const productGrid = document.getElementById('product-grid');
    const noResultsMessage = document.getElementById('no-results');

    if (filterType && productGrid) { // Check if these elements exist (i.e., on a collection page)
        const productCards = Array.from(productGrid.getElementsByClassName('product-card'));

        function applyFiltersAndSort() {
            const selectedType = filterType.value;
            const selectedFeature = filterFeature.value;
            const selectedLocation = filterLocation.value;
            const selectedSeason = filterSeason.value;
            const sortOption = sortBy.value;

            let visibleProducts = [];

            productCards.forEach(card => {
                const cardType = card.dataset.type;
                const cardFeature = card.dataset.feature;
                const cardLocation = card.dataset.location;
                const cardSeason = card.dataset.season;

                let matches = true;

                if (selectedType && selectedType !== cardType) {
                    matches = false;
                }
                if (selectedFeature && selectedFeature !== cardFeature) {
                    matches = false;
                }
                if (selectedLocation && selectedLocation !== cardLocation) {
                    matches = false;
                }
                if (selectedSeason && selectedSeason !== cardSeason) {
                    matches = false;
                }

                if (matches) {
                    card.style.display = ''; // Show the card
                    visibleProducts.push(card);
                } else {
                    card.style.display = 'none'; // Hide the card
                }
            });

            // Apply sorting to visible products
            visibleProducts.sort((a, b) => {
                const titleA = a.dataset.title.toLowerCase();
                const titleB = b.dataset.title.toLowerCase();
                const priceA = parseFloat(a.dataset.price);
                const priceB = parseFloat(b.dataset.price);

                if (sortOption === 'price-asc') {
                    return priceA - priceB;
                } else if (sortOption === 'price-desc') {
                    return priceB - priceA;
                } else if (sortOption === 'name-asc') {
                    return titleA.localeCompare(titleB);
                } else if (sortOption === 'name-desc') {
                    return titleB.localeCompare(titleA);
                }
                return 0; // Default or no specific sort
            });

            // Re-append sorted products to the grid
            productGrid.innerHTML = ''; // Clear current grid
            if (visibleProducts.length > 0) {
                visibleProducts.forEach(card => productGrid.appendChild(card));
                noResultsMessage.classList.add('hidden');
            } else {
                noResultsMessage.classList.remove('hidden');
            }
        }

        // Add event listeners to filters and sort dropdown
        filterType.addEventListener('change', applyFiltersAndSort);
        filterFeature.addEventListener('change', applyFiltersAndSort);
        filterLocation.addEventListener('change', applyFiltersAndSort);
        filterSeason.addEventListener('change', applyFiltersAndSort);
        sortBy.addEventListener('change', applyFiltersAndSort);

        // Initial application of filters/sort on page load
        applyFiltersAndSort();
    }

    // --- Hero Carousel Logic ---
    const carouselContainer = document.getElementById('carousel-container');
    const carouselPrevBtn = document.getElementById('carousel-prev');
    const carouselNextBtn = document.getElementById('carousel-next');
    const carouselDotsContainer = document.getElementById('carousel-dots');

    if (carouselContainer && carouselPrevBtn && carouselNextBtn && carouselDotsContainer) {
        const slides = Array.from(carouselContainer.children);
        const totalSlides = slides.length;
        let currentSlide = 0;
        let slideInterval;

        // Function to update slide position and active dot
        function updateCarousel() {
            const offset = -currentSlide * 100; // Each slide is 100% width
            carouselContainer.style.transform = `translateX(${offset}%)`;

            // Update dots
            Array.from(carouselDotsContainer.children).forEach((dot, index) => {
                if (index === currentSlide) {
                    dot.classList.remove('opacity-50');
                    dot.classList.add('opacity-100');
                } else {
                    dot.classList.remove('opacity-100');
                    dot.classList.add('opacity-50');
                }
            });
        }

        // Go to next slide
        function goToNextSlide() {
            currentSlide = (currentSlide + 1) % totalSlides;
            updateCarousel();
        }

        // Go to previous slide
        function goToPrevSlide() {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            updateCarousel();
        }

        // Go to specific slide via dot click
        carouselDotsContainer.querySelectorAll('button').forEach(dot => {
            dot.addEventListener('click', function() {
                currentSlide = parseInt(this.dataset.slideTo);
                updateCarousel();
                resetAutoSlide();
            });
        });

        // Event listeners for arrows
        carouselPrevBtn.addEventListener('click', () => {
            goToPrevSlide();
            resetAutoSlide();
        });
        carouselNextBtn.addEventListener('click', () => {
            goToNextSlide();
            resetAutoSlide();
        });

        // Auto-slide functionality
        function startAutoSlide() {
            slideInterval = setInterval(goToNextSlide, 5000); // Change slide every 5 seconds
        }

        function resetAutoSlide() {
            clearInterval(slideInterval);
            startAutoSlide();
        }

        // Initialize carousel
        updateCarousel();
        startAutoSlide();
    }
});
