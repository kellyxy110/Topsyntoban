/**
 * TOPSYNTOBAN VENTURE - PRODUCTS DATA
 * CEO: Tope Oyedele
 *
 * This file contains all product data and weekly model showcase information.
 * Images are from Unsplash (free to use) - Replace with your own images later
 */

// ==========================================
// WEEKLY MODEL SHOWCASE DATA
// ==========================================
const weeklyShowcase = {
    weekStartDate: '2024-12-16',
    weekEndDate: '2024-12-22',
    modelDescription: 'Elegance Redefined',
    modelImages: [
        {
            url: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1200&h=800&fit=crop',
            caption: 'Elegance Redefined',
            alt: 'Weekly Model Showcase - Elegance'
        },
        {
            url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200&h=800&fit=crop',
            caption: 'Comfort Meets Style',
            alt: 'Weekly Model Showcase - Comfort'
        },
        {
            url: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1200&h=800&fit=crop',
            caption: 'Confidence in Every Step',
            alt: 'Weekly Model Showcase - Confidence'
        }
    ],
    featuredProductIds: [1, 2, 5, 7, 10, 15]
};

// ==========================================
// PRODUCT DATABASE WITH ONLINE IMAGES
// ==========================================
const productsData = [
    // PERFUMES
    {
        id: 1,
        name: 'Luxury Eau de Parfum',
        category: 'perfumes',
        gender: 'unisex',
        price: 15000,
        image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&h=800&fit=crop',
        images: ['https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&h=800&fit=crop'],
        description: 'A captivating fragrance that combines floral and woody notes for an unforgettable scent experience. Perfect for any occasion, this luxury perfume lasts all day.',
        rating: 4.5,
        reviews: 24,
        inStock: true,
        featured: true,
        variants: [
            { name: '50ml', price: 15000 },
            { name: '100ml', price: 25000 }
        ],
        ingredients: 'Alcohol Denat., Parfum, Aqua, Limonene, Linalool, Citronellol',
        careInstructions: 'Store in a cool, dry place away from direct sunlight. For external use only.'
    },
    {
        id: 2,
        name: 'Oriental Musk Perfume',
        category: 'perfumes',
        gender: 'women',
        price: 12000,
        image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&h=800&fit=crop',
        images: ['https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&h=800&fit=crop'],
        description: 'Exotic oriental fragrance with rich musk undertones. A sensual and sophisticated scent for the modern woman.',
        rating: 5,
        reviews: 18,
        inStock: true,
        featured: true,
        variants: [
            { name: '50ml', price: 12000 },
            { name: '100ml', price: 20000 }
        ]
    },
    {
        id: 3,
        name: 'Fresh Citrus Cologne',
        category: 'perfumes',
        gender: 'men',
        price: 10000,
        image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&h=800&fit=crop',
        images: ['https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&h=800&fit=crop'],
        description: 'Refreshing citrus notes perfect for daily wear. Light and invigorating fragrance for men.',
        rating: 4,
        reviews: 15,
        inStock: true,
        featured: false,
        variants: [
            { name: '50ml', price: 10000 },
            { name: '100ml', price: 17000 }
        ]
    },

    // COSMETICS
    {
        id: 4,
        name: 'Luxury Foundation Set',
        category: 'cosmetics',
        gender: 'women',
        price: 8000,
        image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop',
        images: ['https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop'],
        description: 'Complete foundation set with multiple shades for perfect skin tone matching. Long-lasting and natural finish.',
        rating: 4.5,
        reviews: 32,
        inStock: true,
        featured: true,
        variants: [
            { name: 'Light', price: 8000 },
            { name: 'Medium', price: 8000 },
            { name: 'Dark', price: 8000 }
        ]
    },
    {
        id: 5,
        name: 'Premium Lipstick Collection',
        category: 'cosmetics',
        gender: 'women',
        price: 5000,
        image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800&h=800&fit=crop',
        images: ['https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800&h=800&fit=crop'],
        description: 'Vibrant, long-lasting lipstick in stunning colors. Moisturizing formula that keeps lips soft and beautiful.',
        rating: 5,
        reviews: 45,
        inStock: true,
        featured: true,
        variants: [
            { name: 'Red Passion', price: 5000 },
            { name: 'Pink Blush', price: 5000 },
            { name: 'Nude Elegance', price: 5000 },
            { name: 'Berry Wine', price: 5000 }
        ]
    },

    // UNDIES (UNDERWEAR)
    {
        id: 6,
        name: 'Cotton Comfort Briefs',
        category: 'undies',
        gender: 'men',
        price: 2500,
        image: 'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=800&h=800&fit=crop',
        images: ['https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=800&h=800&fit=crop'],
        description: 'Premium cotton briefs designed for maximum comfort. Breathable fabric perfect for daily wear.',
        rating: 4.5,
        reviews: 28,
        inStock: true,
        featured: false,
        sizes: ['S', 'M', 'L', 'XL', 'XXL']
    },
    {
        id: 7,
        name: 'Lace Comfort Panties',
        category: 'undies',
        gender: 'women',
        price: 3000,
        image: 'https://images.unsplash.com/photo-1617331721458-bd3bd3f9c7f8?w=800&h=800&fit=crop',
        images: ['https://images.unsplash.com/photo-1617331721458-bd3bd3f9c7f8?w=800&h=800&fit=crop'],
        description: 'Elegant lace design with comfortable cotton lining. Perfect blend of style and comfort.',
        rating: 5,
        reviews: 36,
        inStock: true,
        featured: true,
        sizes: ['S', 'M', 'L', 'XL']
    },
    {
        id: 8,
        name: 'Kids Fun Undies Pack',
        category: 'undies',
        gender: 'children',
        price: 4000,
        image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800&h=800&fit=crop',
        images: ['https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800&h=800&fit=crop'],
        description: 'Pack of 5 colorful cotton undies for children. Soft, comfortable, and durable. Fun designs kids love!',
        rating: 4.5,
        reviews: 20,
        inStock: true,
        featured: false,
        sizes: ['2-4 years', '5-7 years', '8-10 years', '11-13 years']
    },

    // VESTS
    {
        id: 9,
        name: 'Classic White Vest',
        category: 'vests',
        gender: 'men',
        price: 3500,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=800&fit=crop',
        images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=800&fit=crop'],
        description: 'Premium cotton vest in classic white. Perfect base layer for any outfit. Comfortable and breathable.',
        rating: 4,
        reviews: 22,
        inStock: true,
        featured: true,
        sizes: ['S', 'M', 'L', 'XL', 'XXL']
    },
    {
        id: 10,
        name: 'Ladies Tank Top Vest',
        category: 'vests',
        gender: 'women',
        price: 3000,
        image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&h=800&fit=crop',
        images: ['https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&h=800&fit=crop'],
        description: 'Stylish and comfortable tank top vest. Available in multiple colors. Perfect for layering or solo wear.',
        rating: 4.5,
        reviews: 30,
        inStock: true,
        featured: true,
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['White', 'Black', 'Grey', 'Navy', 'Pink']
    },

    // ROUND NECKS
    {
        id: 11,
        name: 'Premium Round Neck Shirt',
        category: 'round-necks',
        gender: 'men',
        price: 4500,
        image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=800&h=800&fit=crop',
        images: ['https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=800&h=800&fit=crop'],
        description: 'Quality cotton round neck shirt. Versatile and comfortable for casual and semi-formal occasions.',
        rating: 4.5,
        reviews: 27,
        inStock: true,
        featured: true,
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: ['White', 'Black', 'Grey', 'Navy', 'Red', 'Blue']
    },
    {
        id: 12,
        name: 'Ladies Fitted Round Neck',
        category: 'round-necks',
        gender: 'women',
        price: 4000,
        image: 'https://images.unsplash.com/photo-1554568218-0f1715e72254?w=800&h=800&fit=crop',
        images: ['https://images.unsplash.com/photo-1554568218-0f1715e72254?w=800&h=800&fit=crop'],
        description: 'Flattering fitted round neck shirt. Soft fabric with excellent shape retention. Essential wardrobe piece.',
        rating: 5,
        reviews: 40,
        inStock: true,
        featured: true,
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['White', 'Black', 'Red', 'Pink', 'Purple', 'Teal']
    },

    // LINGERIES
    {
        id: 13,
        name: 'Luxury Lace Bra Set',
        category: 'lingeries',
        gender: 'women',
        price: 6500,
        image: 'https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=800&h=800&fit=crop',
        images: ['https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=800&h=800&fit=crop'],
        description: 'Exquisite lace bra and panty set. Comfortable underwire support with elegant design. Perfect for special occasions.',
        rating: 5,
        reviews: 35,
        inStock: true,
        featured: true,
        sizes: ['32A', '32B', '34A', '34B', '34C', '36B', '36C', '38B', '38C']
    },
    {
        id: 14,
        name: 'Satin Nightwear Set',
        category: 'lingeries',
        gender: 'women',
        price: 8000,
        image: 'https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=800&h=800&fit=crop',
        images: ['https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=800&h=800&fit=crop'],
        description: 'Luxurious satin nightwear set. Includes matching robe. Elegant and comfortable for a perfect night\'s sleep.',
        rating: 4.5,
        reviews: 28,
        inStock: true,
        featured: false,
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Black', 'Red', 'Navy', 'Champagne']
    },

    // TIGHTS
    {
        id: 15,
        name: 'Compression Sport Tights',
        category: 'tights',
        gender: 'women',
        price: 5500,
        image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800&h=800&fit=crop',
        images: ['https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800&h=800&fit=crop'],
        description: 'High-performance compression tights. Perfect for workouts and active lifestyle. Moisture-wicking fabric.',
        rating: 4.5,
        reviews: 33,
        inStock: true,
        featured: true,
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Black', 'Grey', 'Navy', 'Purple']
    },
    {
        id: 16,
        name: 'Thermal Winter Tights',
        category: 'tights',
        gender: 'women',
        price: 4500,
        image: 'https://images.unsplash.com/photo-1548123378-bde4eca81d2d?w=800&h=800&fit=crop',
        images: ['https://images.unsplash.com/photo-1548123378-bde4eca81d2d?w=800&h=800&fit=crop'],
        description: 'Warm thermal tights for cold weather. Soft fleece lining provides excellent insulation while maintaining style.',
        rating: 4,
        reviews: 18,
        inStock: true,
        featured: false,
        sizes: ['S', 'M', 'L', 'XL']
    },

    // LEGGINGS
    {
        id: 17,
        name: 'High-Waist Yoga Leggings',
        category: 'leggings',
        gender: 'women',
        price: 6000,
        image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=800&h=800&fit=crop',
        images: ['https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=800&h=800&fit=crop'],
        description: 'Premium high-waist yoga leggings with tummy control. Four-way stretch fabric for maximum flexibility.',
        rating: 5,
        reviews: 42,
        inStock: true,
        featured: true,
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Black', 'Grey', 'Navy', 'Purple', 'Teal']
    },
    {
        id: 18,
        name: 'Kids Active Leggings',
        category: 'leggings',
        gender: 'children',
        price: 3500,
        image: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=800&h=800&fit=crop',
        images: ['https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=800&h=800&fit=crop'],
        description: 'Comfortable and durable leggings for active kids. Stretchy fabric allows freedom of movement. Fun colors!',
        rating: 4.5,
        reviews: 25,
        inStock: true,
        featured: false,
        sizes: ['2-4 years', '5-7 years', '8-10 years', '11-13 years'],
        colors: ['Black', 'Pink', 'Purple', 'Blue']
    },
    {
        id: 19,
        name: 'Faux Leather Leggings',
        category: 'leggings',
        gender: 'women',
        price: 7500,
        image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&h=800&fit=crop',
        images: ['https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&h=800&fit=crop'],
        description: 'Stylish faux leather leggings. Perfect for going out or dressing up casual outfits. Comfortable stretch fabric.',
        rating: 4.5,
        reviews: 31,
        inStock: true,
        featured: true,
        sizes: ['S', 'M', 'L', 'XL']
    },
    {
        id: 20,
        name: 'Classic Cotton Leggings',
        category: 'leggings',
        gender: 'women',
        price: 4000,
        image: 'https://images.unsplash.com/photo-1475180098004-ca77a66827be?w=800&h=800&fit=crop',
        images: ['https://images.unsplash.com/photo-1475180098004-ca77a66827be?w=800&h=800&fit=crop'],
        description: 'Everyday cotton leggings. Soft, breathable, and versatile. Essential for any wardrobe. Available in many colors.',
        rating: 4,
        reviews: 38,
        inStock: true,
        featured: false,
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        colors: ['Black', 'Grey', 'Navy', 'White', 'Brown', 'Olive']
    }
];

// ==========================================
// HELPER FUNCTIONS
// ==========================================

function getAllCategories() {
    return [...new Set(productsData.map(product => product.category))];
}

function getProductsByCategory(category) {
    return productsData.filter(product => product.category === category);
}

function getProductsByGender(gender) {
    return productsData.filter(product => product.gender === gender);
}

function getFeaturedProducts() {
    return productsData.filter(product => product.featured === true);
}

function getProductById(id) {
    return productsData.find(product => product.id === parseInt(id));
}

function getWeeklyFeaturedProducts() {
    return productsData.filter(product =>
        weeklyShowcase.featuredProductIds.includes(product.id)
    );
}

function searchProducts(query) {
    const lowerQuery = query.toLowerCase();
    return productsData.filter(product =>
        product.name.toLowerCase().includes(lowerQuery) ||
        product.description.toLowerCase().includes(lowerQuery) ||
        product.category.toLowerCase().includes(lowerQuery)
    );
}

function filterProducts(filters) {
    let filtered = productsData;

    if (filters.category && filters.category !== 'all') {
        filtered = filtered.filter(p => p.category === filters.category);
    }
    if (filters.gender && filters.gender !== 'all') {
        filtered = filtered.filter(p => p.gender === filters.gender);
    }
    if (filters.minPrice !== undefined) {
        filtered = filtered.filter(p => p.price >= filters.minPrice);
    }
    if (filters.maxPrice !== undefined) {
        filtered = filtered.filter(p => p.price <= filters.maxPrice);
    }
    if (filters.inStock) {
        filtered = filtered.filter(p => p.inStock === true);
    }
    return filtered;
}

function sortProducts(products, sortBy) {
    const sorted = [...products];
    switch(sortBy) {
        case 'price-low': return sorted.sort((a, b) => a.price - b.price);
        case 'price-high': return sorted.sort((a, b) => b.price - a.price);
        case 'name-asc': return sorted.sort((a, b) => a.name.localeCompare(b.name));
        case 'name-desc': return sorted.sort((a, b) => b.name.localeCompare(a.name));
        case 'rating': return sorted.sort((a, b) => b.rating - a.rating);
        case 'newest': return sorted.sort((a, b) => b.id - a.id);
        default: return sorted;
    }
}

function formatPrice(price) {
    return '₦' + price.toLocaleString('en-NG');
}

function generateStarRating(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const emptyStars = 5 - Math.ceil(rating);
    let html = '';
    for (let i = 0; i < fullStars; i++) html += '<i class="fas fa-star"></i>';
    if (hasHalfStar) html += '<i class="fas fa-star-half-alt"></i>';
    for (let i = 0; i < emptyStars; i++) html += '<i class="far fa-star"></i>';
    return html;
}
