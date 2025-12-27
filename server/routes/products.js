const express = require('express');
const router = express.Router();

const products = [
    // Electronics
    {
        id: 1,
        name: "Premium Wireless Headphones",
        price: 299.99,
        category: "Electronics",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
        description: "Experience crystal clear sound with our premium noise-cancelling headphones."
    },
    {
        id: 6,
        name: "Smart Assistant Speaker",
        price: 99.00,
        category: "Electronics",
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1589492477829-5e65395b66cc?w=800&q=80",
        description: "Control your home with voice commands using our smart speaker."
    },
    {
        id: 7,
        name: "4K Ultra HD Monitor",
        price: 499.00,
        category: "Electronics",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80",
        description: "Stunning visuals for your creative work and entertainment."
    },
    {
        id: 8,
        name: "Professional Camera Lens",
        price: 899.00,
        category: "Electronics",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1617005082133-548c4dd27f35?w=800&q=80",
        description: "Capture every moment in perfect detail."
    },

    // Accessories
    {
        id: 2,
        name: "Minimalist Smart Watch",
        price: 199.50,
        category: "Accessories",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
        description: "Stay connected in style with our sleek, modern smart watch."
    },
    {
        id: 4,
        name: "Designer Sunglasses",
        price: 150.00,
        category: "Accessories",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80",
        description: "Protect your eyes with these stylish, high-quality sunglasses."
    },
    {
        id: 9,
        name: "Leather Weekend Bag",
        price: 245.00,
        category: "Accessories",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
        description: "The perfect companion for your short getaways."
    },
    {
        id: 10,
        name: "Slim Bi-Fold Wallet",
        price: 45.00,
        category: "Accessories",
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1627123424574-18bd75f3194c?w=800&q=80",
        description: "Keep your cards organized in this premium leather wallet."
    },

    // Fashion
    {
        id: 3,
        name: "Organic Cotton T-Shirt",
        price: 35.00,
        category: "Fashion",
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
        description: "Soft, breathable, and sustainably made organic cotton t-shirt."
    },
    {
        id: 11,
        name: "Classic Denim Jacket",
        price: 89.99,
        category: "Fashion",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=800&q=80",
        description: "A timeless staple for every wardrobe."
    },
    {
        id: 12,
        name: "Running Sneakers",
        price: 120.00,
        category: "Fashion",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
        description: "Engineered for speed and comfort."
    },
    {
        id: 13,
        name: "Knitted Wool Scarf",
        price: 45.00,
        category: "Fashion",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1520903920248-0c653374ea94?w=800&q=80",
        description: "Keep warm with this ultra-soft wool scarf."
    },

    // Home & Living
    {
        id: 5,
        name: "Ergonomic Office Chair",
        price: 450.00,
        category: "Home",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=800&q=80",
        description: "Work in comfort with our top-rated ergonomic office chair."
    },
    {
        id: 14,
        name: "Ceramic Plant Pot",
        price: 24.99,
        category: "Home",
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&q=80",
        description: "Minimalist design to showcase your indoor plants."
    },
    {
        id: 15,
        name: "Modern Floor Lamp",
        price: 129.00,
        category: "Home",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1507473888900-52e1adad54cd?w=800&q=80",
        description: "Lighting that adds character to any room."
    },
    {
        id: 16,
        name: "Scented Soy Candle",
        price: 18.00,
        category: "Home",
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1602825266986-9593d9225f1d?w=800&q=80",
        description: "Relax with the soothing scent of lavender and vanilla."
    }
];

router.get('/', (req, res) => {
    const category = req.query.category;
    if (category) {
        const filtered = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
        return res.json(filtered);
    }
    res.json(products);
});

router.get('/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) return res.status(404).send('Product not found');
    res.json(product);
});

module.exports = router;
