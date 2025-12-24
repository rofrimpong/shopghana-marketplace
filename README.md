# ShopGhana - Ghanaian E-Commerce Marketplace

## Overview

ShopGhana is a comprehensive e-commerce platform specifically designed for the Ghanaian market. It connects buyers and wholesalers, featuring seamless MTN Mobile Money integration for secure online payments.

## Features

### 🛍️ For Buyers
- Browse and search products across multiple categories
- Secure shopping cart management
- MTN Mobile Money payment integration
- Order tracking and history
- User registration and profile management
- Responsive design for mobile devices

### 🏪 For Wholesalers
- Dedicated admin dashboard
- Product management (add, edit, delete)
- Inventory tracking
- Order processing and status updates
- Sales analytics and reporting
- Business profile management

### 💳 Payment System
- MTN Mobile Money integration
- Secure payment processing
- Real-time transaction confirmation
- Order tracking system

## Project Structure

```
shopghana/
├── index.html          # Main marketplace homepage
├── admin.html          # Wholesaler admin dashboard
├── styles.css          # Main stylesheet
├── admin.css           # Admin dashboard styles
├── script.js           # Main JavaScript functionality
├── admin.js            # Admin dashboard JavaScript
├── README.md           # Project documentation
└── todo.md             # Development task tracking
```

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: CSS Grid, Flexbox, Responsive Design
- **Icons**: Font Awesome 6.0
- **Images**: Unsplash API for product images
- **Payment**: MTN Mobile Money API integration (simulated)

## Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (optional, for development)

### Installation

1. **Clone or Download** the project files
2. **Open** `index.html` in your web browser to launch the marketplace
3. **Access** the admin dashboard by opening `admin.html` (wholesaler access required)

### Quick Start

1. **For Buyers**:
   - Click "Login/Register" to create an account
   - Browse products by category or search
   - Add items to cart and checkout with MTN Mobile Money

2. **For Wholesalers**:
   - Register as a wholesaler on the main page
   - Access admin dashboard at `admin.html`
   - Add products and manage orders

## Key Features Explained

### User Authentication
- **Buyer Registration**: Full name, phone, email, delivery address
- **Wholesaler Registration**: Business details, registration number, contact info
- **Login System**: Phone number and password authentication
- **Role-based Access**: Different interfaces for buyers and wholesalers

### Product Management
- **Categories**: Fashion, Electronics, Home & Living, Food & Groceries, Health & Beauty, Sports
- **Product Details**: Name, description, price, images, specifications
- **Search & Filter**: Real-time search functionality
- **Inventory Tracking**: Stock quantity management

### Shopping Cart & Checkout
- **Cart Management**: Add/remove items, quantity adjustment
- **Order Summary**: Detailed order breakdown
- **MTN Mobile Money**: Phone number verification and payment processing
- **Order Confirmation**: Instant payment confirmation and order ID generation

### Admin Dashboard
- **Dashboard Overview**: Sales statistics, recent orders, performance metrics
- **Product Management**: CRUD operations for products
- **Order Management**: Status tracking, customer details, order fulfillment
- **Analytics**: Sales data, top products, revenue tracking
- **Settings**: Business profile and payment information

## MTN Mobile Money Integration

The platform simulates MTN Mobile Money integration with:

1. **Payment Flow**:
   - User enters MTN Mobile Money number
   - System prompts for payment confirmation
   - Real-time payment processing simulation
   - Order confirmation upon successful payment

2. **Security Features**:
   - Phone number verification
   - Secure transaction processing
   - Order tracking and confirmation

## Responsive Design

The platform is fully responsive and optimized for:
- Desktop computers (1200px+)
- Tablets (768px - 1199px)
- Mobile devices (320px - 767px)

## Browser Support

- Google Chrome (latest version)
- Mozilla Firefox (latest version)
- Safari (latest version)
- Microsoft Edge (latest version)

## Development Status

### Completed Features
✅ User authentication system (buyers and wholesalers)
✅ Product catalog and search functionality
✅ Shopping cart and checkout process
✅ MTN Mobile Money payment integration
✅ Admin dashboard for wholesalers
✅ Order management system
✅ Responsive design
✅ Product management (CRUD)
✅ Sales analytics dashboard
✅ Business settings management

### Future Enhancements
🔄 Real-time notifications
🔄 Customer review and rating system
🔄 Advanced product filtering
🔄 Multi-language support (Twi, Ga, Ewe)
🔄 Shipping integration
🔄 Customer support chat
🔄 Mobile app development
🔄 API integration for payment gateways

## File Descriptions

### `index.html`
- Main marketplace interface
- Product browsing and search
- User authentication modals
- Shopping cart functionality
- MTN Mobile Money checkout

### `admin.html`
- Wholesaler admin dashboard
- Product management interface
- Order processing system
- Sales analytics
- Business settings

### `styles.css`
- Global styles and responsive design
- Component-specific styling
- Animation and transitions
- Mobile-first approach

### `admin.css`
- Admin dashboard specific styles
- Dashboard layout and components
- Table and form styling
- Admin-specific UI elements

### `script.js`
- Main application logic
- User authentication
- Shopping cart functionality
- Payment processing
- Product search and filtering

### `admin.js`
- Admin dashboard functionality
- Product management
- Order processing
- Analytics and reporting
- Settings management

## Security Considerations

1. **Data Protection**: User data is stored locally (in production, use secure backend)
2. **Payment Security**: MTN Mobile Money integration follows security best practices
3. **Input Validation**: Form validation on both client and server side
4. **Session Management**: Secure user sessions and authentication

## Performance Optimization

1. **Lazy Loading**: Images load as needed
2. **Minified Assets**: CSS and JavaScript files optimized
3. **Responsive Images**: Optimized for different screen sizes
4. **Caching Strategy**: Browser caching for better performance

## Deployment

### Local Development
1. Use a local web server (Live Server, XAMPP, etc.)
2. Open `index.html` in your browser
3. Navigate through the platform features

### Production Deployment
1. **Static Hosting**: Deploy to GitHub Pages, Netlify, or Vercel
2. **Backend Integration**: Connect to a server for data persistence
3. **Payment Gateway**: Integrate with actual MTN Mobile Money API
4. **Domain Setup**: Configure domain and SSL certificate

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Support

For support or inquiries:
- Email: info@shopghana.com
- Phone: +233 24 123 4567
- Address: Accra, Ghana

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- Ghanaian business community for insights and requirements
- MTN Ghana for Mobile Money API documentation
- Open source community for tools and libraries
- Unsplash for high-quality product images

---

**ShopGhana** - Empowering Ghanaian businesses through digital commerce