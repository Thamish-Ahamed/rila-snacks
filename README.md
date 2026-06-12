# Rila Snacks Store

Modern React + Tailwind website and admin dashboard for a traditional Indian snacks shop.

## Features
- Responsive premium food-brand homepage
- Sticky navbar, hero, featured products, gallery, testimonials, contact, footer
- Admin login with Firebase Authentication
- Dashboard overview, add product, product management table
- Firebase Firestore + Storage integration
- Dark palette with warm gold/orange accents
- Mobile-first design with smooth animations

## Setup
1. Install Node.js and npm from https://nodejs.org/
2. In the project folder, run:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and add your Firebase config values.
4. Run the project:
   ```bash
   npm run dev
   ```

## Firebase
- Create a Firebase project
- Enable Authentication (Email/Password)
- Create Firestore database
- Enable Firebase Storage
- Copy the config values to `.env`

## Notes
- The admin dashboard is protected by Firebase auth
- Product images are uploaded to Firebase Storage
- Use the admin login page at `/admin/login`
