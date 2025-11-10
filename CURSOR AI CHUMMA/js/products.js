// Product Data Structure
const products = [
    {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        category: "Electronics",
        price: 79.99,
        rating: 4.5,
        reviews: 128,
        image: "https://via.placeholder.com/400x400?text=Headphones",
        description: "Premium wireless headphones with noise cancellation, 30-hour battery life, and superior sound quality. Perfect for music lovers and professionals.",
        inStock: true,
        features: ["Noise Cancellation", "30hr Battery", "Bluetooth 5.0", "Comfortable Fit"]
    },
    {
        id: 2,
        name: "Smart Watch Pro",
        category: "Electronics",
        price: 249.99,
        rating: 4.7,
        reviews: 89,
        image: "https://via.placeholder.com/400x400?text=Smart+Watch",
        description: "Advanced smartwatch with health tracking, GPS, and smartphone connectivity. Monitor your fitness goals and stay connected on the go.",
        inStock: true,
        features: ["Health Tracking", "GPS", "Water Resistant", "7-Day Battery"]
    },
    {
        id: 3,
        name: "Classic Denim Jacket",
        category: "Clothing",
        price: 59.99,
        rating: 4.3,
        reviews: 156,
        image: "https://via.placeholder.com/400x400?text=Denim+Jacket",
        description: "Timeless denim jacket made from premium cotton. Perfect for casual wear, available in multiple sizes and colors.",
        inStock: true,
        features: ["100% Cotton", "Classic Fit", "Multiple Colors", "Machine Washable"]
    },
    {
        id: 4,
        name: "Running Shoes",
        category: "Footwear",
        price: 89.99,
        rating: 4.6,
        reviews: 203,
        image: "https://via.placeholder.com/400x400?text=Running+Shoes",
        description: "Lightweight running shoes with advanced cushioning technology. Designed for comfort and performance during your runs.",
        inStock: true,
        features: ["Lightweight", "Cushioned", "Breathable", "Durable"]
    },
    {
        id: 5,
        name: "Leather Backpack",
        category: "Accessories",
        price: 129.99,
        rating: 4.4,
        reviews: 94,
        image: "https://via.placeholder.com/400x400?text=Backpack",
        description: "Stylish leather backpack with multiple compartments. Perfect for work, travel, or everyday use.",
        inStock: true,
        features: ["Genuine Leather", "Multiple Pockets", "Laptop Compartment", "Adjustable Straps"]
    },
    {
        id: 6,
        name: "Wireless Mouse",
        category: "Electronics",
        price: 29.99,
        rating: 4.2,
        reviews: 167,
        image: "https://via.placeholder.com/400x400?text=Mouse",
        description: "Ergonomic wireless mouse with precision tracking. Long battery life and comfortable design for extended use.",
        inStock: true,
        features: ["Wireless", "Ergonomic", "Long Battery", "Precision Tracking"]
    },
    {
        id: 7,
        name: "Cotton T-Shirt Pack",
        category: "Clothing",
        price: 24.99,
        rating: 4.1,
        reviews: 245,
        image: "https://via.placeholder.com/400x400?text=T-Shirt",
        description: "Pack of 3 premium cotton t-shirts. Soft, comfortable, and available in various colors. Great value for money.",
        inStock: true,
        features: ["100% Cotton", "Pack of 3", "Multiple Colors", "Machine Washable"]
    },
    {
        id: 8,
        name: "Sunglasses",
        category: "Accessories",
        price: 49.99,
        rating: 4.5,
        reviews: 112,
        image: "https://via.placeholder.com/400x400?text=Sunglasses",
        description: "UV protection sunglasses with polarized lenses. Stylish design that protects your eyes from harmful rays.",
        inStock: true,
        features: ["UV Protection", "Polarized", "Stylish Design", "Lightweight"]
    },
    {
        id: 9,
        name: "Fitness Tracker",
        category: "Electronics",
        price: 69.99,
        rating: 4.3,
        reviews: 178,
        image: "https://via.placeholder.com/400x400?text=Fitness+Tracker",
        description: "Track your steps, heart rate, and sleep patterns. Water-resistant design perfect for active lifestyles.",
        inStock: true,
        features: ["Step Tracking", "Heart Rate", "Sleep Monitor", "Water Resistant"]
    },
    {
        id: 10,
        name: "Casual Sneakers",
        category: "Footwear",
        price: 64.99,
        rating: 4.4,
        reviews: 189,
        image: "https://via.placeholder.com/400x400?text=Sneakers",
        description: "Comfortable casual sneakers perfect for everyday wear. Classic design with modern comfort technology.",
        inStock: true,
        features: ["Comfortable", "Classic Design", "Durable", "Versatile"]
    },
    {
        id: 11,
        name: "Hooded Sweatshirt",
        category: "Clothing",
        price: 44.99,
        rating: 4.2,
        reviews: 134,
        image: "https://via.placeholder.com/400x400?text=Sweatshirt",
        description: "Warm and cozy hooded sweatshirt. Perfect for cool weather, made from soft, comfortable fabric.",
        inStock: true,
        features: ["Warm", "Comfortable", "Hooded", "Soft Fabric"]
    },
    {
        id: 12,
        name: "Leather Wallet",
        category: "Accessories",
        price: 34.99,
        rating: 4.6,
        reviews: 98,
        image: "https://via.placeholder.com/400x400?text=Wallet",
        description: "Slim leather wallet with multiple card slots and cash compartment. Premium quality and elegant design.",
        inStock: true,
        features: ["Genuine Leather", "Slim Design", "Multiple Slots", "RFID Protection"]
    }
];

// Get all unique categories
function getCategories() {
    const categories = [...new Set(products.map(product => product.category))];
    return categories;
}

// Get product by ID
function getProductById(id) {
    return products.find(product => product.id === parseInt(id));
}

// Get products by category
function getProductsByCategory(category) {
    if (!category) return products;
    return products.filter(product => product.category === category);
}

// Search products
function searchProducts(query) {
    if (!query) return products;
    const lowerQuery = query.toLowerCase();
    return products.filter(product => 
        product.name.toLowerCase().includes(lowerQuery) ||
        product.category.toLowerCase().includes(lowerQuery) ||
        product.description.toLowerCase().includes(lowerQuery)
    );
}

// Filter products
function filterProducts(filters) {
    let filtered = [...products];

    // Category filter
    if (filters.categories && filters.categories.length > 0) {
        filtered = filtered.filter(product => 
            filters.categories.includes(product.category)
        );
    }

    // Price filter
    if (filters.maxPrice) {
        filtered = filtered.filter(product => product.price <= filters.maxPrice);
    }

    // Rating filter
    if (filters.minRating) {
        filtered = filtered.filter(product => product.rating >= filters.minRating);
    }

    // Search filter
    if (filters.search) {
        filtered = searchProducts(filters.search);
        // Apply other filters to search results
        if (filters.categories && filters.categories.length > 0) {
            filtered = filtered.filter(product => 
                filters.categories.includes(product.category)
            );
        }
        if (filters.maxPrice) {
            filtered = filtered.filter(product => product.price <= filters.maxPrice);
        }
        if (filters.minRating) {
            filtered = filtered.filter(product => product.rating >= filters.minRating);
        }
    }

    return filtered;
}

// Sort products
function sortProducts(products, sortBy) {
    const sorted = [...products];
    
    switch(sortBy) {
        case 'price-low':
            return sorted.sort((a, b) => a.price - b.price);
        case 'price-high':
            return sorted.sort((a, b) => b.price - a.price);
        case 'name-asc':
            return sorted.sort((a, b) => a.name.localeCompare(b.name));
        case 'name-desc':
            return sorted.sort((a, b) => b.name.localeCompare(a.name));
        case 'rating':
            return sorted.sort((a, b) => b.rating - a.rating);
        default:
            return sorted;
    }
}

// Get related products (same category, different product)
function getRelatedProducts(productId, limit = 4) {
    const product = getProductById(productId);
    if (!product) return [];
    
    return products
        .filter(p => p.category === product.category && p.id !== product.id)
        .slice(0, limit);
}

// Get featured products (top rated)
function getFeaturedProducts(limit = 6) {
    return [...products]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, limit);
}

// Generate star rating HTML
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let starsHTML = '';
    
    for (let i = 0; i < fullStars; i++) {
        starsHTML += '★';
    }
    
    if (hasHalfStar) {
        starsHTML += '½';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        starsHTML += '☆';
    }
    
    return starsHTML;
}

// Format price
function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

