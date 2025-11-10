# ShopHub - E-Commerce Website

A complete, modern e-commerce website frontend built with HTML, CSS, and JavaScript. This is a fully functional online store with product catalog, shopping cart, and checkout process (up to payment form - no backend integration).

## Features

### 🏠 Homepage
- Hero section with call-to-action
- Featured products showcase
- Category navigation
- Responsive header with search functionality
- Shopping cart icon with item count

### 📦 Product Catalog
- Product grid/list view toggle
- Advanced search functionality
- Multiple filters:
  - Category filter
  - Price range slider
  - Rating filter
- Sort options:
  - Price (low to high / high to low)
  - Name (A to Z / Z to A)
  - Rating
- Pagination
- Product cards with images, ratings, and prices

### 🔍 Product Detail Page
- Large product image gallery
- Product information and description
- Star ratings and customer reviews
- Quantity selector
- Add to cart functionality
- Related products section

### 🛒 Shopping Cart
- Cart items with images and details
- Quantity update controls
- Remove item functionality
- Price calculations (subtotal, tax, total)
- Continue shopping / Proceed to checkout buttons
- Empty cart state

### 💳 Checkout Process
- Multi-step checkout form:
  1. **Shipping Information**: Name, email, phone, address
  2. **Payment Method**: Credit card, PayPal, Bank transfer
  3. **Order Review**: Complete order summary
- Form validation
- Order summary sidebar
- No actual payment processing (mock form only)

### ✨ Additional Features
- **LocalStorage**: Cart persistence across sessions
- **Search with Debouncing**: Efficient search with delayed execution
- **Responsive Design**: Mobile-first approach, works on all devices
- **Toast Notifications**: User feedback for cart actions
- **Smooth Animations**: Transitions and hover effects
- **Image Lazy Loading**: Optimized image loading
- **Breadcrumb Navigation**: Easy navigation tracking

## Project Structure

```
/
├── index.html              # Homepage
├── products.html           # Product listing page
├── product-detail.html     # Individual product page
├── cart.html              # Shopping cart
├── checkout.html          # Checkout process
├── css/
│   ├── style.css          # Main stylesheet
│   └── responsive.css     # Responsive media queries
├── js/
│   ├── main.js            # Core functionality
│   ├── products.js        # Product data & management
│   ├── cart.js            # Cart functionality
│   └── checkout.js        # Checkout process
├── images/                # Product images (placeholder)
└── README.md              # This file
```

## Getting Started

1. **Clone or download** this repository
2. **Open** `index.html` in your web browser
3. **Start shopping!** Browse products, add items to cart, and go through checkout

No build process or server required - it's pure HTML, CSS, and JavaScript!

## Usage

### Browse Products
- Visit the homepage to see featured products
- Click on categories to filter by product type
- Use the search bar to find specific products
- Click on any product to view details

### Shopping Cart
- Click "Add to Cart" on any product
- View your cart by clicking the cart icon
- Update quantities or remove items
- Proceed to checkout when ready

### Checkout
- Fill in shipping information
- Select payment method
- Review your order
- Place order (mock - no actual payment processing)

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS Grid, Flexbox, and CSS Variables
- **JavaScript (ES6+)**: Vanilla JavaScript, no frameworks
- **LocalStorage API**: Cart persistence

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Features Not Included (By Design)

- Backend integration
- Actual payment processing
- User authentication
- Order history
- Product reviews submission
- Real product images (using placeholders)

## Customization

### Adding Products
Edit `js/products.js` and add new product objects to the `products` array.

### Changing Colors
Modify CSS variables in `css/style.css`:
```css
:root {
    --primary-color: #2563eb;
    --secondary-color: #64748b;
    /* ... */
}
```

### Modifying Layout
Edit the grid and flexbox layouts in `css/style.css` and `css/responsive.css`.

## License

This project is open source and available for educational purposes.

## Author

Created as a complete e-commerce website frontend demonstration.

---

**Note**: This is a frontend-only implementation. For a production e-commerce site, you would need:
- Backend API for product management
- Database for storing products and orders
- Payment gateway integration
- User authentication system
- Order management system

