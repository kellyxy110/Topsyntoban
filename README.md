# Topsyntoban Venture E-Commerce Website

**Style, Comfort, Confidence – All in One Place**

A complete, professional e-commerce website for Topsyntoban Venture, led by CEO **Tope Oyedele**, specializing in perfumes, cosmetics, underwear, vests, round neck shirts, lingeries, tights, and leggings for men, women, and children.

---

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [File Structure](#file-structure)
- [Setup Instructions](#setup-instructions)
- [Customization Guide](#customization-guide)
- [Adding Products](#adding-products)
- [Updating Weekly Models](#updating-weekly-models)
- [WhatsApp Integration](#whatsapp-integration)
- [Image Guidelines](#image-guidelines)
- [Deployment](#deployment)
- [Browser Support](#browser-support)
- [Troubleshooting](#troubleshooting)
- [Credits](#credits)

---

## 🎯 Project Overview

This website is a fully functional e-commerce platform that allows customers to:
- Browse products across 8 categories
- View weekly model showcases
- Add items to a shopping cart
- Complete purchases via WhatsApp
- Contact the business directly

**Business Details:**
- **Business Name:** Topsyntoban Venture
- **CEO:** Tope Oyedele
- **WhatsApp/Phone:** +234 802 314 8092
- **Product Categories:** Perfumes, Cosmetics, Undies, Vests, Round Necks, Lingeries, Tights, Leggings
- **Target Audience:** Men, Women, and Children

---

## ✨ Features

### Core Features
- **Responsive Design:** Works perfectly on all devices (mobile, tablet, desktop)
- **Weekly Model Showcase:** Rotating carousel with featured products
- **Product Categories:** 8 main categories with easy filtering
- **Shopping Cart:** Add/remove items, adjust quantities
- **WhatsApp Checkout:** Seamless order placement via WhatsApp
- **Product Search & Filter:** Find products easily
- **Customer Testimonials:** Build trust with social proof
- **Social Media Integration:** Connect to Facebook, Instagram, TikTok
- **Floating WhatsApp Button:** Always accessible customer support

### Design Features
- **Gold Brand Identity:** Elegant gold color scheme
- **Professional Typography:** Playfair Display (headings) + Montserrat (body)
- **Smooth Animations:** Fade-ins, slides, hover effects
- **Sticky Navigation:** Easy access to menu
- **Image Carousels:** Weekly models and testimonials
- **Product Quick View:** Preview products before viewing details
- **Star Ratings:** Visual product reviews

---

## 🛠 Technology Stack

- **HTML5:** Semantic markup for SEO
- **CSS3:** Custom styling with CSS variables, Flexbox, Grid
- **JavaScript (ES6):** Interactive functionality
- **jQuery 3.6.0:** DOM manipulation and animations
- **Font Awesome 6.4.0:** Icons
- **Google Fonts:** Playfair Display, Montserrat
- **LocalStorage:** Shopping cart persistence

**No backend required** - This is a static website that uses LocalStorage for cart management and WhatsApp for order processing.

---

## 📁 File Structure

```
topsyntoban venture/
│
├── index.html              # Homepage
├── shop.html               # Products listing page
├── product-detail.html     # Individual product page
├── weekly-models.html      # Weekly models showcase page
├── cart.html               # Shopping cart page
├── about.html              # About us page
├── contact.html            # Contact page
├── README.md               # This file
│
├── css/
│   └── styles.css          # Main stylesheet (complete)
│
├── js/
│   ├── products-data.js    # Product database
│   ├── cart.js             # Cart management
│   └── script.js           # Main JavaScript
│
└── assets/
    └── images/
        ├── hero-bg.jpg              # Hero section background
        ├── favicon.png              # Website icon
        │
        ├── weekly/                  # Weekly model images
        │   ├── model-1.jpg
        │   ├── model-2.jpg
        │   └── model-3.jpg
        │
        ├── products/                # Product images
        │   ├── perfume-1.jpg
        │   ├── cosmetic-1.jpg
        │   ├── undies-men-1.jpg
        │   └── ... (more products)
        │
        ├── categories/              # Category images
        │   ├── perfumes.jpg
        │   ├── cosmetics.jpg
        │   └── ... (8 categories)
        │
        ├── testimonials/            # Customer photos
        │   ├── customer-1.jpg
        │   ├── customer-2.jpg
        │   └── customer-3.jpg
        │
        ├── social/                  # Social media posts
        │   ├── post-1.jpg
        │   ├── post-2.jpg
        │   └── ... (6 posts)
        │
        └── about/
            └── ceo-tope-oyedele.jpg # CEO photo
```

---

## 🚀 Setup Instructions

### Step 1: Prepare Your Environment

1. Download all files to a folder on your computer
2. Ensure the folder structure matches the one shown above
3. Have a modern web browser installed (Chrome, Firefox, Safari, Edge)

### Step 2: Add Images

You need to add images to the following folders:

**Required Images:**

1. **Hero Background** (`assets/images/hero-bg.jpg`)
   - Size: 1920x1080px minimum
   - Type: Fashion/lifestyle image
   - Shows confident models or elegant product display

2. **Weekly Model Showcase** (`assets/images/weekly/`)
   - `model-1.jpg`, `model-2.jpg`, `model-3.jpg`
   - Size: 1200x800px
   - Type: Models wearing your products

3. **Product Images** (`assets/images/products/`)
   - One image per product (20+ products)
   - Size: 800x800px (square)
   - Type: Clear product photos with white/neutral background
   - Naming: `perfume-1.jpg`, `cosmetic-1.jpg`, `undies-men-1.jpg`, etc.

4. **Category Images** (`assets/images/categories/`)
   - 8 images: `perfumes.jpg`, `cosmetics.jpg`, `undies.jpg`, `vests.jpg`, `round-necks.jpg`, `lingeries.jpg`, `tights.jpg`, `leggings.jpg`
   - Size: 600x800px (portrait)
   - Type: Representative product from each category

5. **Testimonial Photos** (`assets/images/testimonials/`)
   - `customer-1.jpg`, `customer-2.jpg`, `customer-3.jpg`
   - Size: 200x200px (square)
   - Type: Professional headshots or customer photos

6. **Social Media Posts** (`assets/images/social/`)
   - 6 images: `post-1.jpg` through `post-6.jpg`
   - Size: 600x600px (square)
   - Type: Instagram-style product/lifestyle photos

7. **CEO Photo** (`assets/images/about/ceo-tope-oyedele.jpg`)
   - Size: 800x1000px (portrait)
   - Type: Professional headshot of CEO Tope Oyedele

8. **Favicon** (`assets/images/favicon.png`)
   - Size: 512x512px
   - Type: Gold logo on transparent background

### Step 3: Update Business Information

Open [index.html](index.html) and update the following:

1. **Social Media Links** (appears in 3 locations):
   ```html
   <!-- Find and replace these placeholders: -->
   <a href="#" ... >  <!-- Replace # with actual URLs -->

   Facebook: https://facebook.com/YOUR_PAGE
   Instagram: https://instagram.com/YOUR_HANDLE
   TikTok: https://tiktok.com/@YOUR_HANDLE
   ```

2. **Store Address** (in footer):
   ```html
   <!-- Find this line and replace: -->
   <p>[Store Address - To be updated]</p>

   <!-- With actual address: -->
   <p>123 Your Street Name, City, State, Nigeria</p>
   ```

### Step 4: Test Locally

1. Double-click `index.html` to open in your browser
2. Test all links and navigation
3. Try adding products to cart
4. Test WhatsApp checkout (should open WhatsApp with pre-filled message)
5. Check mobile view (press F12 and toggle device toolbar)

---

## 🎨 Customization Guide

### Changing Colors

Open `css/styles.css` and modify the color variables at the top:

```css
:root {
    /* Modify these values */
    --color-gold-primary: #D4AF37;     /* Main gold color */
    --color-cream: #FAF9F6;            /* Background color */
    --color-navy: #0A1128;             /* Header/footer */

    /* Keep or modify accent colors */
    --color-blush-pink: #F4E4E6;
    --color-light-blue: #E3F2FD;
    --color-burgundy: #800020;
}
```

### Changing Fonts

Replace the Google Fonts link in `index.html`:

```html
<!-- Current fonts -->
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display...

<!-- To change, visit https://fonts.google.com and select new fonts -->
```

Then update CSS:

```css
:root {
    --font-heading: 'Your Heading Font', serif;
    --font-body: 'Your Body Font', sans-serif;
}
```

### Changing Tagline

The tagline **"Style, Comfort, Confidence – All in One Place"** appears in multiple locations. Search and replace throughout all files if you want to change it.

**Other tagline options provided:**
- "Where Quality Meets Affordability"
- "Your Everyday Essentials, Elevated"
- "Redefining Comfort and Style"
- "Premium Fashion for Every Body"

---

## 🛍 Adding Products

### Method 1: Edit products-data.js

Open `js/products-data.js` and add to the `productsData` array:

```javascript
{
    id: 21,  // Must be unique
    name: 'Your Product Name',
    category: 'perfumes',  // or cosmetics, undies, vests, round-necks, lingeries, tights, leggings
    gender: 'women',  // or men, children, unisex
    price: 12000,  // in Naira
    image: 'assets/images/products/your-product.jpg',
    images: ['assets/images/products/your-product.jpg'],  // Additional images
    description: 'Detailed product description goes here...',
    rating: 4.5,  // 0 to 5
    reviews: 20,
    inStock: true,
    featured: true,  // Shows on homepage if true
    sizes: ['S', 'M', 'L', 'XL'],  // For apparel
    colors: ['Black', 'White', 'Red'],  // If available
    variants: [  // For perfumes/cosmetics
        { name: '50ml', price: 12000 },
        { name: '100ml', price: 20000 }
    ]
}
```

### Method 2: Copy Existing Product

1. Find a similar product in `products-data.js`
2. Copy the entire object
3. Paste below it
4. Update all fields with new information
5. **Important:** Change the `id` to a new unique number

---

## 📸 Updating Weekly Models

The weekly model showcase is easy to update!

### Step 1: Prepare New Images

1. Take photos of models wearing your products
2. Resize to 1200x800px
3. Save as `model-1.jpg`, `model-2.jpg`, `model-3.jpg`
4. Replace old images in `assets/images/weekly/`

### Step 2: Update Product IDs

Open `js/products-data.js` and find this section:

```javascript
const weeklyShowcase = {
    weekStartDate: '2024-12-16',  // Update with Monday's date
    weekEndDate: '2024-12-22',    // Update with Sunday's date
    modelDescription: 'Elegance Redefined',
    modelImages: [
        {
            url: 'assets/images/weekly/model-1.jpg',
            caption: 'Elegance Redefined',  // Update caption
            alt: 'Weekly Model Showcase - Elegance'
        },
        // ... update other images
    ],
    featuredProductIds: [1, 2, 5, 7, 10, 15]  // Product IDs shown this week
};
```

### Step 3: Update Featured Product IDs

Change `featuredProductIds` to match the products shown in your weekly photos. The IDs correspond to products in `productsData` array.

**Example:**
If your weekly models are wearing products with IDs 3, 8, 12, 15, 18, 20:
```javascript
featuredProductIds: [3, 8, 12, 15, 18, 20]
```

---

## 📱 WhatsApp Integration

The website uses WhatsApp for checkout. Here's how it works:

### Customer Flow

1. Customer adds products to cart
2. Clicks "Proceed to WhatsApp Checkout"
3. Modal appears asking for name, phone, address
4. Customer fills form and clicks "Continue to WhatsApp"
5. WhatsApp opens with pre-formatted order message
6. Customer sends message to you
7. You respond with payment details

### WhatsApp Message Format

```
*New Order from Topsyntoban Venture*

Customer: John Doe
Phone: 08012345678
Address: 123 Main Street, Lagos

*Order Details:*
1. Luxury Eau de Parfum (100ml) - Qty: 1 - ₦25,000
2. Premium Lipstick Collection (Red Passion) - Qty: 2 - ₦10,000

*Total: ₦35,000*

Please confirm this order and send payment details.
```

### Changing WhatsApp Number

The WhatsApp number **+234 802 314 8092** appears in multiple files. To change it:

1. **In `cart.js`:**
   ```javascript
   const whatsappNumber = '2348023148092';  // Change this
   ```

2. **In `index.html` (floating button):**
   ```html
   <a href="https://wa.me/2348023148092...  <!-- Change this -->
   ```

3. **Search entire project** for `2348023148092` and replace all instances

---

## 📐 Image Guidelines

### Recommended Image Sizes

| Image Type | Size | Format | Notes |
|------------|------|--------|-------|
| Hero Background | 1920x1080px | JPG | High quality, <500KB |
| Weekly Models | 1200x800px | JPG | Professional photos |
| Products | 800x800px | JPG/PNG | White background preferred |
| Categories | 600x800px | JPG | Portrait orientation |
| Testimonials | 200x200px | JPG | Square headshots |
| Social Feed | 600x600px | JPG | Instagram-style |
| CEO Photo | 800x1000px | JPG | Professional headshot |
| Favicon | 512x512px | PNG | Transparent background |

### Image Optimization

Before uploading images:

1. **Resize** to recommended dimensions
2. **Compress** using tools like:
   - TinyPNG (https://tinypng.com)
   - Squoosh (https://squoosh.app)
   - Photoshop "Save for Web"
3. **Target file size:**
   - Hero: <500KB
   - Products: <200KB
   - Other: <100KB

### Image Naming Convention

Use lowercase, hyphens instead of spaces:
- ✅ `perfume-luxury-gold.jpg`
- ❌ `Perfume Luxury Gold.jpg`

---

## 🌐 Deployment

### Option 1: GitHub Pages (Free)

1. Create a GitHub account at https://github.com
2. Create a new repository named "topsyntoban-venture"
3. Upload all files to the repository
4. Go to Settings → Pages
5. Select "main" branch and save
6. Your site will be live at: `https://YOUR_USERNAME.github.io/topsyntoban-venture`

### Option 2: Netlify (Free)

1. Create account at https://netlify.com
2. Drag and drop your project folder
3. Site goes live instantly
4. Connect custom domain (optional)

### Option 3: Vercel (Free)

1. Create account at https://vercel.com
2. Import project from GitHub
3. Deploy with one click
4. Automatic deployments on updates

### Option 4: Traditional Web Hosting

1. Purchase hosting from providers like:
   - Namecheap
   - Bluehost
   - HostGator
   - Local Nigerian hosts (WhoGoHost, DomainKing, etc.)
2. Upload files via FTP
3. Configure domain

### Custom Domain

After deployment, you can connect a custom domain like:
- `www.topsyntobanventure.com`
- `shop.topsyntobanventure.ng`

Purchase domains from:
- Namecheap
- GoDaddy
- Nigerian registrars (Web4Africa, WhoGoHost)

---

## 🖥 Browser Support

This website works on all modern browsers:

| Browser | Minimum Version |
|---------|----------------|
| Chrome | 60+ |
| Firefox | 60+ |
| Safari | 12+ |
| Edge | 79+ |
| Opera | 50+ |
| Samsung Internet | 8+ |

**Mobile Support:**
- iOS Safari 12+
- Android Chrome 60+
- All modern mobile browsers

---

## 🐛 Troubleshooting

### Problem: Images not showing

**Solution:**
- Check image paths match folder structure
- Ensure image files exist in correct folders
- Check image file names (case-sensitive)
- Verify image formats (JPG, PNG, GIF)

### Problem: WhatsApp button not working

**Solution:**
- Ensure WhatsApp is installed on device
- Check phone number format (no spaces, dashes, or parentheses)
- Format should be: `2348023148092` (country code + number)

### Problem: Cart not saving items

**Solution:**
- Enable JavaScript in browser
- Clear browser cache and cookies
- Check browser localStorage is enabled
- Try a different browser

### Problem: Mobile menu not opening

**Solution:**
- Clear browser cache
- Check JavaScript is enabled
- Ensure jQuery is loading (check browser console)
- Try hard refresh (Ctrl+F5)

### Problem: Products not displaying

**Solution:**
- Open browser console (F12)
- Check for JavaScript errors
- Ensure `products-data.js` is loading
- Verify product data format

### Problem: Styles look broken

**Solution:**
- Clear browser cache
- Check `styles.css` is loading
- Verify Google Fonts are loading
- Try hard refresh (Ctrl+F5)

---

## 📝 Additional Pages Needed

The following pages are mentioned but need to be created:

### 1. Shop Page (`shop.html`)

**Features needed:**
- All products displayed in grid
- Category filters (sidebar or dropdown)
- Gender filters
- Price range slider
- Search functionality
- Sort options (price, name, rating, newest)
- Pagination

### 2. Product Detail Page (`product-detail.html`)

**Features needed:**
- Large product image gallery
- Product name, price, rating
- Description
- Size/color/variant selector
- Quantity selector
- Add to cart button
- Related products
- Customer reviews (optional)

### 3. Weekly Models Page (`weekly-models.html`)

**Features needed:**
- Large featured images
- Current week's products
- Archive of previous weeks
- "Shop This Look" sections

### 4. Cart Page (`cart.html`)

**Features needed:**
- Cart items list
- Quantity adjusters
- Remove item buttons
- Subtotal display
- Proceed to WhatsApp checkout button
- Continue shopping link
- Empty cart message

### 5. About Page (`about.html`)

**Features needed:**
- CEO photo and introduction
- Brand story
- Mission and values
- Team photos (optional)
- Company timeline

### 6. Contact Page (`contact.html`)

**Features needed:**
- Contact form
- WhatsApp contact button
- Phone number
- Store address and map
- Social media links
- Business hours

Would you like me to create any of these additional pages?

---

## 🎯 SEO Optimization Tips

To improve search engine visibility:

1. **Update Page Titles:**
   ```html
   <title>Category Name - Topsyntoban Venture</title>
   ```

2. **Add Meta Descriptions:**
   ```html
   <meta name="description" content="Shop premium perfumes...">
   ```

3. **Use Alt Text on Images:**
   ```html
   <img src="..." alt="Luxury Perfume for Women">
   ```

4. **Create Sitemap:**
   - List all pages in `sitemap.xml`
   - Submit to Google Search Console

5. **Add Google Analytics:**
   - Create account at https://analytics.google.com
   - Add tracking code to all pages

---

## 📞 Support & Contact

For technical support or questions:

**Business Owner:** CEO Tope Oyedele
**WhatsApp/Phone:** +234 802 314 8092
**Business:** Topsyntoban Venture

---

## 🙏 Credits

**Website Design & Development:**
- HTML5, CSS3, JavaScript
- jQuery (https://jquery.com)
- Font Awesome (https://fontawesome.com)
- Google Fonts (https://fonts.google.com)

**Business Owner:**
- CEO: Tope Oyedele
- Business: Topsyntoban Venture

**Tagline:** "Style, Comfort, Confidence – All in One Place"

---

## 📄 License

This website is proprietary software created for Topsyntoban Venture.

**© 2024 Topsyntoban Venture. All rights reserved.**
**CEO: Tope Oyedele**

---

## 🚀 Next Steps

1. ✅ Add all images to respective folders
2. ✅ Update social media links
3. ✅ Update store address
4. ✅ Test all functionality locally
5. ⬜ Create additional pages (shop, product detail, cart, about, contact)
6. ⬜ Optimize all images
7. ⬜ Deploy to web hosting
8. ⬜ Connect custom domain
9. ⬜ Set up Google Analytics
10. ⬜ Submit to search engines

---

**Made with ❤️ for Topsyntoban Venture**
**Style, Comfort, Confidence – All in One Place**
# Topsyntoban
