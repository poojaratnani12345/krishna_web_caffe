import { type User, type InsertUser, type Booking, type InsertBooking, type MenuItem, type InsertMenuItem, type NewsletterSubscription, type InsertNewsletterSubscription, type Review } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createBooking(booking: InsertBooking): Promise<Booking>;
  getBookings(): Promise<Booking[]>;
  getBooking(id: string): Promise<Booking | undefined>;
  
  getMenuItems(): Promise<MenuItem[]>;
  getMenuItemsByCategory(category: string): Promise<MenuItem[]>;
  
  createNewsletterSubscription(subscription: InsertNewsletterSubscription): Promise<NewsletterSubscription>;
  getNewsletterSubscriptions(): Promise<NewsletterSubscription[]>;
  
  getReviews(): Promise<Review[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private bookings: Map<string, Booking>;
  private menuItems: Map<string, MenuItem>;
  private newsletterSubscriptions: Map<string, NewsletterSubscription>;
  private reviews: Map<string, Review>;

  constructor() {
    this.users = new Map();
    this.bookings = new Map();
    this.menuItems = new Map();
    this.newsletterSubscriptions = new Map();
    this.reviews = new Map();
    
    this.seedData();
  }

  private seedData() {
    // Seed menu items
    const menuItems: Omit<MenuItem, 'id'>[] = [
      // Coffee
      {
        name: "Signature Espresso",
        description: "Rich, bold, and perfectly extracted from premium beans",
        price: "120",
        category: "coffee",
        image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
      },
      {
        name: "Classic Cappuccino",
        description: "Creamy milk foam art on our signature espresso blend",
        price: "150",
        category: "coffee",
        image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
      },
      {
        name: "Cold Brew Delight",
        description: "Smooth, refreshing cold brew steeped for 12 hours",
        price: "180",
        category: "coffee",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
      },
      {
        name: "Vanilla Latte",
        description: "Smooth espresso with steamed milk and vanilla syrup",
        price: "160",
        category: "coffee",
        image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
      },
      {
        name: "Chocolate Mocha",
        description: "Rich chocolate meets perfect espresso harmony",
        price: "170",
        category: "coffee",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
      },
      {
        name: "Krishna Special",
        description: "Our signature blend with cardamom and rose essence",
        price: "200",
        category: "coffee",
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
      },
      // Snacks
      {
        name: "Butter Croissant",
        description: "Flaky, buttery pastry baked fresh daily",
        price: "80",
        category: "snacks",
        image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
      },
      {
        name: "Grilled Sandwich",
        description: "Perfectly grilled with fresh vegetables and cheese",
        price: "140",
        category: "snacks",
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
      },
      {
        name: "Blueberry Muffin",
        description: "Moist muffin packed with fresh blueberries",
        price: "90",
        category: "snacks",
        image: "https://images.unsplash.com/photo-1587668178277-295251f900ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
      },
      // Desserts
      {
        name: "Classic Tiramisu",
        description: "Coffee-soaked ladyfingers with mascarpone cream",
        price: "220",
        category: "desserts",
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
      },
      {
        name: "New York Cheesecake",
        description: "Rich and creamy with berry compote",
        price: "180",
        category: "desserts",
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
      },
      {
        name: "Chocolate Lava Cake",
        description: "Warm chocolate cake with molten center",
        price: "160",
        category: "desserts",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
      }
    ];

    menuItems.forEach(item => {
      const id = randomUUID();
      this.menuItems.set(id, { ...item, id });
    });

    // Seed reviews
    const reviews: Omit<Review, 'id'>[] = [
      {
        name: "Priya Sharma",
        review: "Krishna Caffe has become my daily sanctuary. The atmosphere is perfect for both work and relaxation, and their signature blend is absolutely divine. The staff treats you like family!",
        rating: 5,
        role: "Regular Customer",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
      },
      {
        name: "Raj Patel",
        review: "The best coffee experience in the city! From the moment you walk in, you're greeted with the most amazing aroma. Their cold brew is phenomenal, and the pastries are fresh every day.",
        rating: 5,
        role: "Business Professional",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
      },
      {
        name: "Ananya Gupta",
        review: "As a coffee connoisseur, I can confidently say Krishna Caffe serves some of the finest coffee I've ever tasted. The attention to detail in every aspect is remarkable. Highly recommended!",
        rating: 5,
        role: "Food Blogger",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
      }
    ];

    reviews.forEach(review => {
      const id = randomUUID();
      this.reviews.set(id, { ...review, id });
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createBooking(insertBooking: InsertBooking): Promise<Booking> {
    const id = randomUUID();
    const booking: Booking = {
      ...insertBooking,
      id,
      createdAt: new Date()
    };
    this.bookings.set(id, booking);
    return booking;
  }

  async getBookings(): Promise<Booking[]> {
    return Array.from(this.bookings.values());
  }

  async getBooking(id: string): Promise<Booking | undefined> {
    return this.bookings.get(id);
  }

  async getMenuItems(): Promise<MenuItem[]> {
    return Array.from(this.menuItems.values());
  }

  async getMenuItemsByCategory(category: string): Promise<MenuItem[]> {
    return Array.from(this.menuItems.values()).filter(item => item.category === category);
  }

  async createNewsletterSubscription(insertSubscription: InsertNewsletterSubscription): Promise<NewsletterSubscription> {
    const id = randomUUID();
    const subscription: NewsletterSubscription = {
      ...insertSubscription,
      id,
      createdAt: new Date()
    };
    this.newsletterSubscriptions.set(id, subscription);
    return subscription;
  }

  async getNewsletterSubscriptions(): Promise<NewsletterSubscription[]> {
    return Array.from(this.newsletterSubscriptions.values());
  }

  async getReviews(): Promise<Review[]> {
    return Array.from(this.reviews.values());
  }
}

export const storage = new MemStorage();
