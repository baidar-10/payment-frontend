# Payment Checkout Frontend - Activated Insights

A modern, responsive payment checkout interface built with React, Vite, and Tailwind CSS. Features multi-step checkout flow with Russian and English language support.

## 📋 Features

- ✅ Multi-step checkout (Contact → Shipping → Shipping Method → Payment)
- 🌐 Bilingual support (English & Russian)
- 💳 Secure payment form with card validation
- 🚚 Multiple shipping options with real-time cost calculation
- 🎨 Responsive design (mobile, tablet, desktop)
- 💰 Discount code system (try: `INSIGHTS10` for 10% off)
- 📦 Order summary sidebar with tax calculation
- ✨ Built with Tailwind CSS for styling

## 📁 Project Structure

```
payment-frontend/
├── src/
│   ├── components/
│   │   ├── steps/
│   │   │   ├── ContactStep.jsx
│   │   │   ├── ShippingAddressStep.jsx
│   │   │   ├── ShippingMethodStep.jsx
│   │   │   └── PaymentStep.jsx
│   │   ├── Breadcrumb.jsx
│   │   ├── CheckoutPage.jsx
│   │   ├── FormFields.jsx
│   │   ├── Icons.jsx
│   │   ├── Navbar.jsx
│   │   ├── OrderSummary.jsx
│   │   └── SuccessPage.jsx
│   ├── App.jsx
│   ├── i18n.js
│   ├── index.css
│   └── main.jsx
├── public/
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
└── README.md
```

## 🛠 Installation

### Prerequisites
- Node.js 16.0 or higher
- npm or yarn package manager

### Step 1: Clone or Download the Repository

```bash
cd payment-frontend
```

### Step 2: Install Dependencies

```bash
npm install
```

Or with yarn:

```bash
yarn install
```

### Step 3: Start Development Server

```bash
npm run dev
```

Or with yarn:

```bash
yarn dev
```

The application will be available at `http://localhost:5173`

## 🚀 Available Scripts

### Development
```bash
npm run dev
```
Starts the development server with hot module replacement.

### Build for Production
```bash
npm run build
```
Creates an optimized production build in the `dist/` folder.

### Preview Production Build
```bash
npm run preview
```
Preview the production build locally before deploying.

### Lint Code
```bash
npm run lint
```
Run ESLint to check code quality.

## 🌍 Language Support

The application supports English and Russian languages. Switch languages using the navbar buttons:
- **English** button for English interface
- **Русский** button for Russian interface

Language preference is stored in component state during the session.

## 💳 Test Data

### Test Discount Code
- Code: `INSIGHTS10`
- Discount: 10% off subtotal

### Sample Card Numbers
For testing purposes (this is a frontend demo):
- Any 16-digit number (e.g., `1234 5678 9012 3456`)

### Form Validation
- Email: Standard email format required
- Card Number: 16 digits
- Expiry: MM/YY format
- CVV: 3-4 digits

## 📦 Dependencies

### Production Dependencies
- **React** (^19.2.0) - UI library
- **React DOM** (^19.2.0) - DOM rendering

### Development Dependencies
- **Vite** (^7.3.1) - Fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **ESLint** - Code quality tool

## 🎨 Customization

### Modify Products
Edit the `PRODUCTS` array in `src/components/CheckoutPage.jsx`:

```javascript
const PRODUCTS = [
  {
    id: 1,
    title: "Your Product",
    variant: "Variant",
    price: 99.99,
    qty: 1,
    img: "https://your-image-url.com/image.jpg",
  },
  // Add more products...
];
```

### Add More Languages
Edit `src/i18n.js` and add a new language object:

```javascript
const translations = {
  en: { /* English translations */ },
  ru: { /* Russian translations */ },
  // Add new language:
  es: { /* Spanish translations */ },
};
```

Then update the Navbar component to include the new language option.

### Modify Shipping Options
Edit the `SHIPPING_OPTIONS` array in `src/components/CheckoutPage.jsx`:

```javascript
const SHIPPING_OPTIONS = [
  { id: "standard", label: "Standard", eta: "5-7 days", price: 0 },
  { id: "express", label: "Express", eta: "2-3 days", price: 14.99 },
  // Add more options...
];
```

## 🔒 Security Notes

- ⚠️ This is a **frontend demo** - no actual payment processing is implemented
- Card data should never be handled directly on the frontend in a production environment
- Use a payment processor like Stripe, Square, or similar for actual payment processing
- Implement proper HTTPS and secure backend communication

## 📱 Responsive Design

The application is fully responsive:
- **Mobile** (< 640px): Optimized single-column layout
- **Tablet** (640px - 1024px): Two-column layout
- **Desktop** (> 1024px): Full layout with sticky order summary

## 🐛 Troubleshooting

### Port Already in Use
If port 5173 is already in use, Vite will automatically use the next available port. Check the terminal output for the correct URL.

### Module Not Found Error
Ensure all files are in the correct locations according to the project structure above.

### Styling Issues
Make sure Tailwind CSS is being applied. Clear your browser cache and restart the dev server:

```bash
npm run dev
```

## 📝 License

This project is part of Activated Insights payment checkout system.

## 🤝 Support

For issues or questions, please refer to the project documentation or contact support.

---

**Last Updated:** February 2026
**Version:** 1.0.0
