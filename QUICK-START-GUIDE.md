# 🚀 Topsyntoban Venture - Quick Start Guide

**Get your website running in 5 simple steps!**

---

## Step 1: Add Your Images (Most Important!)

Your website needs product photos to look professional. Add images to these folders:

### Required Images:

```
assets/images/
├── hero-bg.jpg                    ← Main background (1920x1080px)
├── favicon.png                    ← Website icon (512x512px)
│
├── weekly/                        ← Weekly model photos
│   ├── model-1.jpg (1200x800px)
│   ├── model-2.jpg
│   └── model-3.jpg
│
├── products/                      ← Product photos (800x800px each)
│   ├── perfume-1.jpg
│   ├── perfume-2.jpg
│   ├── cosmetic-1.jpg
│   ├── undies-men-1.jpg
│   └── ... (20+ product images)
│
├── categories/                    ← Category images (600x800px each)
│   ├── perfumes.jpg
│   ├── cosmetics.jpg
│   ├── undies.jpg
│   ├── vests.jpg
│   ├── round-necks.jpg
│   ├── lingeries.jpg
│   ├── tights.jpg
│   └── leggings.jpg
│
├── testimonials/                  ← Customer photos (200x200px)
│   ├── customer-1.jpg
│   ├── customer-2.jpg
│   └── customer-3.jpg
│
├── social/                        ← Social media posts (600x600px)
│   ├── post-1.jpg
│   ├── post-2.jpg
│   ├── post-3.jpg
│   ├── post-4.jpg
│   ├── post-5.jpg
│   └── post-6.jpg
│
└── about/
    └── ceo-tope-oyedele.jpg      ← CEO photo (800x1000px)
```

**💡 Tip:** You can use placeholder images initially and replace them later with real photos.

**Where to get free placeholder images:**
- https://unsplash.com (high-quality, free)
- https://pexels.com (fashion/beauty photos)
- https://placeholder.com (simple placeholders)

---

## Step 2: Update Social Media Links

Open `index.html` and find these sections (use Ctrl+F to search):

### Header Social Icons (around line 60)
```html
<a href="#" class="social-icon" ...>  <!-- Replace # with your Facebook URL -->
<a href="#" class="social-icon" ...>  <!-- Replace # with your Instagram URL -->
<a href="#" class="social-icon" ...>  <!-- Replace # with your TikTok URL -->
```

**Replace with:**
```html
<a href="https://facebook.com/YOUR_PAGE_NAME" class="social-icon" ...>
<a href="https://instagram.com/YOUR_HANDLE" class="social-icon" ...>
<a href="https://tiktok.com/@YOUR_HANDLE" class="social-icon" ...>
```

### Footer Social Buttons (around line 590)
Update the same links in the footer social section.

---

## Step 3: Update Store Address

Open `index.html` and find this line (around line 640):

```html
<p>[Store Address - To be updated]</p>
```

**Replace with your actual address:**
```html
<p>123 Market Street, Ikeja, Lagos, Nigeria</p>
```

---

## Step 4: Add/Update Products

Open `js/products-data.js` and add your products to the `productsData` array.

### Copy this template for each product:

```javascript
{
    id: 21,  // Must be unique! Increment for each new product
    name: 'Your Product Name Here',
    category: 'perfumes',  // Options: perfumes, cosmetics, undies, vests, round-necks, lingeries, tights, leggings
    gender: 'women',  // Options: men, women, children, unisex
    price: 12000,  // Price in Naira (no commas)
    image: 'assets/images/products/your-product-image.jpg',
    description: 'Write a detailed description of your product here. Mention features, benefits, materials, etc.',
    rating: 4.5,  // Rating from 0 to 5
    reviews: 25,  // Number of reviews
    inStock: true,  // true or false
    featured: true,  // true = shows on homepage, false = only in shop
    sizes: ['S', 'M', 'L', 'XL'],  // For clothing items
    colors: ['Black', 'White', 'Red']  // If product has color options
}
```

### Example - Adding a new perfume:

```javascript
{
    id: 21,
    name: 'Rose Garden Eau de Parfum',
    category: 'perfumes',
    gender: 'women',
    price: 18000,
    image: 'assets/images/products/perfume-rose.jpg',
    description: 'Elegant floral fragrance with notes of fresh rose petals, jasmine, and vanilla. Long-lasting scent perfect for special occasions.',
    rating: 4.5,
    reviews: 32,
    inStock: true,
    featured: true,
    variants: [
        { name: '50ml', price: 18000 },
        { name: '100ml', price: 30000 }
    ]
}
```

---

## Step 5: Test Your Website

### Local Testing (Before Publishing)

1. **Open the website:**
   - Double-click `index.html`
   - Website opens in your default browser

2. **Test these features:**
   - ✅ All images load correctly
   - ✅ Navigation menu works (click all links)
   - ✅ Social media links open correctly
   - ✅ Add products to cart
   - ✅ Cart count updates
   - ✅ WhatsApp checkout opens WhatsApp with order details
   - ✅ Floating WhatsApp button works

3. **Test on mobile:**
   - Press `F12` in browser
   - Click "Toggle Device Toolbar" icon
   - Select "iPhone" or "Samsung Galaxy"
   - Test mobile menu (hamburger icon)

### Common Issues & Quick Fixes

**Problem: Images don't show**
- Check file names match exactly (case-sensitive!)
- Verify images are in correct folders

**Problem: Products don't appear**
- Press F12 and check Console for errors
- Ensure `products-data.js` has correct format (no missing commas!)

**Problem: WhatsApp button doesn't work**
- Make sure WhatsApp is installed
- Check phone number format: `2348023148092` (no spaces or dashes)

---

## 📱 Updating Weekly Model Showcase

Every week, you can update the featured model photos:

### Quick Update Process:

1. **Replace Images:**
   - Add new photos to `assets/images/weekly/`
   - Name them: `model-1.jpg`, `model-2.jpg`, `model-3.jpg`

2. **Update Product IDs:**
   - Open `js/products-data.js`
   - Find the `weeklyShowcase` object (at the top)
   - Update `featuredProductIds` array:
     ```javascript
     featuredProductIds: [1, 5, 8, 12, 15, 18]  // IDs of products in photos
     ```

3. **Update Dates:**
   ```javascript
   weekStartDate: '2024-12-23',  // Monday
   weekEndDate: '2024-12-29',    // Sunday
   ```

4. **Refresh your website** - Done! ✨

---

## 🌐 Publishing Your Website (FREE Options)

### Option 1: GitHub Pages (Free & Easy)

1. Create account at https://github.com
2. Click "New Repository"
3. Name it: `topsyntoban-venture`
4. Upload all your files
5. Go to Settings → Pages
6. Select "main" branch → Save
7. Your site is live! 🎉

**Your URL will be:** `https://YOUR_USERNAME.github.io/topsyntoban-venture`

### Option 2: Netlify (Free & Fastest)

1. Go to https://netlify.com
2. Sign up (free)
3. Drag your project folder to the upload area
4. Site goes live instantly! 🚀

**Bonus:** Netlify gives you a free SSL certificate (https://)

### Option 3: Vercel (Free)

1. Go to https://vercel.com
2. Sign up with GitHub
3. Import your repository
4. Click Deploy
5. Done! ✨

---

## 🎯 Next Steps (After Launch)

### Essential Tasks:

1. **Connect Custom Domain** (e.g., topsyntobanventure.com)
   - Purchase from Namecheap, GoDaddy, or local Nigerian registrars
   - Connect to your hosting platform (GitHub Pages, Netlify, Vercel)

2. **Set Up Google Analytics** (Free)
   - Track visitors, sales, popular products
   - https://analytics.google.com

3. **Create Remaining Pages:**
   - Shop page (full product catalog)
   - Product detail pages
   - Cart page
   - About page
   - Contact page

4. **Optimize Images**
   - Compress all images at https://tinypng.com
   - Reduces load time = better customer experience

5. **Submit to Google**
   - Google Search Console
   - Bing Webmaster Tools
   - Helps people find your site

---

## 📞 Need Help?

**Business Contact:**
- **CEO:** Tope Oyedele
- **Phone:** +234 802 314 8092
- **WhatsApp:** https://wa.me/2348023148092

**For Technical Issues:**
- Check the full [README.md](README.md) file
- See the Troubleshooting section

---

## 📋 Quick Reference: Important Files

| File | Purpose | When to Edit |
|------|---------|--------------|
| `index.html` | Homepage | Update social links, address |
| `css/styles.css` | All styling | Change colors, fonts |
| `js/products-data.js` | Products & weekly models | Add products, update weekly showcase |
| `js/cart.js` | Shopping cart | Usually don't need to edit |
| `js/script.js` | Interactive features | Usually don't need to edit |
| `README.md` | Full documentation | Read for detailed instructions |

---

## ✅ Launch Checklist

Before going live, make sure:

- [ ] All images added and optimized
- [ ] Social media links updated
- [ ] Store address updated
- [ ] Products added with correct information
- [ ] WhatsApp number correct everywhere
- [ ] Tested add to cart feature
- [ ] Tested WhatsApp checkout
- [ ] Tested on mobile devices
- [ ] All links work
- [ ] No broken images
- [ ] CEO photo added
- [ ] Favicon added
- [ ] Testimonials added

---

## 🎨 Customization Quick Tips

### Change Main Color (Gold):

Open `css/styles.css`, find line 15:
```css
--color-gold-primary: #D4AF37;  /* Change this hex code */
```

### Change Tagline:

Search all files for: `Style, Comfort, Confidence – All in One Place`
Replace with your preferred tagline.

### Change Business Name:

Search all files for: `Topsyntoban Venture`
Replace if needed (but keep consistent everywhere!)

---

**🎉 You're Ready to Launch!**

**Topsyntoban Venture**
*Style, Comfort, Confidence – All in One Place*

---

**Made for CEO Tope Oyedele**
**© 2024 Topsyntoban Venture. All rights reserved.**
