// Mock Database using localStorage to simulate backend functionality

export interface User {
  user_id: number;
  name: string;
  email: string;
  phone: string;
  password: string; // In production, this would be hashed
  isAdmin?: boolean;
}

export interface Bike {
  bike_id: number;
  bike_name: string;
  model: string;
  price_per_day: number;
  image: string;
  availability: boolean;
  description?: string;
  category?: string;
}

export interface Booking {
  booking_id: number;
  user_id: number;
  bike_id: number;
  start_date: string;
  end_date: string;
  total_amount: number;
  created_at: string;
}

// Initialize default data
const defaultBikes: Bike[] = [
  {
    bike_id: 1,
    bike_name: "Yamaha R15",
    model: "V4",
    price_per_day: 50,
    image: "https://images.unsplash.com/photo-1738575258824-a4e030cbd31e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydCUyMG1vdG9yY3ljbGUlMjByZW50YWx8ZW58MXx8fHwxNzcyNTU3OTMyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    availability: true,
    description: "High-performance sport bike with excellent handling",
    category: "Sport",
  },
  {
    bike_id: 2,
    bike_name: "Royal Enfield Classic",
    model: "350",
    price_per_day: 40,
    image: "https://images.unsplash.com/photo-1675868934032-0607db7734dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcnVpc2VyJTIwbW90b3JjeWNsZSUyMGhpZ2h3YXl8ZW58MXx8fHwxNzcyNTU3OTMzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    availability: true,
    description: "Iconic cruiser perfect for long rides",
    category: "Cruiser",
  },
  {
    bike_id: 3,
    bike_name: "Honda Activa",
    model: "6G",
    price_per_day: 25,
    image: "https://images.unsplash.com/photo-1583322319396-08178ea4f8b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpYyUyMHNjb290ZXIlMjBtb2Rlcm58ZW58MXx8fHwxNzcyNTAzODU1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    availability: true,
    description: "Efficient and comfortable scooter for city rides",
    category: "Scooter",
  },
  {
    bike_id: 4,
    bike_name: "KTM Adventure",
    model: "390",
    price_per_day: 65,
    image: "https://images.unsplash.com/photo-1767652784202-214920d12a85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZHZlbnR1cmUlMjBtb3RvcmN5Y2xlJTIwdG91cmluZ3xlbnwxfHx8fDE3NzI1NTc5MzR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    availability: true,
    description: "Adventure-ready bike for all terrains",
    category: "Adventure",
  },
  {
    bike_id: 5,
    bike_name: "Bajaj Pulsar",
    model: "NS200",
    price_per_day: 35,
    image: "https://images.unsplash.com/photo-1659027790911-39a13c34068a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMGJpa2UlMjBjaXR5fGVufDF8fHx8MTc3MjU1NzkzNHww&ixlib=rb-4.1.0&q=80&w=1080",
    availability: false,
    description: "Powerful and stylish urban bike",
    category: "Sport",
  },
  {
    bike_id: 6,
    bike_name: "Harley Davidson",
    model: "Street 750",
    price_per_day: 100,
    image: "https://images.unsplash.com/photo-1565625078391-42a8daecf4bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwbW90b3JjeWNsZSUyMGNsYXNzaWN8ZW58MXx8fHwxNzcyNTU3OTM1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    availability: true,
    description: "Premium cruiser with legendary style",
    category: "Cruiser",
  },
];

const defaultAdmin: User = {
  user_id: 1,
  name: "Admin",
  email: "admin@speedride.com",
  phone: "1234567890",
  password: "admin123", // In production, this would be hashed
  isAdmin: true,
};

// Database helper functions
class MockDatabase {
  // Users
  static getUsers(): User[] {
    const users = localStorage.getItem("users");
    if (!users) {
      // Initialize with default admin
      this.saveUsers([defaultAdmin]);
      return [defaultAdmin];
    }
    return JSON.parse(users);
  }

  static saveUsers(users: User[]): void {
    localStorage.setItem("users", JSON.stringify(users));
  }

  static addUser(user: Omit<User, "user_id">): User {
    const users = this.getUsers();
    const newUser = {
      ...user,
      user_id: users.length > 0 ? Math.max(...users.map((u) => u.user_id)) + 1 : 1,
    };
    users.push(newUser);
    this.saveUsers(users);
    return newUser;
  }

  static getUserByEmail(email: string): User | undefined {
    return this.getUsers().find((u) => u.email === email);
  }

  static authenticateUser(email: string, password: string): User | null {
    const user = this.getUserByEmail(email);
    if (user && user.password === password) {
      return user;
    }
    return null;
  }

  // Bikes
  static getBikes(): Bike[] {
    const bikes = localStorage.getItem("bikes");
    if (!bikes) {
      this.saveBikes(defaultBikes);
      return defaultBikes;
    }
    return JSON.parse(bikes);
  }

  static saveBikes(bikes: Bike[]): void {
    localStorage.setItem("bikes", JSON.stringify(bikes));
  }

  static getBikeById(id: number): Bike | undefined {
    return this.getBikes().find((b) => b.bike_id === id);
  }

  static addBike(bike: Omit<Bike, "bike_id">): Bike {
    const bikes = this.getBikes();
    const newBike = {
      ...bike,
      bike_id: bikes.length > 0 ? Math.max(...bikes.map((b) => b.bike_id)) + 1 : 1,
    };
    bikes.push(newBike);
    this.saveBikes(bikes);
    return newBike;
  }

  static updateBike(id: number, updates: Partial<Bike>): boolean {
    const bikes = this.getBikes();
    const index = bikes.findIndex((b) => b.bike_id === id);
    if (index !== -1) {
      bikes[index] = { ...bikes[index], ...updates };
      this.saveBikes(bikes);
      return true;
    }
    return false;
  }

  static deleteBike(id: number): boolean {
    const bikes = this.getBikes();
    const filtered = bikes.filter((b) => b.bike_id !== id);
    if (filtered.length < bikes.length) {
      this.saveBikes(filtered);
      return true;
    }
    return false;
  }

  // Bookings
  static getBookings(): Booking[] {
    const bookings = localStorage.getItem("bookings");
    return bookings ? JSON.parse(bookings) : [];
  }

  static saveBookings(bookings: Booking[]): void {
    localStorage.setItem("bookings", JSON.stringify(bookings));
  }

  static addBooking(booking: Omit<Booking, "booking_id" | "created_at">): Booking {
    const bookings = this.getBookings();
    const newBooking = {
      ...booking,
      booking_id: bookings.length > 0 ? Math.max(...bookings.map((b) => b.booking_id)) + 1 : 1,
      created_at: new Date().toISOString(),
    };
    bookings.push(newBooking);
    this.saveBookings(bookings);
    
    // Update bike availability
    this.updateBike(booking.bike_id, { availability: false });
    
    return newBooking;
  }

  static getBookingsByUserId(userId: number): Booking[] {
    return this.getBookings().filter((b) => b.user_id === userId);
  }

  // Session Management
  static setCurrentUser(user: User): void {
    localStorage.setItem("currentUser", JSON.stringify(user));
  }

  static getCurrentUser(): User | null {
    const user = localStorage.getItem("currentUser");
    return user ? JSON.parse(user) : null;
  }

  static logout(): void {
    localStorage.removeItem("currentUser");
  }

  static isLoggedIn(): boolean {
    return this.getCurrentUser() !== null;
  }

  static isAdmin(): boolean {
    const user = this.getCurrentUser();
    return user?.isAdmin === true;
  }
}

export default MockDatabase;
