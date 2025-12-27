package com.luxemarket.productservice;

import com.luxemarket.productservice.model.Product;
import com.luxemarket.productservice.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.Random;

@Component
public class DataLoader implements CommandLineRunner {

    private final ProductRepository productRepository;
    private final Random random = new Random();

    public DataLoader(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        System.out.println("DataLoader: Checking if data seeding is needed...");
        if (productRepository.count() < 1) {
            System.out.println("DataLoader: Seeding 200 products...");
            String[] categories = {
                    "Electronics", "Fashion", "Home", "Sports", "Beauty",
                    "Automotive", "Books", "Toys", "Tools", "Health"
            };

            String[] adjectives = { "Premium", "Luxury", "Modern", "Classic", "Smart", "Eco-friendly", "Durable",
                    "Compact", "Professional", "Ultimate" };

            // Map categories to specific nouns and images for realism
            for (String category : categories) {
                String[] nouns;
                String[] images;

                switch (category) {
                    case "Electronics":
                        nouns = new String[] { "Headphones", "Smartphone", "Laptop", "Monitor", "Camera", "Speaker",
                                "Tablet", "Smartwatch", "Drone", "Console" };
                        images = new String[] {
                                "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800",
                                "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=800",
                                "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=800"
                        };
                        break;
                    case "Fashion":
                        nouns = new String[] { "T-Shirt", "Jacket", "Jeans", "Sneakers", "Dress", "Scarf", "Sunglasses",
                                "Bag", "Watch", "Hat" };
                        images = new String[] {
                                "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=800",
                                "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800",
                                "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=800"
                        };
                        break;
                    case "Home":
                        nouns = new String[] { "Sofa", "Lamp", "Chair", "Table", "Vase", "Rug", "Curtains", "Candle",
                                "Clock", "Planter" };
                        images = new String[] {
                                "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800",
                                "https://images.unsplash.com/photo-1507473888900-52e1adad54cd?auto=format&fit=crop&q=80&w=800",
                                "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=800"
                        };
                        break;
                    case "Sports":
                        nouns = new String[] { "Yoga Mat", "Dumbbells", "Running Shoes", "Bicycle", "Tennis Racket",
                                "Football", "Surfboard", "Backpack", "Water Bottle", "Gloves" };
                        images = new String[] {
                                "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800",
                                "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&q=80&w=800",
                                "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=800"
                        };
                        break;
                    default:
                        nouns = new String[] { "Item", "Product", "Device", "Tool", "Accessory", "Kit", "Set", "Bundle",
                                "Pack", "Collection" };
                        images = new String[] {
                                "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800",
                                "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800"
                        };
                        break;
                }

                // Generate 20 products per category
                for (int i = 0; i < 20; i++) {
                    String adj = adjectives[random.nextInt(adjectives.length)];
                    String noun = nouns[random.nextInt(nouns.length)];
                    String name = adj + " " + noun + " " + (i + 1);

                    Product product = Product.builder()
                            .name(name)
                            .description("Try our " + name + ". It represents the pinnacle of " + category.toLowerCase()
                                    + " innovation.")
                            .price(BigDecimal.valueOf(10 + random.nextInt(500)))
                            .imageUrl(images[random.nextInt(images.length)])
                            .category(category)
                            .rating(3.0 + (random.nextDouble() * 2.0)) // 3.0 to 5.0
                            .isNew(random.nextBoolean())
                            .discount(random.nextInt(5) == 0 ? 10 + random.nextInt(40) : 0) // 20% chance of discount
                            .build();

                    productRepository.save(product);
                }
            }
        }
    }
}
