// Main JavaScript - Core functionality and page initialization

// Global state
let currentFilters = {
    categories: [],
    maxPrice: 1000,
    minRating: 0,
    search: ''
};
let currentSort = 'default';
let currentPage = 1;
let itemsPerPage = 12;
let currentView = 'grid';

// Debounce function for search
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Show toast notification
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    if (!toast) return;
    
    toast.textContent = message;
    toast.className = `toast ${type}`;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Initialize homepage
function initHomepage() {
    // Render categories
    renderCategories();
    
    // Render featured products
    renderFeaturedProducts();
    
    // Setup search
    setupSearch();
}

// Render categories
function renderCategories() {
    const categoriesGrid = document.getElementById('categoriesGrid');
    if (!categoriesGrid) return;
    
    const categories = getCategories();
    let categoriesHTML = '';
    
    categories.forEach(category => {
        const categoryProducts = getProductsByCategory(category);
        categoriesHTML += `
            <a href="products.html?category=${encodeURIComponent(category)}" class="category-card">
                <div style="font-size: 3rem; margin-bottom: 1rem;">${getCategoryIcon(category)}</div>
                <h3>${category}</h3>
                <p style="color: var(--text-light); font-size: 0.9rem; margin-top: 0.5rem;">
                    ${categoryProducts.length} products
                </p>
            </a>
        `;
    });
    
    categoriesGrid.innerHTML = categoriesHTML;
}

// Get category icon
function getCategoryIcon(category) {
    const icons = {
        'Electronics': '📱',
        'Clothing': '👕',
        'Footwear': '👟',
        'Accessories': '👜'
    };
    return icons[category] || '📦';
}

// Render featured products
function renderFeaturedProducts() {
    const featuredContainer = document.getElementById('featuredProducts');
    if (!featuredContainer) return;
    
    const featured = getFeaturedProducts(6);
    renderProducts(featured, featuredContainer);
}

// Render products
function renderProducts(productsArray, container, view = currentView) {
    if (!container) return;
    
    if (productsArray.length === 0) {
        container.innerHTML = '<p style="text-align: center; padding: 2rem; color: var(--text-light);">No products found.</p>';
        return;
    }
    
    const viewClass = view === 'list' ? 'list-view' : '';
    container.className = `products-grid ${viewClass}`;
    
    let productsHTML = '';
    
    productsArray.forEach(product => {
        productsHTML += createProductCard(product);
    });
    
    container.innerHTML = productsHTML;
    
    // Attach event listeners
    attachProductListeners();
}

// Create product card HTML
function createProductCard(product) {
    const stars = generateStars(product.rating);
    return `
        <div class="product-card" data-product-id="${product.id}">
            <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
            <div class="product-info">
                <p class="product-category">${product.category}</p>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    <span class="stars">${stars}</span>
                    <span class="rating-text">${product.rating} (${product.reviews})</span>
                </div>
                <p class="product-price">${formatPrice(product.price)}</p>
                <div class="product-actions">
                    <button class="btn-add-cart" onclick="addToCart(${product.id}, 1)">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Attach product card listeners
function attachProductListeners() {
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('click', (e) => {
            // Don't navigate if clicking on button
            if (e.target.classList.contains('btn-add-cart')) {
                return;
            }
            const productId = card.dataset.productId;
            window.location.href = `product-detail.html?id=${productId}`;
        });
    });
}

// Initialize products page
function initProductsPage() {
    // Get category from URL
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    if (categoryParam) {
        currentFilters.categories = [categoryParam];
    }
    
    // Setup filters
    setupFilters();
    
    // Setup search
    setupSearch();
    
    // Setup sorting
    setupSorting();
    
    // Setup view toggle
    setupViewToggle();
    
    // Render products
    renderFilteredProducts();
}

// Setup filters
function setupFilters() {
    // Category filters
    const categories = getCategories();
    const categoryFilters = document.getElementById('categoryFilters');
    if (categoryFilters) {
        let filtersHTML = '';
        categories.forEach(category => {
            const isChecked = currentFilters.categories.includes(category);
            filtersHTML += `
                <div class="filter-option">
                    <input type="checkbox" id="cat-${category}" 
                           ${isChecked ? 'checked' : ''} 
                           onchange="toggleCategoryFilter('${category}')">
                    <label for="cat-${category}">${category}</label>
                </div>
            `;
        });
        categoryFilters.innerHTML = filtersHTML;
    }
    
    // Price range
    const priceRange = document.getElementById('priceRange');
    const maxPriceDisplay = document.getElementById('maxPrice');
    if (priceRange) {
        priceRange.value = currentFilters.maxPrice;
        priceRange.addEventListener('input', (e) => {
            currentFilters.maxPrice = parseInt(e.target.value);
            if (maxPriceDisplay) {
                maxPriceDisplay.textContent = formatPrice(currentFilters.maxPrice);
            }
            renderFilteredProducts();
        });
    }
    
    // Rating filters
    const ratingBtns = document.querySelectorAll('.rating-btn');
    ratingBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const rating = parseInt(btn.dataset.rating);
            if (currentFilters.minRating === rating) {
                currentFilters.minRating = 0;
                btn.classList.remove('active');
            } else {
                currentFilters.minRating = rating;
                ratingBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            }
            renderFilteredProducts();
        });
    });
    
    // Clear filters
    const clearBtn = document.getElementById('clearFilters');
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            currentFilters = {
                categories: [],
                maxPrice: 1000,
                minRating: 0,
                search: ''
            };
            currentSort = 'default';
            document.getElementById('searchInput').value = '';
            document.getElementById('priceRange').value = 1000;
            document.getElementById('maxPrice').textContent = '$1000';
            document.querySelectorAll('.rating-btn').forEach(btn => btn.classList.remove('active'));
            document.querySelectorAll('#categoryFilters input').forEach(input => input.checked = false);
            document.getElementById('sortSelect').value = 'default';
            renderFilteredProducts();
        });
    }
}

// Toggle category filter
function toggleCategoryFilter(category) {
    const index = currentFilters.categories.indexOf(category);
    if (index > -1) {
        currentFilters.categories.splice(index, 1);
    } else {
        currentFilters.categories.push(category);
    }
    renderFilteredProducts();
}

// Setup search
function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    
    if (searchInput) {
        const debouncedSearch = debounce((query) => {
            currentFilters.search = query;
            if (document.getElementById('productsContainer')) {
                renderFilteredProducts();
            }
        }, 300);
        
        searchInput.addEventListener('input', (e) => {
            debouncedSearch(e.target.value);
        });
    }
    
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            const query = searchInput?.value || '';
            if (query) {
                window.location.href = `products.html?search=${encodeURIComponent(query)}`;
            }
        });
    }
    
    // Check for search parameter in URL
    const urlParams = new URLSearchParams(window.location.search);
    const searchParam = urlParams.get('search');
    if (searchParam && searchInput) {
        searchInput.value = searchParam;
        currentFilters.search = searchParam;
    }
}

// Setup sorting
function setupSorting() {
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.value = currentSort;
        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            renderFilteredProducts();
        });
    }
}

// Setup view toggle
function setupViewToggle() {
    const gridView = document.getElementById('gridView');
    const listView = document.getElementById('listView');
    
    if (gridView) {
        gridView.addEventListener('click', () => {
            currentView = 'grid';
            gridView.classList.add('active');
            listView.classList.remove('active');
            renderFilteredProducts();
        });
    }
    
    if (listView) {
        listView.addEventListener('click', () => {
            currentView = 'list';
            listView.classList.add('active');
            gridView.classList.remove('active');
            renderFilteredProducts();
        });
    }
}

// Render filtered products
function renderFilteredProducts() {
    const container = document.getElementById('productsContainer');
    if (!container) return;
    
    // Filter products
    let filtered = filterProducts(currentFilters);
    
    // Sort products
    filtered = sortProducts(filtered, currentSort);
    
    // Update results count
    const resultsCount = document.getElementById('resultsCount');
    if (resultsCount) {
        resultsCount.textContent = filtered.length;
    }
    
    // Paginate
    const totalPages = Math.ceil(filtered.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedProducts = filtered.slice(startIndex, endIndex);
    
    // Render products
    renderProducts(paginatedProducts, container, currentView);
    
    // Render pagination
    renderPagination(totalPages);
}

// Render pagination
function renderPagination(totalPages) {
    const pagination = document.getElementById('pagination');
    if (!pagination || totalPages <= 1) {
        if (pagination) pagination.innerHTML = '';
        return;
    }
    
    let paginationHTML = '';
    
    // Previous button
    paginationHTML += `
        <button onclick="goToPage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}>
            Previous
        </button>
    `;
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 2 && i <= currentPage + 2)) {
            paginationHTML += `
                <button onclick="goToPage(${i})" class="${i === currentPage ? 'active' : ''}">
                    ${i}
                </button>
            `;
        } else if (i === currentPage - 3 || i === currentPage + 3) {
            paginationHTML += `<span>...</span>`;
        }
    }
    
    // Next button
    paginationHTML += `
        <button onclick="goToPage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}>
            Next
        </button>
    `;
    
    pagination.innerHTML = paginationHTML;
}

// Go to page
function goToPage(page) {
    const totalPages = Math.ceil(filterProducts(currentFilters).length / itemsPerPage);
    if (page >= 1 && page <= totalPages) {
        currentPage = page;
        renderFilteredProducts();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Initialize product detail page
function initProductDetailPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    if (!productId) {
        window.location.href = 'products.html';
        return;
    }
    
    const product = getProductById(productId);
    if (!product) {
        window.location.href = 'products.html';
        return;
    }
    
    renderProductDetail(product);
    renderRelatedProducts(product.id);
    
    // Update breadcrumb
    const breadcrumb = document.getElementById('productBreadcrumb');
    if (breadcrumb) {
        breadcrumb.textContent = product.name;
    }
}

// Render product detail
function renderProductDetail(product) {
    const container = document.getElementById('productDetail');
    if (!container) return;
    
    const stars = generateStars(product.rating);
    
    let featuresHTML = '';
    if (product.features) {
        featuresHTML = '<ul style="list-style: none; padding: 0; margin: 1rem 0;">';
        product.features.forEach(feature => {
            featuresHTML += `<li style="padding: 0.5rem 0;">✓ ${feature}</li>`;
        });
        featuresHTML += '</ul>';
    }
    
    // Generate reviews HTML
    let reviewsHTML = '';
    for (let i = 0; i < Math.min(5, product.reviews); i++) {
        reviewsHTML += `
            <div class="review-item">
                <div class="review-header">
                    <div>
                        <span class="review-author">Customer ${i + 1}</span>
                        <div class="product-rating" style="margin: 0.5rem 0;">
                            <span class="stars">${stars}</span>
                        </div>
                    </div>
                    <span class="review-date">${getRandomDate()}</span>
                </div>
                <p class="review-text">
                    ${getRandomReview()}
                </p>
            </div>
        `;
    }
    
    container.innerHTML = `
        <div class="product-gallery">
            <img src="${product.image}" alt="${product.name}" class="main-image" id="mainImage">
            <div class="thumbnail-images">
                <img src="${product.image}" alt="${product.name}" class="thumbnail active" 
                     onclick="changeMainImage('${product.image}')">
                <img src="${product.image}" alt="${product.name}" class="thumbnail" 
                     onclick="changeMainImage('${product.image}')">
                <img src="${product.image}" alt="${product.name}" class="thumbnail" 
                     onclick="changeMainImage('${product.image}')">
            </div>
        </div>
        <div class="product-details">
            <h1>${product.name}</h1>
            <div class="product-rating">
                <span class="stars">${stars}</span>
                <span class="rating-text">${product.rating} (${product.reviews} reviews)</span>
            </div>
            <p class="product-price">${formatPrice(product.price)}</p>
            <p class="product-description">${product.description}</p>
            ${featuresHTML}
            <div class="quantity-selector">
                <label>Quantity:</label>
                <div class="quantity-controls">
                    <button onclick="decreaseQuantity()">-</button>
                    <input type="number" id="productQuantity" value="1" min="1">
                    <button onclick="increaseQuantity()">+</button>
                </div>
            </div>
            <button class="btn btn-primary" style="width: 100%; padding: 1rem; font-size: 1.1rem;" 
                    onclick="addToCart(${product.id}, parseInt(document.getElementById('productQuantity').value))">
                Add to Cart
            </button>
            <div class="reviews-section">
                <h3>Customer Reviews</h3>
                ${reviewsHTML}
            </div>
        </div>
    `;
}

// Change main image
function changeMainImage(imageSrc) {
    const mainImage = document.getElementById('mainImage');
    if (mainImage) {
        mainImage.src = imageSrc;
    }
    
    // Update active thumbnail
    document.querySelectorAll('.thumbnail').forEach(thumb => {
        thumb.classList.remove('active');
        if (thumb.src === imageSrc || thumb.onclick.toString().includes(imageSrc)) {
            thumb.classList.add('active');
        }
    });
}

// Quantity controls
function increaseQuantity() {
    const input = document.getElementById('productQuantity');
    if (input) {
        input.value = parseInt(input.value) + 1;
    }
}

function decreaseQuantity() {
    const input = document.getElementById('productQuantity');
    if (input && parseInt(input.value) > 1) {
        input.value = parseInt(input.value) - 1;
    }
}

// Render related products
function renderRelatedProducts(productId) {
    const container = document.getElementById('relatedProducts');
    if (!container) return;
    
    const related = getRelatedProducts(productId, 4);
    renderProducts(related, container);
}

// Get random date for reviews
function getRandomDate() {
    const daysAgo = Math.floor(Math.random() * 30);
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    return date.toLocaleDateString();
}

// Get random review text
function getRandomReview() {
    const reviews = [
        'Great product! Highly recommend it.',
        'Excellent quality and fast shipping.',
        'Very satisfied with my purchase.',
        'Good value for money. Would buy again.',
        'Amazing product! Exceeded my expectations.',
        'Perfect for my needs. Very happy!',
        'Quality is outstanding. Love it!',
        'Fast delivery and great customer service.'
    ];
    return reviews[Math.floor(Math.random() * reviews.length)];
}

// Mobile menu toggle
function setupMobileMenu() {
    const toggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (toggle && navMenu) {
        toggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
}

// Initialize page based on current page
document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname;
    const page = path.split('/').pop() || 'index.html';
    
    setupMobileMenu();
    updateCartUI();
    
    if (page === 'index.html' || page === '' || page === 'CURSOR AI CHUMMA') {
        initHomepage();
    } else if (page === 'products.html') {
        initProductsPage();
    } else if (page === 'product-detail.html') {
        initProductDetailPage();
    }
});

