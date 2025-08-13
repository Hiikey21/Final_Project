# Artisan Collection - Next.js E-commerce App

A modern e-commerce application built with Next.js 14, featuring product management, user authentication, and admin dashboard.

## 🚀 Features

- **Modern UI/UX**: Built with Tailwind CSS and responsive design
- **Authentication**: JWT-based user authentication system
- **Product Management**: Admin panel for managing products
- **Shopping Cart**: User shopping cart functionality
- **Responsive Design**: Mobile-first approach
- **SEO Optimized**: Built-in SEO features with Next.js

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18
- **Styling**: Tailwind CSS
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Icons**: FontAwesome, Lucide React
- **Deployment**: Vercel-ready

## 📋 Prerequisites

- Node.js 18.0.0 or higher
- npm 8.0.0 or higher
- MongoDB database

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd project
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment Setup
Copy the environment template and configure your variables:
```bash
cp env.example .env.local
```

Edit `.env.local` with your configuration:
```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
NEXTAUTH_SECRET=your_nextauth_secret
```

### 4. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Build & Deployment

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

### Deploy to Vercel
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Vercel will automatically detect Next.js and deploy
4. Configure environment variables in Vercel dashboard

### Deploy to Other Platforms
The app is configured with `output: 'standalone'` for easy deployment to various platforms.

## 📁 Project Structure

```
project/
├── app/                    # Next.js 14 app directory
│   ├── About/             # About page
│   ├── admin/             # Admin dashboard
│   ├── api/               # API routes
│   ├── Checkout/          # Checkout page
│   ├── Contact/           # Contact page
│   ├── FAQ/               # FAQ page
│   ├── Featured/          # Featured products
│   └── Products/          # Products listing
├── components/             # Reusable components
├── lib/                    # Utility libraries
├── models/                 # Database models
├── utils/                  # Helper functions
└── public/                 # Static assets
```

## 🔧 Configuration Files

- **`next.config.js`**: Next.js configuration with optimizations
- **`tailwind.config.js`**: Tailwind CSS configuration
- **`eslint.config.js`**: ESLint configuration
- **`vercel.json`**: Vercel deployment configuration
- **`jsconfig.json`**: JavaScript path mapping

## 🚨 Common Issues & Solutions

### Build Errors
- Ensure all dependencies are installed: `npm install`
- Clear build cache: `npm run clean`
- Check Node.js version compatibility

### Deployment Issues
- Verify environment variables are set in deployment platform
- Check MongoDB connection string accessibility
- Ensure proper build commands are configured

### Performance Issues
- Images are automatically optimized by Next.js
- CSS is automatically purged and optimized
- Static assets are served with proper caching headers

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, please open an issue in the GitHub repository or contact the development team.

---

**Note**: This application is configured for production deployment with security headers, performance optimizations, and proper error handling. All configuration files have been optimized for deployment platforms like Vercel, Netlify, and others.
