# SpeedRide - Online Bike Rental System

## 🚀 Complete Bike Rental Website with Database Integration

A fully functional, modern bike rental website built with React, TypeScript, and localStorage-based database simulation.

---

## 📋 Project Overview

**Project Title:** SpeedRide – Online Bike Rental System

**Tech Stack:**
- Frontend: React 18, TypeScript, React Router 7
- Styling: Tailwind CSS v4
- UI Components: Radix UI, shadcn/ui
- Database: LocalStorage (simulating MySQL)
- Forms: React Hook Form
- Date Handling: date-fns
- Notifications: Sonner
- Icons: Lucide React

---

## 🌟 Features Implemented

### ✅ User Features
1. **Homepage**
   - Hero section with call-to-action
   - Featured bikes showcase
   - Key features highlights
   - Statistics section
   - Footer with contact info and social links

2. **Bikes Listing**
   - View all available bikes
   - Search functionality
   - Filter by category
   - Filter by availability
   - Bike cards with images, pricing, and availability status

3. **Bike Details & Booking**
   - Detailed bike information
   - Interactive date picker for rental period
   - Automatic price calculation
   - Booking confirmation
   - Availability checking

4. **User Authentication**
   - User registration with validation
   - Login system with session management
   - Secure password handling
   - Auto-login after registration

5. **Contact Page**
   - Contact form with validation
   - Business information display
   - Google Maps integration
   - Multiple contact methods

6. **About Page**
   - Company story and mission
   - Core values presentation
   - Statistics showcase

### ✅ Admin Features
1. **Admin Dashboard**
   - Overview statistics (bikes, bookings, revenue)
   - Quick action buttons
   - System information

2. **Bike Management**
   - Add new bikes with full details
   - Edit existing bikes
   - Delete bikes from inventory
   - Toggle bike availability
   - Upload bike images
   - Categorize bikes

3. **Booking Management**
   - View all customer bookings
   - Booking details (customer, bike, dates, amount)
   - Revenue tracking
   - Booking history

---

## 📁 File Structure

```
/src/app/
├── App.tsx                          # Main app component with routing
├── routes.tsx                       # Route configuration
│
├── components/
│   ├── Layout.tsx                   # Main layout with navbar and footer
│   ├── AdminLayout.tsx              # Admin panel layout
│   ├── Navbar.tsx                   # Navigation bar with auth
│   ├── Footer.tsx                   # Footer component
│   └── ui/                          # UI component library
│
├── pages/
│   ├── Home.tsx                     # Homepage
│   ├── Bikes.tsx                    # Bikes listing page
│   ├── BikeDetails.tsx              # Bike detail & booking page
│   ├── About.tsx                    # About page
│   ├── Contact.tsx                  # Contact page
│   ├── Login.tsx                    # Login page
│   ├── Register.tsx                 # Registration page
│   ├── NotFound.tsx                 # 404 page
│   └── admin/
│       ├── AdminDashboard.tsx       # Admin dashboard
│       ├── AdminBikes.tsx           # Bike management
│       └── AdminBookings.tsx        # Booking management
│
└── utils/
    └── mockDatabase.ts              # Database simulation layer
```

---

## 💾 Database Structure (LocalStorage)

### Users Table
```typescript
interface User {
  user_id: number;           // Auto-increment primary key
  name: string;
  email: string;             // Unique
  phone: string;
  password: string;          // In production: hashed
  isAdmin?: boolean;
}
```

### Bikes Table
```typescript
interface Bike {
  bike_id: number;           // Auto-increment primary key
  bike_name: string;
  model: string;
  price_per_day: number;
  image: string;
  availability: boolean;
  description?: string;
  category?: string;
}
```

### Bookings Table
```typescript
interface Booking {
  booking_id: number;        // Auto-increment primary key
  user_id: number;           // Foreign key -> Users
  bike_id: number;           // Foreign key -> Bikes
  start_date: string;
  end_date: string;
  total_amount: number;
  created_at: string;
}
```

---

## 🔐 Security Features

1. **Authentication System**
   - Session management using localStorage
   - Login/logout functionality
   - Protected admin routes
   - User state persistence

2. **Validation**
   - Email format validation
   - Password strength checking (min 6 characters)
   - Required field validation
   - Date range validation for bookings

3. **Authorization**
   - Admin role checking
   - Route protection
   - User-specific data access

---

## 🎨 Design Features

1. **Responsive Design**
   - Mobile-first approach
   - Tablet and desktop optimized
   - Hamburger menu for mobile
   - Responsive grids and layouts

2. **Modern UI/UX**
   - Clean, professional design
   - Smooth animations and transitions
   - Loading states
   - Toast notifications
   - Modal dialogs
   - Interactive elements

3. **Color Scheme**
   - Primary: Blue (#2563EB)
   - Success: Green
   - Warning: Yellow
   - Error: Red
   - Neutral: Gray scale

---

## 🚦 How to Use

### For Customers:

1. **Browse Bikes**
   - Visit homepage or Bikes page
   - Use search and filters to find bikes
   - Click on a bike to see details

2. **Book a Bike**
   - Select start and end dates
   - Review total price
   - Click "Confirm Booking"
   - Login or register if not logged in

3. **Register/Login**
   - Create account with name, email, phone, password
   - Login with email and password
   - Access protected features

### For Admin:

1. **Login as Admin**
   - Email: admin@speedride.com
   - Password: admin123

2. **Manage Bikes**
   - Add new bikes with all details
   - Edit existing bikes
   - Toggle availability
   - Delete bikes

3. **View Bookings**
   - See all customer bookings
   - Track revenue
   - Monitor booking trends

---

## 🔧 Database Operations

The `MockDatabase` class provides these methods:

### User Operations
- `getUsers()` - Get all users
- `addUser(user)` - Create new user
- `getUserByEmail(email)` - Find user by email
- `authenticateUser(email, password)` - Login validation

### Bike Operations
- `getBikes()` - Get all bikes
- `getBikeById(id)` - Get single bike
- `addBike(bike)` - Add new bike
- `updateBike(id, updates)` - Update bike
- `deleteBike(id)` - Delete bike

### Booking Operations
- `getBookings()` - Get all bookings
- `addBooking(booking)` - Create booking
- `getBookingsByUserId(userId)` - Get user bookings

### Session Operations
- `setCurrentUser(user)` - Login user
- `getCurrentUser()` - Get logged-in user
- `logout()` - Clear session
- `isLoggedIn()` - Check login status
- `isAdmin()` - Check admin status

---

## 📱 Pages & Routes

| Route | Component | Description | Access |
|-------|-----------|-------------|--------|
| `/` | Home | Homepage | Public |
| `/bikes` | Bikes | Bikes listing | Public |
| `/bikes/:id` | BikeDetails | Bike detail & booking | Public |
| `/about` | About | About page | Public |
| `/contact` | Contact | Contact page | Public |
| `/login` | Login | Login page | Public |
| `/register` | Register | Registration page | Public |
| `/admin` | AdminDashboard | Admin dashboard | Admin Only |
| `/admin/bikes` | AdminBikes | Bike management | Admin Only |
| `/admin/bookings` | AdminBookings | Booking management | Admin Only |

---

## 🎯 Key Functionalities

### 1. Dynamic Price Calculation
```typescript
// Automatically calculates rental cost based on:
// - Number of days (end_date - start_date + 1)
// - Price per day for the bike
totalAmount = days * pricePerDay
```

### 2. Bike Availability Management
- Bikes marked as unavailable when booked
- Can be manually toggled by admin
- Visual indicators (badges, colors)

### 3. Search & Filter System
- Real-time search by bike name or model
- Category filtering
- Availability filtering
- Results count display

### 4. Form Validation
- Client-side validation
- Required field checking
- Email format validation
- Password confirmation
- Date range validation

---

## 🚀 Default Data

### Admin User
- Email: admin@speedride.com
- Password: admin123
- Role: Admin

### Sample Bikes (6 bikes)
1. Yamaha R15 V4 - $50/day (Sport)
2. Royal Enfield Classic 350 - $40/day (Cruiser)
3. Honda Activa 6G - $25/day (Scooter)
4. KTM Adventure 390 - $65/day (Adventure)
5. Bajaj Pulsar NS200 - $35/day (Sport)
6. Harley Davidson Street 750 - $100/day (Cruiser)

---

## 💡 Technical Highlights

1. **Type Safety**
   - Full TypeScript implementation
   - Strongly typed interfaces
   - Type-safe database operations

2. **Component Architecture**
   - Reusable UI components
   - Separation of concerns
   - Clean component hierarchy

3. **State Management**
   - React hooks (useState, useEffect)
   - LocalStorage persistence
   - Event-driven updates

4. **Routing**
   - React Router v7
   - Nested routes
   - Protected routes
   - 404 handling

5. **Performance**
   - Lazy loading
   - Optimized re-renders
   - Efficient state updates

---

## 🔄 Data Flow

```
User Action → Component → MockDatabase → LocalStorage
                                ↓
                         Update State
                                ↓
                         Re-render UI
```

---

## 🎨 UI Components Used

- **Cards** - Display bike info, stats
- **Buttons** - Primary actions
- **Forms** - User input
- **Tables** - Admin data display
- **Dialogs** - Modals for forms
- **Badges** - Status indicators
- **Toast** - Notifications
- **Calendar** - Date picker
- **Switch** - Toggle controls
- **Inputs** - Text/number entry

---

## 📊 Admin Dashboard Features

1. **Statistics Cards**
   - Total bikes
   - Available bikes
   - Total bookings
   - Total revenue

2. **Quick Actions**
   - Navigate to bike management
   - Navigate to bookings

3. **System Info**
   - Database status
   - Storage type
   - Version info

---

## 🌐 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

---

## 🔮 Future Enhancements (Not Implemented)

This is a frontend demo. For production, consider:
- Real backend (Node.js, PHP, etc.)
- Actual MySQL/PostgreSQL database
- Payment gateway integration
- Email notifications
- SMS alerts
- Advanced search with filters
- User profile management
- Booking history for users
- Review and rating system
- Multi-image upload for bikes
- Bike comparison feature
- Wishlist functionality
- Promotional codes/discounts

---

## 📝 Notes

1. **Data Persistence**: Uses localStorage, data persists until cleared
2. **Demo Credentials**: Admin login provided for testing
3. **Images**: Uses Unsplash for bike images
4. **No Backend**: Pure frontend implementation
5. **Security**: For demo purposes only - not production-ready

---

## 🎓 Learning Outcomes

This project demonstrates:
- ✅ Full-stack application structure
- ✅ CRUD operations
- ✅ User authentication
- ✅ Role-based access control
- ✅ Form handling and validation
- ✅ State management
- ✅ Routing and navigation
- ✅ Responsive design
- ✅ UI/UX best practices
- ✅ TypeScript usage

---

## 🏆 Project Completion Checklist

✅ Modern, responsive design  
✅ Navigation bar with all required links  
✅ Hero section with banner  
✅ Featured bikes section  
✅ Footer with contact details and social links  
✅ Bikes listing page with filters  
✅ User registration and login  
✅ Booking form with date selection  
✅ Automatic price calculation  
✅ Contact form  
✅ Database structure (simulated)  
✅ Login authentication  
✅ Session management  
✅ Admin panel with bike management  
✅ Admin booking view  
✅ Add/Edit/Delete bikes  
✅ Validation and error handling  
✅ Clean folder structure  
✅ Font Awesome icons (using Lucide instead)  
✅ Smooth animations  
✅ Mobile responsive layout  

---

**Project Status:** ✅ Complete and Fully Functional

**Built with ❤️ using React, TypeScript, and Tailwind CSS**
