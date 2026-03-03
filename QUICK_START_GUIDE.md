# 🚀 Quick Start Guide - SpeedRide Bike Rental

## Getting Started in 3 Steps

### 1️⃣ Access the Application
The application is now running. Navigate through the pages using the navigation bar.

### 2️⃣ Test Customer Flow
1. Click **"Bikes"** in the navigation
2. Browse available bikes
3. Click **"Book Now"** on any bike
4. Select rental dates
5. Click **"Confirm Booking"**
6. You'll be prompted to login/register

**To Register:**
- Click **"Register"** in navigation
- Fill in your details
- Submit the form
- You'll be auto-logged in

**To Book:**
- Login if not already logged in
- Select a bike
- Choose dates
- Confirm booking

### 3️⃣ Test Admin Panel
1. Click **"Login"** in navigation
2. Use admin credentials:
   - **Email:** admin@speedride.com
   - **Password:** admin123
3. Click **"Admin Panel"** button
4. Explore admin features:
   - **Dashboard:** View statistics
   - **Manage Bikes:** Add/Edit/Delete bikes
   - **Bookings:** View all customer bookings

---

## 📍 Main Features to Test

### Customer Features
- ✅ Browse bikes with search and filters
- ✅ View bike details
- ✅ Book bikes with date selection
- ✅ Register new account
- ✅ Login/Logout
- ✅ Contact form
- ✅ About page

### Admin Features
- ✅ View dashboard statistics
- ✅ Add new bikes
- ✅ Edit existing bikes
- ✅ Delete bikes
- ✅ Toggle bike availability
- ✅ View all bookings
- ✅ Track revenue

---

## 🎯 Quick Actions

### Add a New Bike (Admin)
1. Login as admin
2. Go to Admin Panel → Manage Bikes
3. Click **"Add New Bike"**
4. Fill in bike details
5. Click **"Add Bike"**

### Make a Booking (Customer)
1. Browse bikes
2. Select a bike
3. Choose start and end dates
4. Click **"Confirm Booking"**
5. Login if needed

### View Bookings (Admin)
1. Login as admin
2. Go to Admin Panel → Bookings
3. See all booking details and revenue

---

## 💾 Data Storage

All data is stored in your browser's localStorage:
- **Users:** Including the admin account
- **Bikes:** 6 sample bikes pre-loaded
- **Bookings:** All rental bookings
- **Session:** Current logged-in user

**Note:** Data persists until you clear browser storage.

---

## 🔑 Demo Credentials

**Admin Account:**
```
Email: admin@speedride.com
Password: admin123
```

**Create Your Own User:**
- Use the Register page
- Any email/password works
- Regular users can book bikes
- Only admin can access admin panel

---

## 📱 Navigation Map

```
Homepage (/)
├── Bikes (/bikes)
│   └── Bike Details (/bikes/:id)
├── About (/about)
├── Contact (/contact)
├── Login (/login)
├── Register (/register)
└── Admin Panel (/admin) - Admin Only
    ├── Dashboard (/admin)
    ├── Manage Bikes (/admin/bikes)
    └── Bookings (/admin/bookings)
```

---

## 🎨 Key UI Elements

- **Navigation Bar:** Always visible at top
- **Hero Section:** On homepage
- **Bike Cards:** Display bike info
- **Forms:** Login, Register, Contact, Booking
- **Admin Tables:** Manage bikes and bookings
- **Toast Notifications:** Success/error messages
- **Badges:** Show availability status
- **Calendar:** Date picker for bookings

---

## ⚡ Tips

1. **Responsive Design:** Try on mobile, tablet, desktop
2. **Search Bikes:** Use the search bar on Bikes page
3. **Filter:** Filter by category and availability
4. **Date Selection:** Only future dates allowed
5. **Price Calculation:** Automatic based on rental period
6. **Admin Access:** Only accessible when logged in as admin

---

## 🐛 Common Questions

**Q: Where is my data stored?**  
A: In your browser's localStorage. Data persists between sessions.

**Q: Can I create multiple users?**  
A: Yes! Register as many users as you want.

**Q: How do I become admin?**  
A: Use the provided admin credentials. Only one admin account exists.

**Q: What happens when I book a bike?**  
A: The bike's availability changes, and a booking record is created.

**Q: Can I delete bookings?**  
A: Currently, bookings are view-only in the admin panel.

**Q: Are payments integrated?**  
A: No, this is a demo. Payment integration would be added in production.

---

## 🎯 Test Scenarios

### Scenario 1: New Customer
1. Register account
2. Browse bikes
3. Book a bike for 3 days
4. Check confirmation message

### Scenario 2: Admin Management
1. Login as admin
2. Add a new bike
3. Edit an existing bike
4. View all bookings
5. Check total revenue

### Scenario 3: Search & Filter
1. Go to Bikes page
2. Search for "Yamaha"
3. Filter by "Sport" category
4. Filter by "Available" only

---

## 🔄 Reset Data

To reset all data to defaults:
1. Open browser console (F12)
2. Type: `localStorage.clear()`
3. Press Enter
4. Refresh the page

---

## 📞 Support

For issues or questions:
- Check the PROJECT_DOCUMENTATION.md file
- Review the code comments
- Test with demo credentials first

---

**Enjoy exploring SpeedRide! 🏍️✨**
